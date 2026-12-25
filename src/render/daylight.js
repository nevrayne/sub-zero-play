const solar=(()=>{const f={dawn:[8,.23],cloudy:[12.75,1],sunny:[12.75,0],sunset:[16.5,.18],dusk:[17.25,.25],night:[23,0]},x=[[0,-54,-181,0,463387,1448738,1052949,0,1118741],[6,-16,-127,0,463387,1448738,1052949,0,1118741],[7,-8,-115,.7,1648728,12416906,4216203,0,4805240],[8,.3,-100,1,5402532,16748161,9018054,16745569,13081007],[9,6,-85,1,5473471,16768698,11781869,16764821,12633302],[12.75,18,-42,1,2713017,13166335,9613527,16772038,12637681],[15,11,-11,1,5275310,16766109,11517667,16763520,11779535],[16.5,6.6,2.1,1,3423084,16741679,9208480,16748085,12813162],[17.25,-5,20,.96,1057624,14377299,3229306,0,5395843],[18.5,-15,34,0,463387,1448738,1052949,0,1118741],[24,-54,179,0,463387,1448738,1052949,0,1118741]],e={solDir:{value:new T.Vector3},solDisc:{value:new T.Vector3},solData:{value:new T.Vector4},solClip:{value:new T.Matrix4},solMap:{value:null},solSoft:{value:0}},p=["solTop","solRim","solFill","solKey","solMist"];for(const o of p)e[o]={value:new T.Vector3};const u=o=>new T.Vector3(o>>16,o>>8&255,o&255).multiplyScalar(1/255),y=x.map(o=>o.slice(4).map(u)),M=[8557220,14935785,13292508,0,12569558].map(u),v=new T.Vector3,m=new T.Vector3,d=new T.Vector3,h=new T.Vector3,b={presets:f,u:e,hour:23,lamps:1,cloud:0,choose(o){this.set(...f[o])},local(o=new Date,l=this.cloud){this.set(o.getHours()+o.getMinutes()/60+o.getSeconds()/3600+o.getMilliseconds()/36e5,l)},set(o,l=0){this.hour=o=(o%24+24)%24,this.cloud=l=Math.min(1,Math.max(0,l));const c=x.findIndex(a=>a[0]>o),s=x[c-1],t=x[c],r=(o-s[0])/(t[0]-s[0]),n=r*r*(3-2*r),i=(s[1]+(t[1]-s[1])*n)*tau/360,D=(s[2]+(t[2]-s[2])*n)*tau/360,S=s[3]+(t[3]-s[3])*n,g=T.MathUtils.smoothstep(i,-.11,.105);this.lamps=1-T.MathUtils.smoothstep(i,-.032,.065),e.solDisc.value.set(sin(D)*cos(i),sin(i),-cos(D)*cos(i)),e.solData.value.set(S,l,g,this.lamps);for(let a=0;a<5;a++)e[p[a]].value.copy(y[c-1][a]).lerp(y[c][a],n).lerp(M[a],l*l*g);e.solKey.value.multiplyScalar((1-l**3)*T.MathUtils.smoothstep(i,-.012,.052)),e.solKey.value.multiplyScalar(1+.56*(1-T.MathUtils.smoothstep(i,.11,.32))),v.copy(e.solKey.value),m.copy(e.solTop.value),d.copy(e.solRim.value),h.copy(e.solMist.value),this.orient(1,0,0)},orient(o,l,c){const s=e.solDisc.value;e.solDir.value.set(s.x*o+s.z*l,s.y,s.z*o-s.x*l);const t=T.MathUtils.smoothstep(c,.18,.88);e.solData.value.y=this.cloud+(1-this.cloud)*t,e.solKey.value.copy(v).multiplyScalar(1-t),e.solTop.value.copy(m).lerp(e.solFill.value,t),e.solRim.value.copy(d).lerp(e.solFill.value,t),e.solMist.value.copy(h).lerp(e.solFill.value,t),this.sun=e.solKey.value.x>.055}};return b.choose("night"),b})(),sunGLSL=`
 #ifndef SZ_SOLAR
 #define SZ_SOLAR
 uniform vec3 solDir,solDisc,solTop,solRim,solFill,solKey,solMist;
 uniform vec4 solData;
 #endif
`,canopyGLSL=`
 uniform mat4 solClip;
 uniform sampler2D solMap;
 uniform float solSoft;
 float solarShade(vec3 point){
  if(solSoft==0.)return 1.;
  vec3 q=(solClip*vec4(point,1.)).xyz*.5+.5;
  float edge=smoothstep(.0,.08,min(min(q.x,q.y),min(1.-q.x,1.-q.y)));
  if(edge<=0.)return 1.;
  float z=q.z-.00056;
  vec2 stepUV=vec2(solSoft,0.);
  float a=step(z,texture2D(solMap,q.xy+stepUV).x)+step(z,texture2D(solMap,q.xy-stepUV).x);
  vec2 dy=2.*stepUV.yx;
  a+=step(z,texture2D(solMap,q.xy+dy).x)+step(z,texture2D(solMap,q.xy-dy).x);
  return mix(1.,.25*a,edge);
 }
`,daySkyGLSL=`
uniform sampler2D clouds;
float veil(vec2 p){
 vec2 i=floor(p),f=fract(p);
 return texture2D(clouds,(i+f*f*(3.-2.*f)+.5)/512.).r;
}
vec3 daySky(vec2 coord,vec3 night){
 if(solData.x<.0001)return night;
 float angle=6.2831853*coord.x,el=(coord.y-.5)*1.570796;
 vec3 ray=vec3(-cos(angle)*cos(el),sin(el),sin(angle)*cos(el));
 float y=max(0.,ray.y),mu=max(0.,dot(ray,solDisc));
 float over=solData.y;
 float halo=pow(mu,9.);
 float gradient=1.-exp(-y*(7.5+3.1*(1.-solData.z)));
 vec3 rim=mix(solRim,solMist,.43*(1.-halo));
 vec3 sky=mix(rim,solTop,gradient);
 sky+=solRim*.31*exp(-abs(y-.08)*14.)*(1.-solData.z);
 sky+=vec3(.21,.045,.02)*exp(-abs(y-.11)*12.)*solKey.r*(1.-over);
 vec2 p=ray.xz/(y+.057)*vec2(1.47,1.63);
 p+=vec2(127.4,71.63);
 vec2 b=p+vec2(veil(p*.56),.48*veil(p*.68));
#ifdef SZ_MOBILE
 float f=.53*veil(b)+.29*veil(b*2.15)+.18*veil(b*4.4);
#else
 float f=.48*veil(b)+.26*veil(b*2.15)+.15*veil(b*4.4)+.075*veil(b*9.1)+.035*veil(b*20.);
#endif
 float edge=.636-.27*over;
 float mass=smoothstep(edge-.09,edge+.17,f)*smoothstep(.0,.09,y);
 vec3 billow=mix(solRim,solTop,.18+.78*smoothstep(edge-.08,edge+.23,f));
 billow*=.96+.34*solData.z-.27*over;
 billow+=solKey*halo*(.21+.53*(1.-mass));
 sky=mix(sky,billow,mass*(.64+.24*over));
 sky+=solKey*(.21*halo+.35*pow(mu,155.)+.81*pow(mu,1700.))*(1.-.7*mass);
 float r=length(ray-solDisc);
 sky+=vec3(5.,4.1,3.3)*solKey*(1.-smoothstep(.004,.0067,r))*(1.-.76*mass);
 sky*=1.+.14*solData.z;
 return mix(night,sky,solData.x);
}
`;
