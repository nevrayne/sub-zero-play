const landscapeProjection=`
 vec4 landscapeClip(vec3 p){
  vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);
  // Keep the entire triangle on the same depth curve, including vertices
  // behind the eye. Otherwise clipping can leave a wedge across the sky.
  float z=max(q.w,0.);
  float d=246.+169.*z/(z+570.);
  q.z=(-projectionMatrix[2][2]+projectionMatrix[3][2]/d)*q.w;
  return q;
 }`,landscapeUniforms={snowDensity:skySnow,moonDirection:uniforms.moonDirection,grain:uniforms.grain,reach:{value:0},pixelScale:{value:1}},landscapeAir=`
 uniform float snowDensity,reach;
 uniform vec3 moonDirection;
 float haze(float d){
  return exp(-d*(.0028+.007*snowDensity*snowDensity))*(1.-smoothstep(reach-730.,reach,d));
 }
 vec3 airlight(vec3 p){
  float halo=pow(max(0.,dot(normalize(p),moonDirection)),12.);
  return vec3(.133,.192,.28)+vec3(.029,.032,.037)*(halo+snowDensity*.65);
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
   float snow=floor(5.*smoothstep(.44,.91,N.y+.27*(drift-.5))+.5)*.2;
   vec3 col=mix(vec3(.046,.065,.09),vec3(.168,.218,.298),snow);
   col*=.52+.71*light+.23*detail+.18*drift;
   col=mix(col,vec3(.057,.085,.11)*(.54+drift+light),cover*.89);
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
    col=vec3(.052,.073,.102)*(.6+drift+.4*t+.66*bough);
    col+=vec3(.041,.058,.081)*smoothstep(.72,1.,bough)*light;
   }
   float fade=(vLand.w<0.?smoothstep(75.,171.,d):smoothstep(14.,42.,d))*(1.-smoothstep(reach-730.,reach,d));
   if(fade<.005)discard;
   gl_FragColor=vec4(mix(airlight(eye),col,haze(d)),fade);
  }`});function reliefGeometry(e,i){const n=[],o=[],d=[],a=i+1,c=[],g=[],z={},D=e.i*atlasSize,s=e.j*atlasSize,t=e.kind==="lake"||e.kind==="river",l=rng(e.code^366243);function y(r,f){const p=r+D,u=f+s,m=featureGap(e,p,u);let h=mapHeight(p,u,e,m),L=forestCover(p,u,e,m);reliefRoad.nearest(p,u,z);const S=z.range,j=e.kind==="rock"?max(24,m+22):1/0;if(c.push(min(S,j)),S<hillsideReach){const x=z.station,b=z.lat,M=(t||e.plots?smoothSnow(m/22):1)*smoothSnow((x+500)/160),A=roadHeight(x),C=A+hillside(x,b,h-A)+.7*smoothSnow((abs(b)-5)/3)*(1-smoothSnow((S-17)/26));h+=(C-h)*M,L*=smoothSnow((S-13)/19),g.push(b,abs(b))}else g.push(0,128);if(n.push(r,h,-f),e.plots){const x=(p-e.x)/e.scale,b=(u-e.z)/e.scale;o.push(L,x*e.c-b*e.s,b*e.c+x*e.s,e.rowCount*10)}else o.push(L,t?m:250,t?1:0,0);return c.length-1}for(let r=0;r<=i;r++)for(let f=0;f<=i;f++){const p=!r||!f||f===i||r===i,u=((f+(p?0:(l()-.5)*.49))/i-.5)*atlasSize,m=((r+(p?0:(l()-.5)*.49))/i-.5)*atlasSize;if(y(u,m),f&&r){const h=f+r*a;d.push(h-a-1,h-a,h,h-a-1,h,h-1)}}const w=c.some(r=>r<100)?refineRoadTerrain(d,c,n,y,i===20):d;for(let r=0;r<a*a;r++){const f=3*r,p=4*r;if(o[p]<.22+l()*.65||t&&o[p+1]<22)continue;const u=n[f],m=n[f+1],h=n[f+2],L=7+l()*11,S=2+l()*3;for(let j=0;j<2;j++){const x=n.length/3,b=j?0:S,k=j?S:0;n.push(u-b,m-2,h-k,u,m+L,h,u+b,m-2,h+k),o.push(-1,0,0,-1,0,1,0,-1,1,0,0,-1),w.push(x,x+1,x+2),g.push(0,128,0,128,0,128)}}const v=new T.BufferGeometry;return v.setAttribute("position",new T.Float32BufferAttribute(n,3)),v.setAttribute("land",new T.Float32BufferAttribute(o,4)),v.setAttribute("corridor",new T.Float32BufferAttribute(g,2)),v.setIndex(w),v}const landscapeTiles=new Map;let atlasWindow="";const atlasQueue=[];let horizonSeed,horizonTime,horizonStation,horizonRange;function weatherRange(e){const i=min(.08,snowAir.time-horizonTime),n=horizonRange===void 0||horizonSeed!==seed||i<0||abs(distance-horizonStation)>100,o=snowAir.rate;skySnow.value=n?o:skySnow.value+clamp(o-skySnow.value,-.45*i,.45*i);const d=e-(e-1040)*smoothSnow((skySnow.value-.29)/.6),a=i*900;return horizonRange=n?d:horizonRange+clamp(d-horizonRange,-a,a),horizonSeed=seed,horizonStation=distance,horizonTime=snowAir.time,min(horizonRange,e)}function landscapeView(e,i,n){const o=landAt(e.x,e.z),d=touchDisplay&&cfg.preset<2,a=d?3:4,c=d?20:32,g=[seed,phase,o.i,o.j,c].join("/"),z=a*atlasSize-512;if(landscapeUniforms.reach.value=weatherRange(z),landscapeUniforms.pixelScale.value=renderer.domElement.height/820,atlasWindow!==g){atlasWindow=g,atlasQueue.length=0;for(const[s,t]of landscapeTiles)if(!(t.seed===seed&&t.phase===phase&&t.steps===c&&abs(t.i-o.i)<=a&&abs(t.j-o.j)<=a)){for(const l of t.objects)scene.remove(l),l.geometry.dispose();landscapeTiles.delete(s)}for(let s=o.i-a;s<=o.i+a;s++)for(let t=o.j-a;t<=o.j+a;t++){const l=s*1048576+t;if(!landscapeTiles.has(l)){const y=max(0,abs(s*atlasSize-e.x)-atlasSize/2),w=max(0,abs(t*atlasSize-e.z)-atlasSize/2);atlasQueue.push({i:s,j:t,key:l,d:Math.hypot(y,w)})}}atlasQueue.sort((s,t)=>t.d-s.d)}let D=2;for(atlasQueue.length&&reliefRoad.survey(distance);atlasQueue.length&&(D>0||atlasQueue[atlasQueue.length-1].d<=400);){const{i:s,j:t,key:l}=atlasQueue.pop(),y=landCell(s,t),w=mesh(reliefGeometry(y,c),reliefMaterial);D-=w.geometry.attributes.position.count>4*c*c?2:1,w.renderOrder=-8;const v=[w];y.kind==="village"&&addVillage(y,v),landscapeTiles.set(l,{i:s,j:t,steps:c,seed,phase,objects:v})}if(atlasQueue.length){const s=atlasQueue[atlasQueue.length-1];landscapeUniforms.reach.value=min(landscapeUniforms.reach.value,s.d)}for(const s of landscapeTiles.values()){const t=s.i*atlasSize-e.x,l=e.z-s.j*atlasSize,y=i*t+n*l,w=i*l-n*t;for(const v of s.objects)v.rotation.y=yaw,v.position.set(y,-chassisHeave,w)}}function clipLandscape(e,i){for(const{objects:n}of landscapeTiles.values()){const{x:o,z:d}=n[0].position;let a=e===camera&&o*o+d*d<(landscapeUniforms.reach.value+730)**2;for(let c=0;a&&c<6;c++){if(c===4)continue;const g=i.planes[c],z=g.normal;z.x*o+z.z*d+g.constant<-780&&(a=!1)}n[0].visible=a,n.length>1&&(n[1].visible=a&&o*o+d*d<1350*1350,n[2].visible=a)}}
