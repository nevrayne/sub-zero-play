function cafeModel(S,e,R,I){const g=rng(seed^Math.imul(Math.round(S),437113)),w=Math.floor(g()*3),y=[2.5,2.1,2.84][w],u=[9986111,5858399,7947829][w],m=4335899,r=2566450,P=12884327,k=15134454,Y=12683858,M=1,U=3,h=4,x=5,a=6,W=7,A=8,s=15.7,H=-Math.PI/2,L=3.25+y,E=[];e(s,-.61,0,8.04,1.82,12.76,8681840,A),e(s,.31,0,7.86,.09,12.59,P,a),e(s,3.19,0,7.88,.14,12.6,12750940,a),e(19.51,1.79,0,.24,2.9,12.6,u,h),e(19.35,1.76,0,.11,2.85,12.51,13141844,a),e(s,1.77,-6.18,7.79,2.94,.26,u,h),e(s,1.76,-6,7.49,2.88,.14,15187590,a);for(const t of[-1,1]){const c=-t*Math.atan2(y,4.76),o=s+t*2.38,n=Math.hypot(4.76,y);e(o,3.25+y/2,0,n+.12,.24,14.4,m,0,c),e(o,3.45+y/2,0,n+.17,.21,14.48,k,x,c),e(s+t*4.74,3.19,0,.19,.19,14.48,r);for(const f of[-1,1]){const z=f*6.28;e(o,3.2+y/2,f*7.18,n+.14,.26,.13,u,h,c),e(s+t*3.82,1.79,z,.29,3.05,.29,m),e(s+t*4.01,1.54,f*5.87,.11,3.27,.13,r)}const l=new T.BufferGeometry;l.setAttribute("position",new T.Float32BufferAttribute([-4.76*t,0,0,4.76*t,0,0,0,y,0],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),I(l,s,3.21,t*6.32,1,1,1,u,h),t<0&&e(s,3.21,-6.21,7.84,.19,.24,u,h),e(s+t*2.55,2.84,6.53,.39,.18,.4,r),e(s+t*2.55,2.735,6.53,.29,.07,.29,16763778,M)}const N=rng(seed^Math.round(S)^969),X=new T.ConeGeometry(1,1,4);X.rotateZ(Math.PI);for(let t=0;t<54;t++){const c=-7.06+t*.263+.14*N();if(N()<.32)continue;const o=.13+.33*N()**2;I(X,s-4.81,3.18-o*.5,c,.063,o,.061,11984383,x)}X.dispose();for(const t of[-1,1])for(let c=1;c<=12;c++){const o=3.12+y*(1-c/12),n=s+t*c*4.76/12;e(n,o,7.26,.037,.14,.044,r),e(n,o-.092,7.26,.1,.115,.096,[16753206,16735526,16767603,6667002][(c+w)%4],M)}function J(t,c,o,n,l=!1){const f=cos(n),z=sin(n),i=(d,F,B,v,C,V,G,D=0)=>e(t+f*d+z*B,F,c-z*d+f*B,v,C,V,G,D,0,n),j=l?.36:.9,p=2.61;l||i(0,.59,-.1,o,.62,.23,u,h),i(0,2.94,-.1,o,.66,.23,u,h);for(const d of[-1,1])i(d*(o/2-.117),1.76,-.07,.234,2.93,.27,u,h);for(const d of[-1,1])i(d*(o/2-.23),1.75,.039,.096,1.86,.095,m),i(0,d<0?j:p,.045,o-.26,.108,.13,m);if(i(0,2.24,.037,o-.41,.051,.094,m),(w!==1||l)&&i(0,(j+p)/2,.049,.063,p-j,.096,m),l){i(0,.63,.025,o-.4,.67,.112,m),i(0,.34,.06,o,.09,.26,r);for(const d of[-1,1])i(d*.14,1.36,.14,.037,.51,.07,Y)}else i(0,.852,.073,o-.19,.11,.41,r),i(0,.925,.158,o-.16,.071,.27,k,x);E.push([t,c,o-.41,n])}for(let t=-2;t<=2;t++)J(11.77,t*2.48,2.48,H,!t);for(let t=-1;t<=1;t++)J(s+2.55*t,6.31,2.55,0);function K(t,c,o,n,l,f){e(t,c,o,n+.14,l+.12,.17,r,0,0,f),R(t+.089*sin(f),c,o+.089*cos(f),n,l,f,U),e(t,c+l/2+.088,o,n+.2,.066,.24,k,x,0,f)}K(s,3.96,6.56,4.04,.84,0),K(10.49,3.09,0,3.7,.74,H),e(11.3,2.83,0,1.72,.17,3.79,m,0,.12),e(11.3,2.98,0,1.75,.13,3.83,k,x,.12);for(const t of[-1,1]){e(11.46,1.4,t*1.59,.18,2.77,.18,m),e(11.46,.36,t*1.59,.32,.74,.34,9010289,A),e(11.08,2.44,t*1.59,.14,.94,.13,m,0,.91),e(11.35,2.1,t*1.59,.23,.47,.23,r),e(11.26,2.1,t*1.59,.16,.32,.18,16761456,M);for(const c of[2.48,4.96])e(11.47,2.87,t*c,.43,.15,.46,r),e(11.45,2.78,t*c,.28,.05,.33,16766104,M)}for(let t=0;t<3;t++)e(10.86+t*.31,.06*t,0,.34,.22+t*.11,3.02,10195080,A);function O(t,c,o,n){const l=new T.PlaneGeometry(o,1,16,3),f=l.attributes.position,z=roadHeight(S),i=cos(n),j=sin(n);for(let p=0;p<17;p++){const d=Math.min(1,p*.48,(16-p)*.48),F=(.26+.19*g())*d,B=.38+.66*g();for(let v=0;v<4;v++){const C=p+17*v,V=f.getX(C),G=-.09+B*v/3,D=S-(c-j*V+i*G),$=t+i*V+j*G,b=roadHeight(D)-z+freshSnow(D,$);f.setXYZ(C,V,b+F*(1-v*v/9)-.16*(v===3),G)}}l.computeVertexNormals(),I(l,t,0,c,1,1,1,k,x,0,n)}O(s,6.38,8.52,0);for(const t of[-1,1])O(11.68,t*4.25,4.98,H);const Z=s+(g()<.5?-1:1)*1.58;e(Z,L,-3,.72,2.4,.74,8866100,A),e(Z,L+1.15,-3,.9,.13,.92,r),e(Z,L+1.25,-3,.92,.09,.95,k,x);const _=new T.CylinderGeometry(.065,.24,.21,10),Q=[7617582,3558216,7682089][w];function q(t,c){e(t,2.69,c,.018,.89,.018,r,a),I(_,t,2.24,c,1,1,1,Y,a),e(t,2.12,c,.31,.05,.31,16766606,M),e(t,2.09,c,.13,.105,.13,16768920,M)}for(const t of[-4.96,-2.48,2.48,4.96]){e(12.88,1.11,t,1.38,.078,.86,15381621,a),e(12.88,.74,t,.12,.76,.19,r,a);for(const o of[-1,1])e(12.88,.6,t+o*.73,1.4,.48,.51,Q,a),e(12.88,1,t+o*.96,1.41,.63,.123,Q,a);e(12.88,1.24,t,.19,.18,.12,k,a),q(12.88,t)}for(const t of[15.7,18.25])q(t,4.93);e(17.42,.9,-1.3,1,1.12,8.2,7685427,h),e(17.42,1.51,-1.3,1.17,.09,8.33,P,a);for(let t=0;t<3;t++){const c=-3.9+2.62*t;q(17.14,c),e(19.21,2.33,c,.1,1.19,2.38,r,a);for(let o=0;o<6;o++)e(19.15,2.73-o*.15,c,.022,.035,.68+g()*1.28,P,a);e(19.17,1.48,c,.43,.07,2.46,P,a);for(let o=0;o<8;o++)e(19.06,1.68,c-.98+o*.27,.15,.19+g()*.24,.15,g()<.5?4935984:13140284,a)}for(const[t,c,o,n]of E)R(t,1.75,c,o,1.72,n,W)}const cafeSurfaceGLSL=`
 vec4 cafeSurface(vec3 tint,float kind,vec3 beam,vec3 V,float grainy){
  vec3 warm=vec3(1.,.64,.32);
  float bay=local.z-2.48*clamp(round(local.z/2.48),-2.,2.);
  vec3 delta=vec3(11.45,2.78,local.z-bay)-local;
  float porch=1./(1.+dot(delta,delta)*1.46);
  vec2 end=vec2(local.x-15.7,local.y-3.95);
  float gable=exp(-.31*end.x*end.x-1.6*end.y*end.y)*smoothstep(5.8,6.32,local.z);
  vec3 fixture=vec3(abs(end.x)-2.55,local.y-2.735,local.z-6.53);
  porch+=.85/(1.+dot(fixture,fixture)*1.82);
  float ao=.4+.6*smoothstep(.04,.79,local.y);
  vec3 light=vec3(.147,.19,.276)*(.82+.53*n.y)+beam*(.17+.83*max(0.,dot(n,V)));
  light+=warm*(.93*porch+.39*gable+.15*exp(-abs(local.y-1.75)));
  if(kind==1.)return vec4(tint*1.84,1.);
  if(kind==3.){
   vec3 ink=texture2D(label,tile).rgb;
   return vec4(ink*(.65+1.08*smoothstep(.55,.95,ink.g)),1.);
  }
  if(kind==7.){
   vec2 rim=min(tile,1.-tile)*vec2(2.,1.72);
   float ice=1.-smoothstep(.0,.11,min(rim.x,rim.y)+grainy*.05);
   float grazing=pow(clamp(1.-dot(n,V),0.,1.),4.);
   vec3 sky=mix(vec3(.063,.089,.129),vec3(.32,.43,.54),smoothstep(-.04,.26,reflect(-V,n).y));
   return vec4(sky+beam*.21+warm*porch+.25*ice,.09+.49*grazing+.32*ice);
  }
  if(kind==4.){
   float level=local.y*5.35;
   float plank=fract(level),width=fwidth(level);
   float line=smoothstep(.0,.085+width,min(plank,1.-plank));
   float fibre=texture2D(grain,vec2((local.x+local.z)*.011,level*.078)).r;
   tint*=mix(1.,(.66+.39*line+.13*fibre)*(.9+.15*plank-.13*(1.-smoothstep(.13,.82,local.y))*grainy),1.-smoothstep(.15,.83,width));
  }else if(kind==5.){
   ao=mix(.92,ao,smoothstep(.04,.31,local.y));
   light+=vec3(.17,.225,.31)*(.64+.36*n.y);
  }else if(kind==8.){
   vec2 courses=vec2((local.x+local.z)*2.1,local.y*5.1);
   courses.x+=.5*mod(floor(courses.y),2.);
   vec2 seam=abs(fract(courses)-.5);
   tint*=.79+.31*grainy+.29*smoothstep(.425,.49,max(seam.x,seam.y));
  }
  if(kind==6.){
   vec3 d=vec3(min(abs(local.x-12.88),abs(local.x-17.14)),local.y-2.12,bay);
   float pool=1./(1.+dot(d,d)*.83);
   light=warm*(.79+1.61*pool+.24*n.y)+vec3(.07,.08,.105);
  }
  return vec4(tint*light*(.88+.23*grainy)*ao,1.);
 }
`;
