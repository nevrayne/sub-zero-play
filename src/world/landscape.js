const landscapeProjection=`
 vec4 landscapeClip(vec3 p){
  vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);
  // Keep the entire triangle on the same depth curve, including vertices
  // behind the eye. Otherwise clipping can leave a wedge across the sky.
  float z=max(q.w,0.);
  float d=246.+169.*z/(z+570.);
  q.z=(-projectionMatrix[2][2]+projectionMatrix[3][2]/d)*q.w;
  return q;
 }`,landscapeUniforms={...solar.u,snowDensity:uniforms.snowDensity,moonDirection:uniforms.moonDirection,grain:uniforms.grain,reach:{value:0},pixelScale:{value:1}},landscapeAir=sunGLSL+`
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
  }`});function reliefGeometry(e,f){const n=[],t=[],h=[],a=f+1,r=[],x=[],y={},S=e.i*atlasSize,s=e.j*atlasSize,o=e.kind==="lake"||e.kind==="river",l=rng(e.code^366243);function w(i,c){const p=i+S,u=c+s,z=featureGap(e,p,u);let d=mapHeight(p,u,e,z),D=forestCover(p,u,e,z);reliefRoad.nearest(p,u,y);const L=y.range;if(r.push(L),L<70){const m=y.station,g=y.lat,j=(o||e.plots?smoothSnow(z/22):1)*smoothSnow((m+500)/160),k=roadHeight(m)+hillside(m,g)+.7*smoothSnow((abs(g)-5)/3)*(1-smoothSnow((L-17)/26));d+=(k-d)*j,D*=smoothSnow((L-13)/19),x.push(g,abs(g))}else x.push(0,128);if(n.push(i,d,-c),e.plots){const m=(p-e.x)/e.scale,g=(u-e.z)/e.scale;t.push(D,m*e.c-g*e.s,g*e.c+m*e.s,e.rowCount*10)}else t.push(D,o?z:250,o?1:0,0);return r.length-1}for(let i=0;i<=f;i++)for(let c=0;c<=f;c++){const p=!i||!c||c===f||i===f,u=((c+(p?0:(l()-.5)*.49))/f-.5)*atlasSize,z=((i+(p?0:(l()-.5)*.49))/f-.5)*atlasSize;if(w(u,z),c&&i){const d=c+i*a;h.push(d-a-1,d-a,d,d-a-1,d,d-1)}}const b=r.some(i=>i<100)?refineRoadTerrain(h,r,n,w,f===20):h;for(let i=0;i<a*a;i++){const c=3*i,p=4*i;if(t[p]<.22+l()*.65||o&&t[p+1]<22)continue;const u=n[c],z=n[c+1],d=n[c+2],D=7+l()*11,L=2+l()*3;for(let m=0;m<2;m++){const g=n.length/3,M=m?0:L,j=m?L:0;n.push(u-M,z-2,d-j,u,z+D,d,u+M,z-2,d+j),t.push(-1,0,0,-1,0,1,0,-1,1,0,0,-1),b.push(g,g+1,g+2),x.push(0,128,0,128,0,128)}}const v=new T.BufferGeometry;return v.setAttribute("position",new T.Float32BufferAttribute(n,3)),v.setAttribute("land",new T.Float32BufferAttribute(t,4)),v.setAttribute("corridor",new T.Float32BufferAttribute(x,2)),v.setIndex(b),v}const landscapeTiles=new Map;let atlasWindow="";const atlasQueue=[];function landscapeView(e,f,n){const t=landAt(e.x,e.z),h=touchDisplay&&cfg.preset<2,a=h?3:4,r=h?20:32,x=[seed,phase,t.i,t.j,r].join("/"),y=a*atlasSize-512;if(landscapeUniforms.reach.value=y-(y-1040)*smoothSnow((uniforms.snowDensity.value-.29)/.6),landscapeUniforms.pixelScale.value=renderer.domElement.height/820,atlasWindow!==x){atlasWindow=x,atlasQueue.length=0;for(const[s,o]of landscapeTiles)if(!(o.seed===seed&&o.phase===phase&&o.steps===r&&abs(o.i-t.i)<=a&&abs(o.j-t.j)<=a)){for(const l of o.objects)scene.remove(l),l.geometry.dispose();landscapeTiles.delete(s)}for(let s=t.i-a;s<=t.i+a;s++)for(let o=t.j-a;o<=t.j+a;o++){const l=s*1048576+o;if(!landscapeTiles.has(l)){const w=max(0,abs(s*atlasSize-e.x)-atlasSize/2),b=max(0,abs(o*atlasSize-e.z)-atlasSize/2);atlasQueue.push({i:s,j:o,key:l,d:Math.hypot(w,b)})}}atlasQueue.sort((s,o)=>o.d-s.d)}let S=2;for(atlasQueue.length&&reliefRoad.survey(distance);atlasQueue.length&&(S>0||atlasQueue[atlasQueue.length-1].d<=400);){const{i:s,j:o,key:l}=atlasQueue.pop(),w=landCell(s,o),b=mesh(reliefGeometry(w,r),reliefMaterial);S-=b.geometry.attributes.position.count>4*r*r?2:1,b.renderOrder=-8;const v=[b];w.kind==="village"&&addVillage(w,v),landscapeTiles.set(l,{i:s,j:o,steps:r,seed,phase,objects:v})}if(atlasQueue.length){const s=atlasQueue[atlasQueue.length-1];landscapeUniforms.reach.value=min(landscapeUniforms.reach.value,s.d)}for(const s of landscapeTiles.values()){const o=s.i*atlasSize-e.x,l=e.z-s.j*atlasSize,w=f*o+n*l,b=f*l-n*o;for(const v of s.objects)v.rotation.y=yaw,v.position.set(w,-chassisHeave,b)}}function clipLandscape(e,f){for(const{objects:n}of landscapeTiles.values()){const{x:t,z:h}=n[0].position;let a=e===camera&&t*t+h*h<(landscapeUniforms.reach.value+730)**2;for(let r=0;a&&r<6;r++){if(r===4)continue;const x=f.planes[r],y=x.normal;y.x*t+y.z*h+x.constant<-780&&(a=!1)}n[0].visible=a,n.length>1&&(n[1].visible=a&&t*t+h*h<1350*1350,n[2].visible=a)}}
