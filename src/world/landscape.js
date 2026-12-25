const landscapeProjection=`
 vec4 landscapeClip(vec3 p){
  vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);
  if(q.w>0.){
   float d=235.+180.*q.w/(q.w+570.);
   q.z=(-projectionMatrix[2][2]+projectionMatrix[3][2]/d)*q.w;
  }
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
  varying vec4 vLand;
  varying vec3 eye;
  varying vec2 uvLand;
  void main(){
   eye=(modelMatrix*vec4(position,1.)).xyz;
   vLand=land;
   uvLand=position.xz;
   gl_Position=landscapeClip(eye);
  }`,fragmentShader:landscapeAir+`
  uniform sampler2D grain;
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
  }`});function reliefGeometry(o,r){const i=[],t=[],c=[],s=r+1,f=o.i*atlasSize,m=o.j*atlasSize,p=o.kind==="lake"||o.kind==="river",g=rng(o.code^366243);for(let e=0;e<=r;e++)for(let a=0;a<=r;a++){const v=!e||!a||a===r||e===r,h=((a+(v?0:(g()-.5)*.49))/r-.5)*atlasSize,l=((e+(v?0:(g()-.5)*.49))/r-.5)*atlasSize,u=h+f,y=l+m,x=featureGap(o,u,y),w=mapHeight(u,y,o,x),z=forestCover(u,y,o,x);if(i.push(h,w,-l),o.plots){const d=(u-o.x)/o.scale,b=(y-o.z)/o.scale;t.push(z,d*o.c-b*o.s,b*o.c+d*o.s,o.rowCount*10)}else t.push(z,p?x:250,p?1:0,0);if(a&&e){const d=a+e*s;c.push(d-s-1,d-s,d,d-s-1,d,d-1)}}for(let e=0;e<s*s;e++){const a=3*e,v=4*e;if(t[v]<.22+g()*.65||p&&t[v+1]<22)continue;const h=i[a],l=i[a+1],u=i[a+2],y=7+g()*11,x=2+g()*3;for(let w=0;w<2;w++){const z=i.length/3,d=w?0:x,b=w?x:0;i.push(h-d,l-2,u-b,h,l+y,u,h+d,l-2,u+b),t.push(-1,0,0,-1,0,1,0,-1,1,0,0,-1),c.push(z,z+1,z+2)}}const n=new T.BufferGeometry;return n.setAttribute("position",new T.Float32BufferAttribute(i,3)),n.setAttribute("land",new T.Float32BufferAttribute(t,4)),n.setIndex(c),n}const landscapeTiles=new Map;let atlasWindow="";const atlasQueue=[];function landscapeView(o,r,i){const t=landAt(o.x,o.z),c=touchDisplay&&cfg.preset<2,s=c?3:4,f=c?20:32,m=[seed,t.i,t.j,f].join("/"),p=s*atlasSize-512;if(landscapeUniforms.reach.value=p-(p-1040)*smoothSnow((uniforms.snowDensity.value-.29)/.6),landscapeUniforms.pixelScale.value=renderer.domElement.height/820,atlasWindow!==m){atlasWindow=m,atlasQueue.length=0;for(const[n,e]of landscapeTiles)if(!(e.seed===seed&&e.steps===f&&abs(e.i-t.i)<=s&&abs(e.j-t.j)<=s)){for(const a of e.objects)scene.remove(a),a.geometry.dispose();landscapeTiles.delete(n)}for(let n=t.i-s;n<=t.i+s;n++)for(let e=t.j-s;e<=t.j+s;e++){const a=n*1048576+e;landscapeTiles.has(a)||atlasQueue.push({i:n,j:e,key:a,d:(n-t.i)**2+(e-t.j)**2})}atlasQueue.sort((n,e)=>e.d-n.d)}let g=2;for(;atlasQueue.length&&(g-- >0||atlasQueue[atlasQueue.length-1].d<=2);){const{i:n,j:e,key:a}=atlasQueue.pop(),v=landCell(n,e),h=mesh(reliefGeometry(v,f),reliefMaterial);h.renderOrder=-8;const l=[h];v.kind==="village"&&addVillage(v,l),landscapeTiles.set(a,{i:n,j:e,steps:f,seed,objects:l})}for(const n of landscapeTiles.values()){const e=n.i*atlasSize-o.x,a=o.z-n.j*atlasSize,v=r*e+i*a,h=r*a-i*e;for(const l of n.objects)l.rotation.y=yaw,l.position.set(v,-chassisHeave,h)}}function clipLandscape(o,r){for(const{objects:i}of landscapeTiles.values()){const{x:t,z:c}=i[0].position;let s=o===camera&&t*t+c*c<(landscapeUniforms.reach.value+730)**2;for(let f=0;s&&f<6;f++){if(f===4)continue;const m=r.planes[f],p=m.normal;p.x*t+p.z*c+m.constant<-780&&(s=!1)}i[0].visible=s,i.length>1&&(i[1].visible=s&&t*t+c*c<1350*1350,i[2].visible=s)}}
