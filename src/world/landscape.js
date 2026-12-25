const landscapeProjection=`
 vec4 landscapeClip(vec3 p){
  vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);
  // Keep the entire triangle on the same depth curve, including vertices
  // behind the eye. Otherwise clipping can leave a wedge across the sky.
  float z=max(q.w,0.);
  float d=246.+169.*z/(z+570.);
  q.z=(-projectionMatrix[2][2]+projectionMatrix[3][2]/d)*q.w;
  return q;
 }`,landscapeUniforms={snowDensity:uniforms.snowDensity,moonDirection:uniforms.moonDirection,grain:uniforms.grain,reach:{value:0},pixelScale:{value:1}},landscapeAir=`
 uniform float snowDensity,reach;
 uniform vec3 moonDirection;
 float haze(float d){
  return exp(-d*(.00038+.007*snowDensity*snowDensity))*(1.-smoothstep(reach-730.,reach,d));
 }
 vec3 airlight(vec3 p){
  float halo=pow(max(0.,dot(normalize(p),moonDirection)),12.);
  return vec3(.064,.075,.096)+vec3(.029,.032,.037)*(halo+snowDensity*.65);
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
   float fade=(vLand.w<0.?smoothstep(75.,171.,d):smoothstep(14.,42.,d))*(1.-smoothstep(reach-730.,reach,d));
   if(fade<.005)discard;
   gl_FragColor=vec4(mix(airlight(eye),col,haze(d)),fade);
  }`});function reliefGeometry(e,f){const n=[],o=[],h=[],a=f+1,r=[],y=[],x={},L=e.i*atlasSize,s=e.j*atlasSize,t=e.kind==="lake"||e.kind==="river",c=rng(e.code^366243);function w(i,l){const p=i+L,u=l+s,z=featureGap(e,p,u);let d=mapHeight(p,u,e,z),j=forestCover(p,u,e,z);reliefRoad.nearest(p,u,x);const S=x.range;if(r.push(S),S<70){const m=x.station,g=x.lat,D=(t||e.plots?smoothSnow(z/22):1)*smoothSnow((m+500)/160),M=roadHeight(m)+hillside(m,g)+.7*smoothSnow((abs(g)-5)/3)*(1-smoothSnow((S-17)/26));d+=(M-d)*D,j*=smoothSnow((S-13)/19),y.push(g,abs(g))}else y.push(0,128);if(n.push(i,d,-l),e.plots){const m=(p-e.x)/e.scale,g=(u-e.z)/e.scale;o.push(j,m*e.c-g*e.s,g*e.c+m*e.s,e.rowCount*10)}else o.push(j,t?z:250,t?1:0,0);return r.length-1}for(let i=0;i<=f;i++)for(let l=0;l<=f;l++){const p=!i||!l||l===f||i===f,u=((l+(p?0:(c()-.5)*.49))/f-.5)*atlasSize,z=((i+(p?0:(c()-.5)*.49))/f-.5)*atlasSize;if(w(u,z),l&&i){const d=l+i*a;h.push(d-a-1,d-a,d,d-a-1,d,d-1)}}const b=r.some(i=>i<100)?refineRoadTerrain(h,r,n,w,f===20):h;for(let i=0;i<a*a;i++){const l=3*i,p=4*i;if(o[p]<.22+c()*.65||t&&o[p+1]<22)continue;const u=n[l],z=n[l+1],d=n[l+2],j=7+c()*11,S=2+c()*3;for(let m=0;m<2;m++){const g=n.length/3,k=m?0:S,D=m?S:0;n.push(u-k,z-2,d-D,u,z+j,d,u+k,z-2,d+D),o.push(-1,0,0,-1,0,1,0,-1,1,0,0,-1),b.push(g,g+1,g+2),y.push(0,128,0,128,0,128)}}const v=new T.BufferGeometry;return v.setAttribute("position",new T.Float32BufferAttribute(n,3)),v.setAttribute("land",new T.Float32BufferAttribute(o,4)),v.setAttribute("corridor",new T.Float32BufferAttribute(y,2)),v.setIndex(b),v}const landscapeTiles=new Map;let atlasWindow="";const atlasQueue=[];function landscapeView(e,f,n){const o=landAt(e.x,e.z),h=touchDisplay&&cfg.preset<2,a=h?3:4,r=h?20:32,y=[seed,phase,o.i,o.j,r].join("/"),x=a*atlasSize-512;if(landscapeUniforms.reach.value=x-(x-1040)*smoothSnow((uniforms.snowDensity.value-.29)/.6),landscapeUniforms.pixelScale.value=renderer.domElement.height/820,atlasWindow!==y){atlasWindow=y,atlasQueue.length=0;for(const[s,t]of landscapeTiles)if(!(t.seed===seed&&t.phase===phase&&t.steps===r&&abs(t.i-o.i)<=a&&abs(t.j-o.j)<=a)){for(const c of t.objects)scene.remove(c),c.geometry.dispose();landscapeTiles.delete(s)}for(let s=o.i-a;s<=o.i+a;s++)for(let t=o.j-a;t<=o.j+a;t++){const c=s*1048576+t;if(!landscapeTiles.has(c)){const w=max(0,abs(s*atlasSize-e.x)-atlasSize/2),b=max(0,abs(t*atlasSize-e.z)-atlasSize/2);atlasQueue.push({i:s,j:t,key:c,d:Math.hypot(w,b)})}}atlasQueue.sort((s,t)=>t.d-s.d)}let L=2;for(atlasQueue.length&&reliefRoad.survey(distance);atlasQueue.length&&(L>0||atlasQueue[atlasQueue.length-1].d<=400);){const{i:s,j:t,key:c}=atlasQueue.pop(),w=landCell(s,t),b=mesh(reliefGeometry(w,r),reliefMaterial);L-=b.geometry.attributes.position.count>4*r*r?2:1,b.renderOrder=-8;const v=[b];w.kind==="village"&&addVillage(w,v),landscapeTiles.set(c,{i:s,j:t,steps:r,seed,phase,objects:v})}if(atlasQueue.length){const s=atlasQueue[atlasQueue.length-1];landscapeUniforms.reach.value=min(landscapeUniforms.reach.value,s.d)}for(const s of landscapeTiles.values()){const t=s.i*atlasSize-e.x,c=e.z-s.j*atlasSize,w=f*t+n*c,b=f*c-n*t;for(const v of s.objects)v.rotation.y=yaw,v.position.set(w,-chassisHeave,b)}}function clipLandscape(e,f){for(const{objects:n}of landscapeTiles.values()){const{x:o,z:h}=n[0].position;let a=e===camera&&o*o+h*h<(landscapeUniforms.reach.value+730)**2;for(let r=0;a&&r<6;r++){if(r===4)continue;const y=f.planes[r],x=y.normal;x.x*o+x.z*h+y.constant<-780&&(a=!1)}n[0].visible=a,n.length>1&&(n[1].visible=a&&o*o+h*h<1350*1350,n[2].visible=a)}}
