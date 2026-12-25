const warm=new T.SpotLight(16759681,0,0,.4,.04,2);warm.target.position.set(258,-160,-350),interior.add(warm,warm.target),renderer.shadowMap.enabled=!0,renderer.shadowMap.type=T.PCFSoftShadowMap,warm.castShadow=!0,warm.shadow.mapSize.set(1024,1024),warm.shadow.normalBias=1.2,warm.shadow.bias=-19e-5,warm.shadow.autoUpdate=!1,glassFrame.traverse(e=>{e.isMesh&&(e.castShadow=!0)});let lampSpill=0;function fixtureInCabin(e,i,c){return e.set(i.x,i.y-1.39,i.z).applyQuaternion(c),e.z+=.073,e}const cabinLighting=(()=>{const e=new T.Vector3,i=new T.Quaternion,c=new T.Matrix4,s=new T.Matrix4,n=new T.WebGLRenderTarget(1,1,{depthBuffer:!1,type:bufferType,generateMipmaps:!0,minFilter:T.LinearMipmapLinearFilter}),R=pass(`
 uniform sampler2D source;
 void main(){
  vec3 c=texture2D(source,v).rgb;
  gl_FragColor=vec4(min(c*c,vec3(4.)),1.);
 }`,{source:outside.texture}),w=new T.WebGLRenderTarget(3,1,{depthBuffer:!1,type:bufferType}),v=pass(headlightsGLSL+`
 uniform vec3 banks[3],bed;
 uniform sampler2D deposit;
 void main(){
  int i=int(gl_FragCoord.x);
  vec3 radiance=banks[i];
  if(i==0){
   for(int j=0;j<3;j++){
    vec3 p=vec3(0.,bed[j],-vec3(7.,12.,20.)[j]);
    vec3 beam=headlampLight(p)*crestShadow(p);
    radiance+=beam*beam*.19;
   }
  }
  // Estimate the clear area for the analytic diffuse approximation.
  float cover=0.;
  for(int j=0;j<64;j++){
   vec2 st=(vec2(j%8,j/8)+.5)/8.;
   vec2 px=i==0?st*vec2(1564.,650.):vec2(i==1?0.:800.,658.)+st*vec2(790.,452.);
   vec3 m=texture2D(deposit,px/vec2(1600.,1120.)).rgb;
   cover+=min(.97,.94*m.r+.22*m.g+.13*m.b);
  }
  gl_FragColor=vec4(radiance,1.-cover/64.);
 }`,{banks:[new T.Vector3,new T.Vector3,new T.Vector3],bed:new T.Vector3,deposit:liquid});Object.assign(v.u,beamUniforms);const S=[new T.Vector3,new T.Vector3],t={cabGrip:{value:S},cabTier:{value:1},cabLamp:{value:e},cabPower:{value:0},cabTint:{value:new T.Vector3(1,.51,.23)},cabWet:{value:liquid},cabSky:{value:new T.Vector3},cabSnow:{value:w.texture},cabNav:{value:0},cabPaths:{value:0},cabAtlas:{value:null},cabRoad:{value:n.texture},cabClip:{value:s}},m=`
 uniform vec3 cabLamp,cabSky,cabGrip[2],cabTint;
 uniform float cabPower,cabNav;
 void boxHit(vec3 p,vec3 inv,vec3 lo,vec3 hi,inout float t,inout vec3 normal){
  vec3 a=(lo-p)*inv,b=(hi-p)*inv;
  vec3 nearSide=min(a,b),farSide=max(a,b);
  float enter=max(max(nearSide.x,nearSide.y),nearSide.z);
  if(enter<=.0001||enter>=t||enter>min(min(farSide.x,farSide.y),farSide.z))return;
  t=enter;
  normal=enter==nearSide.x?vec3(-sign(inv.x),0.,0.):
         enter==nearSide.y?vec3(0.,-sign(inv.y),0.):vec3(0.,0.,-sign(inv.z));
 }
 void furniture(vec3 p,vec3 d,inout float t,inout vec3 n){
  vec3 inv=mix(vec3(-1.),vec3(1.),step(vec3(0.),d))/max(abs(d),vec3(.00001));
  boxHit(p,inv,vec3(-.49,-.69,-1.34),vec3(1.,-.111,-.766),t,n);
  boxHit(p,inv,vec3(-.20,-.26,-.97),vec3(.20,-.087,-.722),t,n);
  boxHit(p,inv,vec3(.235,-.56,-.80),vec3(.53,-.216,-.69),t,n);
  if(cabNav>.5)boxHit(p,inv,vec3(.277,-.338,-.706),vec3(.491,-.232,-.658),t,n);
  // Column shroud and the moving gloves. Ignore rays starting inside a proxy.
  boxHit(p,inv,vec3(-.071,-.322,-.746),vec3(.071,-.234,-.589),t,n);
  // Intersect the tilted wheel plane from either side. Leave the openings
  // between the pad and rim clear for the illuminated instrument faces.
  vec3 axis=vec3(0.,.20846,.97803),rel=p-vec3(0.,-.225,-.493);
  float z=dot(rel,axis),dz=dot(d,axis);
  if(abs(z)>.035&&z*dz<0.){
   float hit=-z/dz;
   float radius=length(rel+hit*d);
   if(hit<t&&(radius<.068||abs(radius-.166)<.018)){
    t=hit;n=sign(z)*axis;
   }
  }
  for(int s=0;s<2;s++){
   vec3 q=p-cabGrip[s];
   float b=dot(q,d),c=dot(q,q)-.047*.047;
   if(c>0.&&b<0.&&b*b>c){
    float hit=-b-sqrt(b*b-c);
    if(hit<t){t=hit;n=normalize(q+t*d);}
   }
   float x=float(s)*.706;
   // Match the .175 rad rake about the pivot in buildBucket.
   mat2 seat=mat2(.98473,-.17411,.17411,.98473);
   vec3 local=vec3(p.x-x,seat*(p.yz-vec2(-.484,.11)));
   vec3 dir=vec3(d.x,seat*d.yz);
   vec3 reciprocal=mix(vec3(-1.),vec3(1.),step(vec3(0.),dir))/max(abs(dir),vec3(.00001));
   float before=t;
   boxHit(local,reciprocal,vec3(-.18,0.,-.027),vec3(.18,.55,.076),t,n);
   if(t<before)n.yz=n.yz*seat;
   boxHit(p,inv,vec3(x-.12,.06,.168),vec3(x+.12,.237,.28),t,n);
   boxHit(p,inv,vec3(x-.19,-.65,-.25),vec3(x+.19,-.45,.134),t,n);
  }
 }
 uniform sampler2D cabWet,cabSnow;
 vec4 cabFront,cabLeft,cabRight;
 void readSnow(){
  cabFront=texelFetch(cabSnow,ivec2(0,0),0);
  cabLeft=texelFetch(cabSnow,ivec2(1,0),0);
  cabRight=texelFetch(cabSnow,ivec2(2,0),0);
 }
 const vec3 frontNormal=normalize(vec3(0.,.95,-1.));
 // Exit from the occupied volume through the first pane. The opaque
 // margins follow the header, A/B pillars and belt line of buildCabin.
 // Rear glazing is an approximation beyond the modelled front seats.
 float paneExit(vec3 p,vec3 d,out vec3 n){
  float t=(.9565+p.z-.95*p.y)/max(.00001,.95*d.y-d.z);
  n=frontNormal;
  float side=(d.x<0.?p.x+.524:1.04-p.x)/max(.00001,abs(d.x));
  if(side<t){t=side;n=vec3(sign(d.x),0.,0.);}
  float rear=(1.61-p.z-1.42*p.y)/max(.00001,d.z+1.42*d.y);
  if(rear<t){t=rear;n=normalize(vec3(0.,1.42,1.));}
  return t;
 }
 float paneFilter(vec3 q,vec3 n,vec3 d,float width){
  bool front=n.z<0.,back=n.z>0.;
  float edge=min(q.y+.126,.265-q.y);
  vec2 px;
  if(front||back){
   edge=min(edge,(back?.61:.732)-abs(q.x-.258)-.17*max(q.y,0.));
   px=vec2(q.x+.524,.65-(q.y+.13)*1.37931);
  }else{
   back=q.z>.337;
   if(back)edge=min(edge,min(q.z-.410,1.035-q.z));
   else{
    edge=.001*sideBorder(q*1000.);
    px=.001*sideFilm(q*1000.)+vec2(n.x>0.?.8:0.,.658);
   }
  }
  if(edge<=-width)return 0.;
  float cover=0.;
  if(!back){
   vec3 deposit=textureLod(cabWet,px/vec2(1.6,1.12),0.).rgb;
   cover=min(.97,.94*deposit.r+.22*deposit.g+.13*deposit.b);
  }
  float passEnergy=paneFlux(dot(n,d),back?.54:front?.87:.83).y;
  return smoothstep(-width,.028+width,edge)*(1.-cover)*passEnergy;
 }
 float paneTransmission(vec3 q,vec3 n,vec3 d){
  return paneFilter(q,n,d,0.);
 }
 float throughGlass(vec3 p,vec3 d){
  vec3 n;
  float t=paneExit(p,d,n);
  return t<=0.?1.:paneTransmission(p+t*d,n,d);
 }
 // Radiance from snow, with high angles seeing progressively more sky.
 vec3 windowLight(vec3 n,vec3 d){
  vec3 bank=n.z<0.?cabFront.rgb:n.z>0.?cabSky*1.35:n.x<0.?cabLeft.rgb:cabRight.rgb;
  // The snow banks stand above the road, especially beside the doors.
  return mix(bank,cabSky,smoothstep(-.12,n.x==0.?.24:.42,d.y));
 }
 // Soft, one-sided sources with finite area at the instrument faces.
 vec3 panelLight(vec3 p,vec3 n,vec3 centre,vec3 tint,float area){
  vec3 delta=centre-p;
  float d2=dot(delta,delta);
  vec3 l=delta*inversesqrt(max(d2,.00001));
  return tint*max(0.,-l.z)*max(0.,dot(n,l))*area/(area+3.14159*d2);
 }
 vec3 instruments(vec3 p,vec3 n){
  vec3 dial=vec3(.46,.114,.036);
  return panelLight(p,n,vec3(-.072,-.17,-.724),dial,.018)
   +panelLight(p,n,vec3(.072,-.17,-.724),dial,.018)
   +panelLight(p,n,vec3(.384,-.285,-.658),mix(vec3(.24,.102,.03),vec3(.11,.18,.24),cabNav),mix(.005,.018,cabNav));
 }`,F=`
 uniform mat4 cabClip;
 uniform sampler2D cabRoad,cabAtlas;
 uniform float cabPaths;
 // Projected solid angle of a disc of equal area. Broaden the cosine
 // near the horizon to account for the finite height of each aperture.
 float opening(vec3 delta,vec3 axis,vec3 n,float area){
  float d2=max(.0001,dot(delta,delta));
  vec3 l=delta*inversesqrt(d2);
  float a=area*max(0.,dot(l,axis));
  return a/(a+3.14159*d2)*max(0.,.15+.85*dot(n,l));
 }
 vec3 fillLight(vec3 p,vec3 n){
  vec3 sky=mix(cabSky,cabFront.rgb,.43)*cabFront.a*opening(vec3(.258,.064,-.896)-p,frontNormal,n,.76);
  sky+=mix(cabSky,cabLeft.rgb,.55)*cabLeft.a*opening(vec3(-.524,.06,-.296)-p,vec3(-1.,0.,0.),n,.46);
  sky+=mix(cabSky,cabRight.rgb,.55)*cabRight.a*opening(vec3(1.04,.06,-.296)-p,vec3(1.,0.,0.),n,.46);
  sky+=cabSky*.52*opening(vec3(.258,.04,1.46)-p,vec3(0.,0.,1.),n,.47);
  return sky*smoothstep(-.68,-.08,p.y)*.78+(cabLeft.rgb*cabLeft.a+cabRight.rgb*cabRight.a+cabFront.rgb*cabFront.a)*.023;
 }
 // Linear filtering within an XY slice, interpolate Z explicitly.
 vec3 probe(vec3 g,float face){
  vec2 uv=vec2(g.x+12.*floor(g.z),g.y+7.*face)/vec2(108.,42.);
  return mix(texture2D(cabAtlas,uv).rgb,texture2D(cabAtlas,uv+vec2(1./9.,0.)).rgb,fract(g.z));
 }
 vec3 pathLight(vec3 p,vec3 n){
  vec3 g=clamp((p+n*.027-vec3(-.46,-.55,-.704))/vec3(1.436,.81,.814),0.,1.)*vec3(11.,6.,8.)+vec3(.5,.5,0.);
  vec3 w=n*n;
  return w.x*probe(g,step(0.,n.x))+w.y*probe(g,2.+step(0.,n.y))+w.z*probe(g,4.+step(0.,n.z));
 }
 uniform float cabTier;
 // A glossy ray shares the same obstacles as diffuse paths, including
 // objects behind the observer. The closest surface owns the radiance.
 vec3 cabinRay(vec3 p,vec3 r,float rough,vec3 fill){
  vec3 n;
  float t=paneExit(p,r,n);
  float hit=t;
  vec3 normal=-n;
  if(t>0.)furniture(p,r,hit,normal);
  vec3 trim=fill*.085;
  if(hit<t){
   vec3 at=p+hit*r;
   // Backlit panels occupy only their visible faces. Keep the steering
   // column and gloves in front of them dark.
   if(normal.z>.9&&at.z<-.65){
    vec2 d=abs(at.xy-vec2(0.,-.17));
    float w=.004+.32*hit*rough*rough;
    float dial=1.-smoothstep(-w,w,max(d.x-.149,d.y-.053));
    trim+=vec3(.095,.021,.007)*dial;
    vec2 g=abs(at.xy-vec2(.384,-.285));
    float screen=1.-smoothstep(-w,w,max(g.x-.096,g.y-.0465));
    trim+=mix(vec3(.026,.011,.003),vec3(.046,.065,.09),cabNav)*screen;
   }
   return trim;
  }
  float width=min(.115,max(t,0.)*rough*rough*.48);
  float transmission=t<=0.?1.:paneFilter(p+t*r,n,r,width);
  if(transmission<=0.)return trim;
  vec3 env=windowLight(n,r);
  vec4 clip=cabClip*vec4(r,0.);
  vec2 uv=.5+.5*clip.xy/max(.001,clip.w);
  vec2 edge=min(uv,1.-uv);
  float valid=smoothstep(.0,.13,min(edge.x,edge.y))*step(.01,clip.w);
  // The footprint grows with GGX alpha and the actual capture size.
  float lod=log2(max(1.,.52*rough*rough*float(textureSize(cabRoad,0).y)));
  vec3 scenery=textureLod(cabRoad,uv,lod).rgb;
  return mix(trim,mix(env,scenery,valid*.87),transmission);
 }
 vec3 trimReflection(vec3 p,vec3 n,vec3 v,float rough,vec3 fill){
  float alpha=rough*rough;
  vec3 r=normalize(mix(reflect(-v,n),n,alpha*alpha));
  // Fixed quadrature around the specular direction. No frame noise or
  // dependence on the screen position of the moving wheel.
  vec3 x=normalize(cross(r,abs(r.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.)));
  vec3 y=cross(r,x);
  float weight=0.;
  vec3 sum=vec3(0.);
  // Broad plastic lobes already sample a filtered exterior. Spend the
  // second ring on glossy trim and reserve one ray for matte surfaces.
  float matte=smoothstep(.48,.78,rough);
#ifdef SZ_MOBILE
  // One filtered sample on plastic. Symmetric pairs on glossy trim.
  int count=rough<.12||rough>=.48?0:int(cabTier)*2;
#else
  int count=rough<.12||matte>=1.?0:int(cabTier)*4;
#endif
  if(matte>.5)count=min(count,4);
  for(int i=0;i<=count;i++){
   vec3 d=r;
   float w=1.;
   if(i>0){
#ifdef SZ_MOBILE
    float a=(count==2?3.14159265:1.57079633)*float(i);
#else
    float a=1.57079633*float(i)+(i>4?.78539816:0.);
#endif
    d=normalize(r+alpha*(i>4?1.85:.87)*(cos(a)*x+sin(a)*y));
    w=smoothstep(0.,.35,dot(n,d))*(i>4?.42:.72);
   }
   if(w>0.)sum+=w*cabinRay(p,d,rough,fill);
   weight+=w;
  }
  return mix(sum/weight,fill,alpha*mix(count==0?.52:.32,.78,matte));
 }`,D=T.ShaderChunk.lights_fragment_begin.replace("getSpotLightInfo( spotLight, geometryPosition, directLight );",`getSpotLightInfo( spotLight, geometryPosition, directLight );
   if(directLight.visible)directLight.color*=throughGlass(cabP,normalize(cabLamp-cabP));`);function M(o){Object.assign(o.uniforms,t),o.fragmentShader=mobileGLSL+glassOptics+m+F+`
`+o.fragmentShader.replace("#include <lights_fragment_begin>",`
    vec3 cabP=(cameraPosition-vViewPosition*mat3(viewMatrix))*.001;
    `+D).replace("#include <lights_fragment_end>",`
    readSnow();
    vec3 cabN=inverseTransformDirection(geometryNormal,viewMatrix);
    vec3 cabV=inverseTransformDirection(geometryViewDir,viewMatrix);
    vec3 fill=cabPaths>.5?pathLight(cabP,cabN):fillLight(cabP,cabN);
    // The cluster is recessed under a hood. Its two warm dial rims
    // illuminate opposite sides of the wheel and the driver's fingers.
    vec3 cluster=instruments(cabP,cabN);
    float hood=1.-.72*smoothstep(-.105,.015,cabP.y);
    fill+=cluster*mix(1.,hood,1.-smoothstep(.15,.32,abs(cabP.x)));
    iblIrradiance=PI*fill;
    radiance=trimReflection(cabP,cabN,cabV,material.roughness,fill);
    #ifdef USE_CLEARCOAT
     vec3 coatN=inverseTransformDirection(geometryClearcoatNormal,viewMatrix);
     // Resolve the independent normal of the smooth top layer once.
     clearcoatRadiance=cabinRay(cabP,reflect(-cabV,coatN),material.clearcoatRoughness,fill);
    #endif
    #include <lights_fragment_end>`)}let p;function C(){let o=0,z=0;for(let a=0;a<lamps.length&&lampPower[a]>0;a++){const d=lampPower[a]/lamps[a].lengthSq();d>z&&(z=d,o=a)}const u=lamps[o],b=Math.hypot(u.x,u.z),f=lampPower[o]*(1-T.MathUtils.smoothstep(b,21,30));lampSpill=lampPower[o]*max(0,1-b/15)**2,shellPaint.envMapIntensity=.02+.23*max(0,1-b/18)**2,i.copy(bodyRotation).invert(),fixtureInCabin(e,u,i),f||e.set(0,6,-3),warm.position.copy(e).multiplyScalar(1e3);const h=warm.position.distanceTo(warm.target.position);warm.angle=Math.asin(min(.95,1820/h)),warm.shadow.camera.near=max(50,h-1900),warm.shadow.camera.far=h+1900,warm.shadow.camera.updateProjectionMatrix(),t.cabPower.value=f*114;const r=t.cabTint.value;streetAxes[o].lengthSq()>.5?r.set(1,.51,.23):r.set(.8,.88,1),warm.color.setRGB(r.x,r.y,r.z),warm.intensity=t.cabPower.value*1e6,warm.shadow.needsUpdate=f>0;const{woods:g,white:L}=winterAt(distance),l=t.cabSky.value.set(.087,.121,.177).multiplyScalar(1-.54*g+.22*L);if(l.lerp(solar.u.solFill.value,solar.u.solData.value.x),l.multiplyScalar(1+solar.u.solData.value.x*.88),solar.sun&&!touchDisplay&&cfg.preset>0){const a=solar.u.solKey.value;warm.position.copy(solar.u.solDir.value).applyQuaternion(i).multiplyScalar(26e3).add(warm.target.position),warm.angle=.084,warm.shadow.camera.near=22900,warm.shadow.camera.far=29e3,warm.shadow.camera.updateProjectionMatrix(),warm.color.setRGB(a.x,a.y,a.z),warm.intensity=a.x*152e7,warm.shadow.needsUpdate=!0}l.addScaledVector(r,t.cabPower.value*(.062+.09*L)/e.lengthSq());const x=(a,d,V)=>{const B=(e.x-d)**2+(e.z-V)**2+(e.y+1.39)**2;return a.copy(r).multiplyScalar(f*max(0,41/B-.038))},[N,k,P]=v.u.banks.value;x(k,-2.6,-.6).addScaledVector(l,1.1),x(P,3.1,-.6).addScaledVector(l,1.1),x(N,.26,-7).addScaledVector(l,.56);const j=.5+.5*sin(.59*distance+.87*sin(.31*distance));k.multiplyScalar(1+g*(j-.5)*.33),P.multiplyScalar(1+g*.14*sin(.47*distance+1.6));const y=a=>roadHeight(distance+a*cos(yaw-heading(distance)))-chassisHeave;v.u.bed.value.set(y(7),y(12),y(20)),v.draw(w),t.cabNav.value=+ui.navigation,t.cabTier.value=cfg.preset;for(const[a,d]of driver.hands.entries())d.palm.localToWorld(S[a].set(0,0,24)).multiplyScalar(.001);t.cabPaths.value=cfg.tracing,cfg.tracing&&(p||(p=createCabinPaths(glassOptics+m,t)),p.draw(),t.cabAtlas.value=p.texture),s.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(c.makeRotationFromQuaternion(bodyRotation));const q=(touchDisplay?[192,256,384]:[192,320,512])[cfg.preset];n.setSize(q,max(1,Math.round(q/camera.aspect))),R.draw(n)}return{update:C,shade:M,windows:m,exterior:n.texture}})();function createCabinPaths(e,i){const c=new T.WebGLRenderTarget(108,42,{depthBuffer:!1,type:bufferType}),s=pass(e+`
 uniform int sampleCount;
 vec3 cosineSample(vec3 n,float u,float v){
  float a=v*6.2831853;
  vec3 x=normalize(cross(n,abs(n.y)>.9?vec3(0.,0.,1.):vec3(0.,1.,0.)));
  return n*sqrt(1.-u)+sqrt(u)*(x*cos(a)+cross(n,x)*sin(a));
 }
 vec3 tracePath(vec3 p,vec3 d,vec2 xi){
  vec3 sum=vec3(0.);
  float throughput=1.;
  for(int bounce=0;bounce<3;bounce++){
   vec3 outward;
   float exitDistance=paneExit(p,d,outward);
   float t=exitDistance;
   vec3 n=-outward;
   float ceiling=(d.y>0.?.295-p.y:p.y+.69)/max(abs(d.y),.00001);
   if(ceiling<t){t=ceiling;n=vec3(0.,-sign(d.y),0.);}
   furniture(p,d,t,n);
   p+=t*d;
   if(t==exitDistance){
    float transmission=paneTransmission(p,outward,d);
    if(transmission>0.)return sum+throughput*windowLight(outward,d)*transmission;
   }
   if(bounce==2)break;
   // Diffuse BRDF times cosine divided by the sampling PDF = albedo.
   throughput*=p.y>.29?.19:p.y<-.63?.018:.052;
   p+=n*.001;
   sum+=throughput*instruments(p,n);
   vec3 delta=cabLamp-p;
   vec3 l=normalize(delta);
   float cosine=max(0.,dot(n,l));
   if(cabPower*cosine>0.){
    float dist=20.;
    vec3 blocker=vec3(0.);
    furniture(p,l,dist,blocker);
    if(dist==20.)sum+=throughput*cabTint*throughGlass(p,l)*cabPower*cosine/(3.14159*dot(delta,delta));
   }
   d=cosineSample(n,xi.x,xi.y);
   xi=fract(xi*vec2(23.37,17.13)+vec2(.31,.43));
  }
  return sum;
 }
 void main(){
  readSnow();
  vec2 cell=floor(gl_FragCoord.xy);
  vec3 grid=vec3(mod(cell.x,12.),mod(cell.y,7.),floor(cell.x/12.))/vec3(11.,6.,8.);
  vec3 p=vec3(-.46,-.55,-.704)+grid*vec3(1.436,.81,.814);
  // Keep the bottom probes above the cushions and out of the DIN stack.
  if(p.z>-.25&&min(abs(p.x),abs(p.x-.706))<.19)p.y=max(p.y,-.448);
  if(p.x>.235&&p.x<.53&&p.y<-.216)p.z=max(p.z,-.688);
  int face=int(cell.y)/7;
  vec3 n=vec3(0.);n[face/2]=face%2==0?-1.:1.;
  vec3 sum=vec3(0.);
  for(int i=0;i<160;i++){
   if(i>=sampleCount)break;
   float k=float(i)+.5;
   vec3 d=cosineSample(n,k/float(sampleCount),fract(k*.618034));
   sum+=tracePath(p,d,fract(k*vec2(.41421356,.73205081)));
  }
  gl_FragColor=vec4(sum/float(sampleCount),1.);
 }`,{sampleCount:0});for(const n of["cabLamp","cabPower","cabTint","cabWet","cabSky","cabSnow","cabNav","cabGrip"])s.u[n]=i[n];return{texture:c.texture,draw(){s.u.sampleCount.value=[48,96,160][cfg.preset],s.draw(c)}}}
