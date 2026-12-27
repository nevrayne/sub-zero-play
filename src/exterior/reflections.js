function createBodyProbe(){const n=()=>[64,96,128][cfg.preset],a=()=>new T.WebGLCubeRenderTarget(n(),{type:bufferType,generateMipmaps:!0,minFilter:T.LinearMipmapLinearFilter,depthBuffer:!1});let e=a();const i=new T.WebGLRenderTarget(n(),n(),{type:bufferType});i.depthTexture=new T.DepthTexture(n(),n(),T.UnsignedIntType);const r=new T.CubeCamera(.22,420,e);r.coordinateSystem=renderer.coordinateSystem,r.updateCoordinateSystem(),r.position.set(0,1.42,0);const f=new T.Mesh(fsQuad,new T.ShaderMaterial({uniforms:{colour:{value:i.texture},depth:{value:i.depthTexture},clipRange:{value:new T.Vector2(.22,420)}},depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 st;
   uniform sampler2D colour,depth;
   uniform vec2 clipRange;
   void main(){
    vec3 rgb=texture2D(colour,st).rgb;
    float z=texture2D(depth,st).r;
    float axial=clipRange.x*clipRange.y/mix(clipRange.y,clipRange.x,z);
    float range=axial*length(vec3(2.*st-1.,1.));
    // The alpha channel holds 4/(4+metres). Sky has no parallax.
    gl_FragColor=vec4(${hdr?"rgb*rgb":"rgb"},z>=1.?0.:4./(4.+range));
   }`}));f.frustumCulled=!1;const p=r.children.map(()=>new T.Vector3),h=p.map(()=>new T.Vector3),s=new T.Vector3,c=new T.Matrix3,t={environment:{value:e.texture},toTrack:{value:c},shift:{value:h}};let l=0,u=!1;function v(g){n()!==e.width&&(e.dispose(),e=a(),r.renderTarget=e,t.environment.value=e.texture,i.setSize(n(),n()),u=!1),r.rotation.y=yaw,r.updateMatrixWorld(!0),c.setFromMatrix4(r.matrixWorld).transpose();const x=vehicleOrigin();s.set(x.x,chassisHeave,-x.z);const b=g||!u||s.distanceToSquared(p[(l+5)%6])>100;if(!b&&speed===0)return;const w=b?6:cfg.preset===2&&speed>18?2:1,M=renderer.getRenderTarget(),z=renderer.getActiveCubeFace(),R=renderer.getActiveMipmapLevel();try{for(let m=0;m<w;m++){const y=l;renderer.setRenderTarget(i),renderer.render(scene,r.children[y]),e.texture.generateMipmaps=m===w-1,renderer.setRenderTarget(e,y),renderer.render(f,ortho),p[y].copy(s).add(r.position),l=(y+1)%6}for(let m=0;m<6;m++)h[m].subVectors(s,p[m]);u=!0}finally{e.texture.generateMipmaps=!0,renderer.setRenderTarget(M,z,R)}}return{uniforms:t,update:v}}const bodyProbeGLSL=`
 uniform mat3 toTrack;
 uniform vec3 shift[6];
 uniform samplerCube environment;
 int probeFace(vec3 r){
  vec3 a=abs(r);
  if(a.x>=max(a.y,a.z))return r.x>0.?0:1;
  if(a.y>=a.z)return r.y>0.?2:3;
  return r.z>0.?4:5;
 }
 // Reproject from the surface rather than the roof. Intersect the sampled
 // range sphere, preferring a ground plane for nearby, downward rays.
 vec3 probeLookup(vec3 ray,vec3 origin,vec3 sampleDir,float packedRange){
  if(packedRange<=.035)return ray;
  float range=4./packedRange-4.;
  float along=dot(origin,ray);
  float disc=range*range-dot(origin,origin)+along*along;
  float t=sqrt(max(0.,disc))-along;
  float height=range*sampleDir.y;
  float ground=smoothstep(.15,.55,-ray.y)*smoothstep(.72,1.16,-height);
  t=mix(t,(origin.y-height)/max(.04,-ray.y),ground);
  if(t<=.02)return ray;
  float w=smoothstep(.035,.09,packedRange)*smoothstep(.02,.2,t);
  return normalize(mix(ray,normalize(origin+t*ray),w));
 }
 vec3 parallax(vec3 direction,vec3 position){
  vec3 ray=toTrack*direction;
  vec3 origin=toTrack*position+shift[probeFace(ray)];
  float d=textureLod(environment,ray,0.).a;
  vec3 corrected=probeLookup(ray,origin,ray,d);
  float refined=textureLod(environment,corrected,0.).a;
  vec3 second=probeLookup(ray,toTrack*position+shift[probeFace(corrected)],corrected,refined);
  // Reject the second hit at disocclusions instead of stretching a tree
  // silhouette across a sky or snow boundary.
  float confidence=1.-smoothstep(.04,.18,abs(d-refined));
  return normalize(mix(corrected,second,confidence));
 }
 vec3 incident(vec3 ray,float lod){
  vec3 colour=textureLod(environment,ray,lod).rgb;
  return ${hdr?"colour":"colour*colour"};
 }
`;function createOuterMirrorViews({root:d,sideMirrors:o},n){const a=new T.PerspectiveCamera(20,2,.05,420);a.layers.enable(4);const e=new T.Vector3,i=new T.Vector3,r=new T.Vector3,f=new T.Frustum,p=new T.Matrix4,h=new T.Sphere(e,.12),s=o.map(c=>{const t=new T.WebGLRenderTarget(512,256,{type:bufferType}),l=new T.Matrix4,u={value:0};return c.glass.material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...n.uniforms,closeMap:{value:t.texture},mirrorClip:{value:l},weight:u,wingSnow:{value:glassSnow.mirrors[c.side<0?0:1].texture}},vertexShader:`
    varying vec2 glassUV;
    varying vec3 p,n;
    void main(){
     glassUV=uv;
     p=(modelMatrix*vec4(position,1.)).xyz;
     n=normalize(mat3(modelMatrix)*normal);
     gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    ${bodyProbeGLSL}
    ${mirrorSnowGLSL}
    varying vec2 glassUV;
    varying vec3 p,n;
    uniform mat4 mirrorClip;
    uniform sampler2D closeMap;
    uniform float weight;
    void main(){
     vec3 ray=reflect(normalize(p-cameraPosition),normalize(n));
     vec4 projected=mirrorClip*vec4(ray,0.);
     vec2 st=.5+.5*projected.xy/max(.001,projected.w);
     vec2 edge=min(st,1.-st);
     float blend=weight*smoothstep(0.,.04,min(edge.x,edge.y));
     vec3 farColour=incident(parallax(ray,p),0.);
     vec3 nearColour=texture2D(closeMap,st).rgb;
     vec3 image=sqrt(mix(farColour,nearColour*nearColour,blend))*vec3(.84,.9,.95);
     gl_FragColor=vec4(snowyReflection(image,glassUV),1.);
    }`}),{...c,map:t,projection:l,weight:u}});return()=>{camera.updateMatrixWorld(!0),f.setFromProjectionMatrix(p.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));const c=renderer.getRenderTarget();for(const t of s){if(t.weight.value=0,e.copy(t.centre).applyQuaternion(d.quaternion),!f.intersectsSphere(h))continue;i.copy(t.axis).applyQuaternion(d.quaternion),r.subVectors(e,camera.position);const l=r.length(),u=-r.normalize().dot(i);if(u<=.12||l>=4.2)continue;r.reflect(i);const v=1/(1/l+2/t.radius);a.position.copy(e).addScaledVector(r,-v),a.lookAt(e),a.near=max(.02,v-.1),a.fov=2*Math.atan(.09/v+(t.radius===1/0?.12:0))*180/Math.PI,a.updateProjectionMatrix(),a.updateMatrixWorld(!0),t.projection.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),t.weight.value=(1-T.MathUtils.smoothstep(l,3,4.2))*T.MathUtils.smoothstep(u,.12,.27);try{t.housing.visible=!1;for(const g of s)g.glass.visible=!1;renderer.setRenderTarget(t.map),renderer.render(scene,a)}finally{t.housing.visible=!0;for(const g of s)g.glass.visible=!0;renderer.setRenderTarget(c)}}}}function createBodyShadow(){const d=new T.WebGLRenderTarget(512,512);d.depthTexture=new T.DepthTexture(512,512,T.UnsignedIntType);const o=new T.PerspectiveCamera,n=new T.Vector3(0,.71,.18);o.layers.set(5);const a=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:!1}),e={bodyDepth:{value:d.depthTexture},shadowIndex:{value:-1},lampClip:{value:new T.Matrix4}},i=new T.Vector3(999,999,999),r=new T.Quaternion;function f(p,h){if(e.shadowIndex.value=p,p<0)return;o.position.copy(lamps[p]);const s=[256,384,512][cfg.preset];if(!h&&s===d.width&&i.distanceToSquared(o.position)<1e-4&&abs(bodyRotation.dot(r))>.999999&&speed<.1)return;const c=n.distanceTo(o.position);d.setSize(s,s),o.near=max(.1,c-3),o.far=c+3,o.fov=2*Math.asin(min(.96,2.77/c))*180/Math.PI,o.lookAt(n),o.updateProjectionMatrix(),o.updateMatrixWorld(!0),e.lampClip.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);const t=renderer.getRenderTarget(),l=scene.overrideMaterial;try{scene.overrideMaterial=a,renderer.setRenderTarget(d),renderer.render(scene,o),i.copy(o.position),r.copy(bodyRotation)}finally{scene.overrideMaterial=l,renderer.setRenderTarget(t)}}return{uniforms:e,update:f}}const bodyShadowGLSL=`
 uniform sampler2D bodyDepth;
 uniform mat4 lampClip;
 uniform int shadowIndex;
 float visibility(vec3 p,vec3 n,vec3 l){
  vec4 q=lampClip*vec4(p+.005*n+.003*l,1.);
  vec3 hit=q.xyz/q.w*.5+.5;
  if(any(greaterThan(abs(hit-.5),vec3(.5))))return 1.;
  vec2 texel=1./vec2(textureSize(bodyDepth,0));
  float bias=.00042+.0017*(1.-max(dot(n,l),0.));
  float sum=0.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
   float z=texture2D(bodyDepth,hit.xy+vec2(float(i),float(j))*texel).r;
   sum+=smoothstep(-.00065,.00065,z-hit.z+bias);
  }
  return .1+.9*sum/9.;
 }
 // Near-field occlusion from the actual mount positions. Distances are
 // measured in the body frame so the shading follows chassis movement.
 float contactShade(vec3 p){
  float x=abs(p.x);
  float arch=length(vec2(min(abs(p.z+1.11),abs(p.z-1.515)),max(0.,p.y-.324)));
  float tub=(1.-smoothstep(.336,.414,arch))*(1.-smoothstep(.83,.88,x));
  vec2 grip=vec2(min(abs(p.z-.275),abs(p.z-1.177)),p.y-(p.z>.7?.886:.846))/vec2(.093,.044);
  float pocket=(1.-smoothstep(.12,1.3,length(grip)))*smoothstep(.72,.79,x);
  float foot=length(vec2(x-.666,(p.z-2.161)*.23));
  float mount=(1.-smoothstep(.028,.094,foot))*(1.-smoothstep(1.,1.088,p.y))*step(.96,p.y);
  float mirror=1.-smoothstep(.034,.151,length(vec3(x-.802,p.y-.945,p.z+.605)));
  return (1.-.56*tub)*(1.-.39*pocket)*(1.-.59*mount)*(1.-.38*mirror);
 }
 // Intersect the reflected ray with the wing chord and the outer
 // housings. These proxies supply features absent from the road probe.
 float bodyReflection(vec3 p,vec3 r){
  float mask=0.;
  if(p.y<1.23&&p.z>1.12&&r.y>.02){
   vec3 hit=p+r*((1.307-p.y)/r.y);
   mask=1.-smoothstep(.0,.018,max(abs(hit.x)-.687,abs(hit.z-2.307)-.101));
  }
  if(abs(p.x)>.6&&abs(p.x)<.872&&p.z>-.92&&p.z<.52){
   vec3 axes=vec3(.108,.058,.081);
   vec3 d=(p-vec3(sign(p.x)*.947,1.026,-.578))/axes;
   vec3 a=normalize(r/axes);
   float t=-dot(a,d);
   if(t>0.)mask=max(mask,1.-smoothstep(.84,1.12,length(d+t*a)));
  }
  return mask;
 }
`;
