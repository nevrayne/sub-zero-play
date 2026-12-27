const hdr=renderer.capabilities.isWebGL2&&renderer.extensions.has("EXT_color_buffer_float"),bufferType=hdr?T.HalfFloatType:T.UnsignedByteType;outside.texture.type=target.texture.type=bufferType;function filmBuffer(){return new T.WebGLRenderTarget(1,1,{depthBuffer:!1,type:bufferType})}const meters=[filmBuffer(),filmBuffer()],bright=filmBuffer(),soft=filmBuffer(),fsQuad=new T.PlaneGeometry(2,2);function pass(t,e){let r=new T.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(e).map(([a,i])=>[a,{value:i}])),vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+t});const o=new T.Mesh(fsQuad,r);return o.frustumCulled=!1,{u:r.uniforms,draw(a){renderer.setRenderTarget(a),renderer.render(o,ortho)}}}const stepPixel=new T.Vector2,jitter=new T.Vector2,profiles=[{lens:0,neck:.74,exposure:.003,readout:0},{lens:.48,neck:1,exposure:.006,readout:.003},{lens:1,neck:1.26,exposure:.009,readout:.009}],signalMist=filmBuffer(),scatterSignals=pass(headlightsGLSL+`
 uniform sampler2D sceneZ;
 uniform mat4 rayMatrix;
 uniform vec3 observer;
 uniform float samples;
 void main(){
  float z=texture2D(sceneZ,v).r;
  vec4 hit=rayMatrix*vec4(v*2.-1.,z*2.-1.,1.);
  vec3 ray=hit.xyz/hit.w-observer;
  float reach=length(ray);
  ray/=max(.001,reach);
  float centre=-dot(ray,observer);
  float start=max(0.,centre-7.);
  float stride=max(0.,min(reach,centre+7.)-start)/samples;
  vec3 energy=vec3(0.);
  if(stride>0.)for(int i=0;i<10;i++){
   if(float(i)>=samples)break;
   vec3 p=observer+ray*(start+(float(i)+.5)*stride);
   if(p.y>3.1||p.y< -1.2)continue;
   vec3 flux=signals(p,vec3(0.),vec3(0.),0.,1.);
   vec3 front=headlampLight(p)*crestShadow(p);
   float density=(.0011+.005*snowDensity)*(1.-smoothstep(.85,3.1,p.y));
   energy+=min(flux+front*front,vec3(2.))*density*stride;
  }
  gl_FragColor=vec4(sqrt(energy),1.);
 }`,{sceneZ:target.depthTexture,rayMatrix:new T.Matrix4,observer:new T.Vector3,samples:6});Object.assign(scatterSignals.u,beamUniforms);const meter=pass(`
 uniform float flash;
 uniform sampler2D frame,previous;
 uniform float dt,resetMeter,spill;
 void main(){
 float sum=0.,weights=0.,tint=0.,bright=0.;
 for(int i=0;i<16;i++)for(int j=0;j<10;j++){
 vec2 uv=(vec2(float(i),float(j))+.5)/vec2(16.,10.);
 vec3 rgb=texture2D(frame,uv).rgb;
 // A red or amber flash changes very little of the blue channel.
 // Meter the underlying neutral component in strongly coloured samples.
 float warm=smoothstep(.35,.76,(rgb.r-rgb.b)/max(.09,rgb.r));
 rgb=mix(rgb,vec3(rgb.b),warm*mix(.24,.96,flash));
 vec2 delta=(uv-vec2(.5,.57))*vec2(3.2,5.);
 float w=.22+exp(-dot(delta,delta));
 float y=dot(rgb*rgb,vec3(.2126,.7152,.0722));
 // Compress isolated HDR peaks but retain broad pools of lamp light.
 sum+=w*y/(1.+.85*y);
 bright+=w*smoothstep(.22,.85,y);
 tint+=w*clamp(rgb.r-rgb.b,-.4,.4);weights+=w;
 }
 // Limit dark adaptation so an unlit stretch stays dark between lamps.
 float aim=clamp(.116/sqrt(.017+(sum+.13*bright)/weights+spill*.018),.34,.63);
 vec2 old=texture2D(previous,vec2(.5)).rg;
 vec2 a=1.-exp(-dt*vec2(aim<old.x?5.4:mix(1.42,.72,smoothstep(.04,.21,aim-old.x)),1.05));
 // Use the dark interval for exposure and white balance. The cockpit
 // remains responsive to approaching roadside lamps during a flash.
 a*=1.-smoothstep(.015,.14,flash);
 float balance=clamp(.5+tint/weights*1.6+.11*spill,0.,1.);
 gl_FragColor=vec4(mix(old,vec2(aim,balance),max(a,vec2(resetMeter))),0.,1.);
 }`,{frame:target.texture,previous:null,dt:0,resetMeter:1,spill:0});meter.u.flash={value:0};const mobileGlow=touchDisplay?pass(`
 uniform sampler2D frame;
 uniform vec2 px;
 uniform float radius;
 vec4 lightAt(vec2 offset){
  vec3 c=texture2D(frame,v+px*offset).rgb;
  float knee=smoothstep(.59,1.22,max(c.r,max(c.b,c.g)));
  return vec4(min(c*c,vec3(5.))*knee,min(1.,dot(c,vec3(.2126,.7152,.0722))));
 }
 void main(){
  vec4 sum=lightAt(vec2(0.))*.16;
  vec2 a=vec2(1.35,1.35),b=vec2(1.35,-1.35);
  sum+=(lightAt(a)+lightAt(-a)+lightAt(b)+lightAt(-b))*.11;
  a=vec2(.92,.39)*radius;b=vec2(-a.y,a.x);
  sum+=(lightAt(a)+lightAt(-a)+lightAt(b)+lightAt(-b))*.10;
  gl_FragColor=sum;
 }`,{frame:target.texture,px:stepPixel,radius:5}):null,extract=pass(`
 uniform sampler2D frame;uniform vec2 px;
 void main(){
 vec3 g=vec3(0.);
 for(int i=0;i<4;i++){
 vec3 c=texture2D(frame,v+px*vec2(i<2?-1.:1.,i==0||i==2?-1.:1.)).rgb;
 g+=min(c*c,vec3(5.))*smoothstep(.59,1.22,max(c.r,max(c.b,c.g)));
 }
 gl_FragColor=vec4(g*.25,1.);
 }`,{frame:target.texture,px:stepPixel}),diffuse=pass(`
 uniform sampler2D src;uniform vec2 px;
 void main(){
 vec3 c=texture2D(src,v).rgb*.16;
 for(int i=0;i<14;i++){
 float a=float(i)*2.39996;
 c+=texture2D(src,v+px*vec2(cos(a),sin(a))*(1.5+float(i)*1.48)).rgb*.06;
 }
 gl_FragColor=vec4(c,1.);
 }`,{src:bright.texture,px:stepPixel}),finishFrame=pass(`
 uniform sampler2D image,glowMap,meterMap,depth,signalFog;
 uniform float fogActive,lensPower;
 uniform vec4 impactGrade;
 void main(){
  vec2 d=(v-.5)*(1.-impactGrade.w),p=d+.5;
  float r=dot(d,d);
  vec3 c=max(vec3(0.),texture2D(image,p).rgb);
  vec3 halo=texture2D(glowMap,p).rgb;
  float meter=texture2D(meterMap,vec2(.5)).r;
  float glass=step(.99999,texture2D(depth,p).x);
  float warm=smoothstep(.03,.31,c.r-c.b);
  vec3 light=c*c+halo*mix(.068,.162,warm);
  if(fogActive>.5){vec3 fog=texture2D(signalFog,p).rgb;light+=fog*fog;}
  c=sqrt(light)*mix(1.02,1.22,meter)*mix(1.0,1.15,warm);
  float y=dot(c,vec3(.22,.69,.09));
  vec3 blue=vec3(.035,.058,.099)*(.53+.47*glass);
  c=mix(vec3(y),c,1.10)+blue*(1.-smoothstep(.0,.44,y));
  c*=mix(vec3(.91,.995,1.085),vec3(1.06,1.,.98),warm);
  c*=1.-r*(.18+.34*lensPower);
  // A soft shoulder preserves the amber dials even under the station roof.
  vec3 peak=max(vec3(0.),c-.67);
  c=min(c,vec3(.67))+peak/(1.+peak*2.85);
  // Stable two-by-two threshold on the original 640-wide grid.
  vec2 cell=mod(floor(gl_FragCoord.xy),2.);
  float grain=(abs(cell.x-cell.y)*2.+cell.y-1.5)*.11;
  c=mix(c,floor(c*47.+.5+grain)/47.,.73);
  vec3 cold=mix(vec3(.68,.86,1.06)*dot(c,vec3(.22,.69,.09)),c,.08)*(1.-.6*smoothstep(.04,.44,r));
  c=mix(c,cold,impactGrade.x);
  gl_FragColor=vec4(mix(c,vec3(1.),impactGrade.z),1.);
 }`,{image:target.texture,glowMap:soft.texture,meterMap:null,depth:target.depthTexture,lensPower:0,impactGrade:new T.Vector4});finishFrame.u.signalFog={value:signalMist.texture},finishFrame.u.fogActive={value:0};let frameId=0,historyValid=!1;function filmResize(){const t=target.width,e=target.height;stepPixel.set(1/t,1/e);const r=touchDisplay?4:3;soft.setSize(Math.ceil(t/r),Math.ceil(e/r)),touchDisplay?mobileGlow.u.radius.value=r*1.12:bright.setSize(soft.width,soft.height),historyValid=!1}function beginFilm(){jitter.set(0,0)}function offsetProjection(t){const e=t.projectionMatrix;e.elements[8]+=2*jitter.x,e.elements[9]+=2*jitter.y,t.projectionMatrixInverse.copy(e).invert()}function finishFilm(t,e=eye){const r=e===camera&&(touchDisplay?cfg.preset===2:cfg.preset>0);if(finishFrame.u.fogActive.value=+r,r){const s=scatterSignals.u;signalMist.setSize(soft.width,soft.height),s.samples.value=touchDisplay?4:cfg.preset===2?10:6,s.rayMatrix.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse),s.observer.value.copy(camera.position),scatterSignals.draw(signalMist)}const o=profiles[cfg.imageMode],a=frameId%2;meter.u.dt.value=t,meter.u.previous.value=meters[1-a].texture,meter.u.flash.value=e===camera?signalUniforms.signalState.value.y:0,meter.u.resetMeter.value=historyValid?0:1,meter.u.spill.value=lampSpill,meter.draw(meters[a]),touchDisplay?mobileGlow.draw(soft):(extract.draw(bright),diffuse.draw(soft));const i=finishFrame.u;i.image.value=target.texture,i.meterMap.value=meters[a].texture,i.lensPower.value=o.lens,finishFrame.draw(null),frameId++,historyValid=!0}
