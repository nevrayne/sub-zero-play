const landscapeProjection=`
 vec4 landscapeClip(vec3 p){
  vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);
  // Keep the entire triangle on the same depth curve, including vertices
  // behind the eye. Otherwise clipping can leave a wedge across the sky.
  float z=max(q.w,0.);
  float d=246.+169.*z/(z+570.);
  q.z=(-projectionMatrix[2][2]+projectionMatrix[3][2]/d)*q.w;
  return q;
 }`,landscapeUniforms={...solar.u,snowDensity:skySnow,moonDirection:uniforms.moonDirection,grain:uniforms.grain,reach:{value:0},pixelScale:{value:1}},landscapeAir=sunGLSL+`
 uniform float snowDensity,reach;
 uniform vec3 moonDirection;
 float haze(float d){
  return exp(-d*(.00038+.007*snowDensity*snowDensity))*(1.-smoothstep(reach-730.,reach,d));
 }
 vec3 airlight(vec3 p){
  float halo=pow(max(0.,dot(normalize(p),moonDirection)),12.);
  return mix(vec3(.064,.075,.096)+vec3(.029,.032,.037)*(halo+snowDensity*.65),solMist*(.83+.14*halo),solData.x);
 }`,reliefMaterial=new T.ShaderMaterial({side:T.DoubleSide,uniforms:landscapeUniforms,...horizonBlend,vertexShader:landscapeProjection+`
  attribute vec4 land;
  attribute vec2 corridor;
  varying vec2 road;
  varying vec4 vLand;
  varying vec3 eye;
  varying vec2 uvLand;
  void main(){
   eye=(modelMatrix*vec4(position,1.)).xyz;
   vLand=land;road=corridor;
   uvLand=position.xz;
   gl_Position=landscapeClip(eye);
  }`,fragmentShader:landscapeAir+`
  uniform sampler2D grain;
  varying vec2 road;
  varying vec4 vLand;
  varying vec3 eye;
  varying vec2 uvLand;
  void main(){
   float d=length(eye.xz);
   vec3 N=normalize(cross(dFdx(eye),dFdy(eye)));
   if(N.y<0.)N=-N;
   if(d<14.||d>=reach)discard;
   float light=max(0.,dot(N,moonDirection))*(1.-snowDensity);
   float drift=texture2D(grain,uvLand/1638.4).r;
   float detail=texture2D(grain,uvLand/256.).r;
   float cover=smoothstep(.18,.8,vLand.x+.53*(drift-.5));
   float snow=smoothstep(.46,.93,N.y+.27*(drift-.5));
   vec3 col=mix(vec3(.026,.029,.035),vec3(.089,.108,.142),snow);
   col*=.52+.71*light+.23*detail+.18*drift;
   col=mix(col,vec3(.017,.027,.039)*(.54+drift+light),cover*.89);
   if(vLand.w>0.){
    // Positions along and across the lane, in plot coordinates. Only
    // evaluate the nearest pole on this short local distribution line.
    float stop=vLand.w;
    float along=vLand.y+stop,across=vLand.z;
    float pole=clamp(floor(along/36.+.5),0.,floor(2.*stop/36.))*36.;
    vec2 delta=vec2(along-pole,across-3.);
    float r2=dot(delta,delta);
    float pool=(1.-smoothstep(80.,490.,r2))/(1.+.022*r2);
    float verge=abs(across+.32*(drift-.5));
    float lane=(1.-smoothstep(2.5,4.,verge))*(1.-smoothstep(stop,stop+9.,abs(vLand.y)));
    col+=pool*vec3(.39,.267,.148)*(.72+.42*detail);
    col*=1.-lane*(.09+.18*(1.-smoothstep(.1,.45,abs(verge-.83))));
   }else if(vLand.z>0.){
    float shore=vLand.y+3.*(detail-.5);
    float sheen=pow(max(0.,dot(reflect(normalize(eye),vec3(0.,1.,0.)),moonDirection)),37.);
    float sweep=texture2D(grain,uvLand*vec2(.0006,.008)).r;
    vec3 ice=vec3(.043,.069,.113)*(.68+.65*sweep+.24*detail)+
     vec3(.21,.25,.31)*sheen*(.41+sweep)*(1.-snowDensity);
    col=mix(ice,col,smoothstep(-5.,3.,shore));
   }
   // The distant carriageway belongs to the terrain. Use a separate
   // unsigned range so adjacent return legs cannot paint a false road.
   if(road.y<14.){
    float x=abs(road.x);
    float tarmac=1.-smoothstep(4.4,5.9,x);
    float edge=1.-smoothstep(0.,1.8,abs(x-6.7));
    vec3 bed=vec3(.064,.071,.087)*(.87+.22*detail-.15*tarmac+.25*edge);
    col=mix(col,bed,1.-smoothstep(8.,14.,road.y));
   }
   if(vLand.w<0.){
    // Crossed spruce silhouettes above the canopy.
    float t=vLand.y,u=abs(vLand.x)/max(.001,1.-t);
    float bough=fract(10.*t+u*.36+.19*sin(31.*t));
    if(u>.74-.38*bough+.13*sin(122.*t+u*6.))discard;
    col=vec3(.014,.023,.034)*(.6+drift+.4*t+.66*bough);
    col+=vec3(.022,.031,.042)*smoothstep(.72,1.,bough)*light;
   }
   if(solData.x>0.){
    vec3 fill=solFill*(.44+.37*N.y+.18*detail)+solKey*max(0.,dot(N,solDir));
    vec3 surface=fill*mix(.24,.89,snow)*(1.-.72*cover);
    if(road.y<14.)surface=mix(fill*(.77-.1*(1.-smoothstep(4.4,5.9,abs(road.x)))),surface,smoothstep(8.,14.,road.y));
    if(vLand.w<0.)surface=fill*.24;
    if(vLand.z>0.&&vLand.w==0.)surface=mix(solMist*.76,surface,smoothstep(-5.,3.,vLand.y));
    col=mix(col,surface,solData.x);
   }
   float fade=(vLand.w<0.?smoothstep(75.,171.,d):smoothstep(14.,42.,d))*(1.-smoothstep(reach-730.,reach,d));
   if(fade<.005)discard;
   gl_FragColor=vec4(mix(airlight(eye),col,haze(d)*exp(-d*solData.x*(.00055+.0024*solData.y))),fade);
  }`});function reliefGeometry(e,i){const s=[],t=[],d=[],a=i+1,l=[],g=[],z={},j=e.i*atlasSize,n=e.j*atlasSize,o=e.kind==="lake"||e.kind==="river",c=rng(e.code^366243);function x(r,h){const u=r+j,p=h+n,m=featureGap(e,u,p);let f=mapHeight(u,p,e,m),D=forestCover(u,p,e,m);reliefRoad.nearest(u,p,z);const S=z.range,L=e.kind==="rock"?max(24,m+22):1/0;if(l.push(min(S,L)),S<hillsideReach){const w=z.station,b=z.lat,M=(o||e.plots?smoothSnow(m/22):1)*smoothSnow((w+500)/160),A=roadHeight(w),N=A+hillside(w,b,f-A)+.7*smoothSnow((abs(b)-5)/3)*(1-smoothSnow((S-17)/26));f+=(N-f)*M,D*=smoothSnow((S-13)/19),g.push(b,abs(b))}else g.push(0,128);if(s.push(r,f,-h),e.plots){const w=(u-e.x)/e.scale,b=(p-e.z)/e.scale;t.push(D,w*e.c-b*e.s,b*e.c+w*e.s,e.rowCount*10)}else t.push(D,o?m:250,o?1:0,0);return l.length-1}for(let r=0;r<=i;r++)for(let h=0;h<=i;h++){const u=!r||!h||h===i||r===i,p=((h+(u?0:(c()-.5)*.49))/i-.5)*atlasSize,m=((r+(u?0:(c()-.5)*.49))/i-.5)*atlasSize;if(x(p,m),h&&r){const f=h+r*a;d.push(f-a-1,f-a,f,f-a-1,f,f-1)}}const y=l.some(r=>r<100)?refineRoadTerrain(d,l,s,x,i===20):d;for(let r=0;r<a*a;r++){const h=3*r,u=4*r;if(t[u]<.22+c()*.65||o&&t[u+1]<22)continue;const p=s[h],m=s[h+1],f=s[h+2],D=7+c()*11,S=2+c()*3;for(let L=0;L<2;L++){const w=s.length/3,b=L?0:S,k=L?S:0;s.push(p-b,m-2,f-k,p,m+D,f,p+b,m-2,f+k),t.push(-1,0,0,-1,0,1,0,-1,1,0,0,-1),y.push(w,w+1,w+2),g.push(0,128,0,128,0,128)}}const v=new T.BufferGeometry;return v.setAttribute("position",new T.Float32BufferAttribute(s,3)),v.setAttribute("land",new T.Float32BufferAttribute(t,4)),v.setAttribute("corridor",new T.Float32BufferAttribute(g,2)),v.setIndex(y),v}const landscapeTiles=new Map;let atlasWindow="";const atlasQueue=[];let horizonSeed,horizonTime,horizonStation,horizonRange;function weatherRange(e){const i=min(.08,snowAir.time-horizonTime),s=horizonRange===void 0||horizonSeed!==seed||i<0||abs(distance-horizonStation)>100,t=snowAir.rate;skySnow.value=s?t:skySnow.value+clamp(t-skySnow.value,-.45*i,.45*i);const d=e-(e-1040)*smoothSnow((skySnow.value-.29)/.6),a=i*900;return horizonRange=s?d:horizonRange+clamp(d-horizonRange,-a,a),horizonSeed=seed,horizonStation=distance,horizonTime=snowAir.time,min(horizonRange,e)}function landscapeView(e,i,s){const t=landAt(e.x,e.z),d=touchDisplay&&cfg.preset<2,a=d?3:4,l=d?20:32,g=[seed,phase,t.i,t.j,l].join("/"),z=a*atlasSize-512;if(landscapeUniforms.reach.value=weatherRange(z),solar.orient(i,s,skySnow.value),landscapeUniforms.pixelScale.value=renderer.domElement.height/820,atlasWindow!==g){atlasWindow=g,atlasQueue.length=0;for(const[n,o]of landscapeTiles)if(!(o.seed===seed&&o.phase===phase&&o.steps===l&&abs(o.i-t.i)<=a&&abs(o.j-t.j)<=a)){for(const c of o.objects)scene.remove(c),c.geometry.dispose();landscapeTiles.delete(n)}for(let n=t.i-a;n<=t.i+a;n++)for(let o=t.j-a;o<=t.j+a;o++){const c=n*1048576+o;if(!landscapeTiles.has(c)){const x=max(0,abs(n*atlasSize-e.x)-atlasSize/2),y=max(0,abs(o*atlasSize-e.z)-atlasSize/2);atlasQueue.push({i:n,j:o,key:c,d:Math.hypot(x,y)})}}atlasQueue.sort((n,o)=>o.d-n.d)}let j=2;for(atlasQueue.length&&reliefRoad.survey(distance);atlasQueue.length&&(j>0||atlasQueue[atlasQueue.length-1].d<=400);){const{i:n,j:o,key:c}=atlasQueue.pop(),x=landCell(n,o),y=mesh(reliefGeometry(x,l),reliefMaterial);j-=y.geometry.attributes.position.count>4*l*l?2:1,y.renderOrder=-8;const v=[y];x.kind==="village"&&addVillage(x,v),landscapeTiles.set(c,{i:n,j:o,steps:l,seed,phase,objects:v})}if(atlasQueue.length){const n=atlasQueue[atlasQueue.length-1];landscapeUniforms.reach.value=min(landscapeUniforms.reach.value,n.d)}for(const n of landscapeTiles.values()){const o=n.i*atlasSize-e.x,c=e.z-n.j*atlasSize,x=i*o+s*c,y=i*c-s*o;for(const v of n.objects)v.rotation.y=yaw,v.position.set(x,-chassisHeave,y)}}function clipLandscape(e,i){for(const{objects:s}of landscapeTiles.values()){const{x:t,z:d}=s[0].position;let a=e===camera&&t*t+d*d<(landscapeUniforms.reach.value+730)**2;for(let l=0;a&&l<6;l++){if(l===4)continue;const g=i.planes[l],z=g.normal;z.x*t+z.z*d+g.constant<-780&&(a=!1)}s[0].visible=a,s.length>1&&(s[1].visible=a&&t*t+d*d<1350*1350,s[2].visible=a)}}
