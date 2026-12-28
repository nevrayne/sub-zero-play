const hdr=renderer.capabilities.isWebGL2&&renderer.extensions.has("EXT_color_buffer_float"),bufferType=hdr?T.HalfFloatType:T.UnsignedByteType;outside.texture.type=target.texture.type=bufferType;function filmBuffer(){return new T.WebGLRenderTarget(1,1,{depthBuffer:!1,type:bufferType})}const historyPair=[filmBuffer(),filmBuffer()],meters=[filmBuffer(),filmBuffer()],bright=filmBuffer(),soft=filmBuffer(),fsQuad=new T.PlaneGeometry(2,2);function pass(e,t){let o=new T.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(t).map(([i,s])=>[i,{value:s}])),vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+e});const r=new T.Mesh(fsQuad,o);return r.frustumCulled=!1,{u:o.uniforms,draw(i){renderer.setRenderTarget(i),renderer.render(r,ortho)}}}const stepPixel=new T.Vector2,jitter=new T.Vector2,optics=[{lens:0,neck:.57,exposure:.003,readout:0,aperture:0},{lens:.48,neck:.7,exposure:.006,readout:.003,aperture:.35},{lens:1,neck:.94,exposure:.009,readout:.009,aperture:.76}];function currentLens(){return optics[cfg.imageMode]}const signalMist=filmBuffer(),scatterSignals=pass(headlightsGLSL+`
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
 uniform sampler2D frame,previous,cabinZ;
 uniform float dt,resetMeter,spill,focusDrive;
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
 vec4 old=texture2D(previous,vec2(.5));
 vec2 a=1.-exp(-dt*vec2(aim<old.x?5.4:mix(1.42,.72,smoothstep(.04,.21,aim-old.x)),1.05));
 // Use the dark interval for exposure and white balance. The cockpit
 // remains responsive to approaching roadside lamps during a flash.
 a*=1.-smoothstep(.015,.14,flash);
 float balance=clamp(.5+tint/weights*1.6+.11*spill,0.,1.);
 // Meter focus in inverse metres, inside the existing 1x1 exposure pass.
 // Require a majority of nearby samples to avoid tracking a passing wiper.
 float hits=0.,power=0.;
 for(int i=-2;i<=2;i++)for(int j=-1;j<=1;j++){
  float z=texture2D(cabinZ,.5+vec2(float(i)*.034,float(j)*.047)).r;
  float inv=(3000.-2990.*z)/30.;
  float nearWeight=smoothstep(.81,1.18,inv);
  hits+=nearWeight;power+=nearWeight*min(1.,inv*.48);
 }
 float goal=focusDrive*smoothstep(6.,11.,hits)*power/max(hits,1.);
 float pull=mix(old.b,goal,max(resetMeter,1.-exp(-dt*(goal>old.b?5.:9.))));
 gl_FragColor=vec4(mix(old.rg,vec2(aim,balance),max(a,vec2(resetMeter))),pull,1.);
 }`,{frame:target.texture,previous:null,cabinZ:target.depthTexture,dt:0,resetMeter:1,spill:0,focusDrive:0});meter.u.flash={value:0};const mobileGlow=touchDisplay?pass(`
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
 vec4 g=vec4(0.);
 for(int i=0;i<4;i++){
 vec3 c=texture2D(frame,v+px*vec2(i<2?-1.:1.,i==0||i==2?-1.:1.)).rgb;
 // Retain local luminance in the unused glare alpha channel.
 g+=vec4(min(c*c,vec3(5.))*smoothstep(.59,1.22,max(c.r,max(c.b,c.g))),
         min(1.,dot(c,vec3(.2126,.7152,.0722))));
 }
 gl_FragColor=g*.25;
 }`,{frame:target.texture,px:stepPixel}),diffuse=pass(`
 uniform sampler2D src;uniform vec2 px;
 void main(){
 // Use a wider kernel for local metering than for the glowing core.
 // Sparse spikes such as flakes should never dim an entire patch of road.
 vec4 centre=texture2D(src,v);
 vec3 spread=centre.rgb*.126;
 float field=centre.a*.12;
 float total=.12;
 for(int i=0;i<14;i++){
  float a=float(i)*2.39996;
  float radius=i<10?1.5+float(i)*1.45:21.+(float(i)-10.)*5.2;
  vec4 tap=texture2D(src,v+px*vec2(cos(a),sin(a))*radius);
  spread+=tap.rgb*(i<6?.094:i<10?.054:.0235);
  float weight=.078/(1.+3.*abs(tap.a-centre.a));
  field+=tap.a*weight;
  total+=weight;
 }
 gl_FragColor=vec4(spread,field/total);
 }`,{src:bright.texture,px:stepPixel}),temporal=pass(`
 uniform sampler2D frame,prevFrame,roadDepth,cabDepth;
 uniform vec2 px,shift;uniform mat4 roadMotion,cabMotion,partMotion;
 uniform bool trackPart;
 uniform float valid,stable;
 float luma(vec3 x){return dot(x,vec3(.25,.55,.2));}
 void main(){
 float z=texture2D(cabDepth,v).x;
 bool cab=z<.99999;
 if(!cab)z=texture2D(roadDepth,v).x;
 vec4 point=vec4(v*2.-1.,z*2.-1.,1.);
 vec4 q=cab?cabMotion*point:roadMotion*point;
 vec4 sampleNow=texture2D(frame,v);
 // A moving assembly can supply its own clip transform. The opaque
 // walking pass stores the attachment weight in inverse alpha.
 if(trackPart&&cab&&sampleNow.a<1.)q=mix(partMotion*point,q,sampleNow.a);
 vec2 old=.5+.5*q.xy/max(.001,q.w);
 // Stuck snow moves with the cabin, not with the distant road behind it.
 float deposit=cab?0.:1.-smoothstep(.26,.94,sampleNow.a);
 old=mix(old,v+shift,deposit);
 vec2 velocity=old-v-shift;
 float depth=cab?10./(3000.-z*2990.):.1/(420.-z*419.9);
 float code=cab?.48*sqrt(depth):.52+.48*sqrt(depth);
 vec4 h=texture2D(prevFrame,old-shift);
 float weight=valid*step(.001,q.w)*(1.-smoothstep(.006,.026,abs(code-h.a)));
 if(any(greaterThan(abs(old-.5),vec2(.5))))weight=0.;
 vec3 c=sampleNow.rgb;
 vec3 n=texture2D(frame,v+vec2(0.,px.y)).rgb,s=texture2D(frame,v-vec2(0.,px.y)).rgb;
 vec3 e=texture2D(frame,v+vec2(px.x,0.)).rgb,w=texture2D(frame,v-vec2(px.x,0.)).rgb;
 vec3 lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w)));
 vec3 avg=(n+s+e+w)*.25;
 float edge=smoothstep(.026,.245,luma(hi-lo));
 vec3 past=clamp(h.rgb,lo-.004,hi+.004);
 float delta=abs(luma(c-past));
 weight*=mix(.84,.52,smoothstep(.6,8.,length(velocity/px)));
 // Retain the history of subpixel twigs and mouldings. Rapid brightness
 // changes or disocclusions still reject it, preserving moving needles.
 weight*=1.-.78*smoothstep(.055+.044*edge,.34,delta);
 weight*=1.-.75*deposit;
 if(cab)weight*=stable;
 // When history is rejected, filter along the local edge, including moving blades.
 if(edge>.06&&weight<.72){
 vec2 grad=vec2(luma(e-w),luma(n-s));
 vec2 axis=vec2(-grad.y,grad.x)/max(.001,length(grad));
 vec2 span=axis*px*(.85+.52*edge);
 vec3 along=.5*(texture2D(frame,v+span).rgb+texture2D(frame,v-span).rgb);
 c=mix(c,clamp(along,lo,hi),edge*(.55-.56*weight));
 }
 c=mix(c,avg,edge*(.20-.16*weight));
 c=mix(c,past,weight);
 gl_FragColor=vec4(c,code);
 }`,{frame:target.texture,prevFrame:null,roadDepth:outside.depthTexture,cabDepth:target.depthTexture,px:stepPixel,shift:new T.Vector2,roadMotion:new T.Matrix4,cabMotion:new T.Matrix4,valid:0,stable:1});temporal.u.trackPart={value:!1},temporal.u.partMotion={value:new T.Matrix4};const finishFrame=pass(mobileGLSL+`
#define toneMappingExposure 1.0
`+T.ShaderChunk.tonemapping_pars_fragment.slice(T.ShaderChunk.tonemapping_pars_fragment.indexOf("const mat3 LINEAR_REC2020_TO_LINEAR_SRGB"))+`
 uniform sampler2D image,glowMap,meterMap,depth,smudge;
 uniform sampler2D signalFog;
 uniform float fogActive,walking,driving;
 uniform vec2 px;uniform vec4 impactGrade;uniform float tick,contact,cas,lensPower,edgeAA;uniform vec2 scanSkew;
 float zRead(vec2 uv){return 30000./(3000.-texture2D(depth,uv).r*2990.);}
 float noiseAt(vec2 xy){
 vec3 h=fract(vec3(xy,tick)*vec3(.1031,.11369,.13787));
 h+=dot(h,h.yzx+19.19);
 return fract((h.x+h.y)*h.z);
 }
 void main(){
 vec2 d=(v-.5)*(1.-impactGrade.w);
 float r=dot(d,d);
 float L=lensPower;
 vec2 p=.5+d*(1.-L*(.011+.138*r))+scanSkew*d.y;
 vec2 fringe=d*r*min(.012,px.x*18.)*L*L;
 vec3 c=texture2D(image,p).rgb;
#ifndef SZ_MOBILE
 vec3 a=texture2D(image,p-fringe).rgb,b=texture2D(image,p+fringe).rgb;
#endif
 vec3 n=texture2D(image,p+vec2(px.x,0.)).rgb;
 vec3 s=texture2D(image,p-vec2(px.x,0.)).rgb;
 vec3 e=texture2D(image,p+vec2(0.,px.y)).rgb;
 vec3 w=texture2D(image,p-vec2(0.,px.y)).rgb;
 vec3 avg=.25*(n+s+e+w);
 float z=zRead(p);
 vec3 reading=texture2D(meterMap,vec2(.5)).rgb;
 float focus=(1.-smoothstep(280.,520.,z))*(1.-reading.b);
 // Only a deliberate downward glance pulls focus. Retain the instruments
 // in the near field and limit the circle of confusion in the distance.
 float defocus=reading.b*smoothstep(960.,2600.,z);
 if(defocus>.035){
  vec2 radius=px*min(4.,.0024/px.y)*defocus;
  vec2 alt=radius*vec2(-1.,1.);
  vec3 bokeh=texture2D(image,p-radius).rgb+texture2D(image,p+radius).rgb
    +texture2D(image,p-alt).rgb+texture2D(image,p+alt).rgb;
  c=mix(c,bokeh*.25,.82*defocus);
  avg=mix(avg,c,defocus);
 }
 vec3 sharp=c+(c-avg)*(.34/(1.+8.*length(c-avg)));
 // Delay the diagonal resolve until after sharpening, so small moving
 // silhouettes do not acquire a second contour on cinematic quality.
 const vec3 luma=vec3(.2126,.7152,.0722);
 vec2 slope=abs(vec2(dot(n-s,luma),dot(e-w,luma)));
 float corner=smoothstep(.029,.178,min(slope.x,slope.y));
 if(cas>.5){
 vec3 low=min(c,min(min(n,s),min(e,w))),high=max(c,max(max(n,s),max(e,w)));
 vec3 strength=sqrt(clamp(min(low,1.-high)/max(high,vec3(.001)),0.,1.));
 float k=-.158*min(strength.r,min(strength.g,strength.b));
 sharp=(c+4.*k*avg)/(1.+4.*k);
 }
 sharp=mix(sharp,avg,mix(.225,.52,edgeAA)*corner);
 c=mix(sharp,avg,clamp(focus*(.24+.52*L)+r*r*4.2*L,0.,.78));
#ifdef SZ_MOBILE
 // Approximate subpixel lens separation with the four existing edge samples.
 vec2 shift=clamp(fringe/px,vec2(-1.),vec2(1.));
 vec3 slopeRGB=(n-s)*shift.x+(e-w)*shift.y;
 c.rb+=vec2(-.18,.18)*slopeRGB.rb;
#else
 c=mix(c,vec3(a.r,c.g,b.b),.52);
#endif
 if(impactGrade.x>0.){
  vec2 stepUV=px*(1.+6.*r);
  vec3 blur=texture2D(image,p+stepUV).rgb+texture2D(image,p-stepUV).rgb
   +texture2D(image,p+vec2(stepUV.x,-stepUV.y)).rgb+texture2D(image,p+vec2(-stepUV.x,stepUV.y)).rgb;
  c=mix(c,.25*blur,(.76-.58*impactGrade.y)*impactGrade.x*smoothstep(.04,.31,r));
 }
 if(walking>.5&&contact>.5){
  // The walker camera uses metres and a 65 mm near plane. Reject remote
  // silhouettes and depth discontinuities at the edges of the screen.
  float viewZ=9.62/(148.-texture2D(depth,p).r*147.935);
  if(viewZ<24.){
   float occlusion=0.;
   float radius=clamp(.068/viewZ,px.y*2.,.032);
   for(int i=0;i<10;i++){
    if(float(i)>=contact)break;
    float a=2.39996*float(i),scale=(float(i)+1.)/contact;
    vec2 offset=vec2(cos(a)*px.x/px.y,sin(a))*scale*radius;
    float other=9.62/(148.-texture2D(depth,p+offset).r*147.935);
    float dz=viewZ-other;
    occlusion+=smoothstep(.007,.036,dz-.023*scale)*(1.-smoothstep(.085,.42,dz));
   }
   c*=1.-.56*(occlusion/contact)*(1.-smoothstep(12.,24.,viewZ));
  }
 }else if(z<2000.&&contact>.5){
 float occ=0.,nearOcclusion=0.;
 for(int i=0;i<12;i++){if(float(i)>=contact)break;
 float ang=2.39996*float(i);
 float dz=z-zRead(p+vec2(cos(ang)*.56,sin(ang))*(3.+float(i)*25./contact)/z);
 nearOcclusion+=smoothstep(1.,6.,dz)*(1.-smoothstep(12.,42.,dz));
 occ+=smoothstep(3.,16.,dz)*(1.-smoothstep(28.,175.,dz));
 }
 c*=1.-min(.45,(occ*.55+nearOcclusion*.23)/contact);
 }
 vec4 glare=texture2D(glowMap,p);
 vec3 halo=glare.rgb*(1.-walking*.26);
 float dirt=texture2D(smudge,p*vec2(.33,.19)).r;
 // Soft local compression and opposing ghosts from the glare pyramid.
 float surround=glare.a;
 if(L>.01){
  vec3 ghost=texture2D(glowMap,.5-.76*d).rgb;
  vec3 inner=texture2D(glowMap,.5-.37*d).rgb;
  halo+=L*L*(ghost*vec3(.095,.16,.13)+inner*vec3(.085,.055,.04));
 }
 float exposure=mix(1.22,reading.r*2.28,.72+.28*L);
 // Use both the glare pyramid and the local scene luminance. Suppress
 // exposure halos at depth boundaries and retain white snow in the beam.
 float sceneY=dot(c,luma);
 float agreement=1.-smoothstep(.06,.32,abs(surround-sceneY));
 float adaptation=mix(.28,surround,agreement);
 exposure*=1.115-.248*smoothstep(.045,.76,adaptation);
 float hot=smoothstep(.74,1.58,sceneY);
 exposure*=1.-.105*hot;
 // Anchor exposure to the snow in the beam. A soft toe in linear
 // light keeps dim surroundings from washing up towards middle grey.
 // Vary the response with the lens without masking screen regions.
 if(driving>.5){
  float toe=1.-smoothstep(.085,.49,sceneY);
  exposure*=1.-(.44+.21*L)*toe;
 }
 float wb=(reading.g-.5)*(.21+.21*L);
 vec3 rgb=max(c,0.);
 rgb=rgb*rgb+halo*vec3(.18,.13,.106)*(.91+L*(dirt-.5)*.47);
 if(fogActive>.5){
  vec3 fog=texture2D(signalFog,p).rgb;
  rgb+=fog*fog;
 }
 // Keep the coloured halo near the lens without lifting dark scenery.
 float warmGlow=max(0.,halo.r-1.6*halo.b);
 float scatter=smoothstep(.018,.39,max(halo.r,halo.b));
 rgb+=halo*(.114*smoothstep(.035,.55,warmGlow)+.036*scatter);
 rgb+=L*vec3(.013,.017,.024)*scatter*(1.-smoothstep(.28,.8,sceneY));
 rgb*=vec3(1.-wb,1.,1.+wb)*exposure*(1.-r*(.09+1.14*L));
 rgb+=halo*L*(.08+.19*dirt);
 vec3 mapped=AgXToneMapping(rgb);
 // Preserve the hue of bright red and amber lenses as AgX rolls off.
 float signalHue=smoothstep(.43,.88,(rgb.r-rgb.b)/max(rgb.r,.01))*smoothstep(.16,1.3,rgb.r);
 mapped=mix(mapped,mapped.r*rgb/max(.01,rgb.r),.36*signalHue);
 vec3 outRGB=pow(max(mapped,vec3(0.)),vec3(.45455));
 // AgX clips below its lowest stop. Keep weak, real reflections there
 // with a linear sensor response. A black input still maps to black.
 if(driving>.5){
  float toe=1.-smoothstep(.018,.098,sceneY);
  outRGB=mix(outRGB,max(outRGB,.76*max(c,0.)),toe);
 }
 float y=dot(outRGB,vec3(.2126,.7152,.0722));
 float dark=1.-smoothstep(.035,.38,y);
 outRGB=mix(vec3(y),outRGB,1.08-L*(.11+.22*dark)-driving*.24*dark);
 outRGB*=mix(vec3(.91,.97,1.06),vec3(1.035,1.,.98),smoothstep(.08,.72,y));
 if(walking>.5){
  // Cold skylight with neutral mids. Keep the warm filament colour in
  // the shoulders and avoid crushing the grain of shaded timber.
  vec3 toe=vec3(.014,.019,.023)*(1.-smoothstep(.0,.24,y));
  outRGB=mix(vec3(y),outRGB,.89)*vec3(1.026,1.008,.972);
  outRGB=outRGB*(.94+.086*smoothstep(.21,.56,y))+toe;
 }
 float grain=noiseAt(gl_FragCoord.xy)+noiseAt(gl_FragCoord.yx+19.2)-1.;
 grain=.78*grain+.22*(dirt-.5);
 float iso=smoothstep(.325,.643,reading.r);
 float shot=sqrt(max(.0,y*(1.-y)))*(.32+.68*iso);
 float floorNoise=(1.-smoothstep(.018,.325,adaptation))*(.36+.64*iso);
 vec2 chroma=vec2(noiseAt(gl_FragCoord.xy+76.3),noiseAt(gl_FragCoord.yx+53.1))-.5;
 // Fade sensor grain to black below the exposure of the instrument faces.
 float signal=smoothstep(.002,.065,y);
 outRGB+=signal*L*(.003+.013*shot+dark*(.009+.028*floorNoise))*grain;
 outRGB+=signal*vec3(chroma.x,-.3*(chroma.x+chroma.y),chroma.y)*L*L*dark*(.004+.019*floorNoise);
 vec3 tint=mix(vec3(.99,1.,1.02),vec3(.69,.9,1.12),impactGrade.y);
 vec3 cold=mix(y*tint,outRGB,.065)*(1.-.6*smoothstep(.04,.44,r));
 outRGB=mix(outRGB,cold,impactGrade.x);
 gl_FragColor=vec4(mix(outRGB,vec3(1.),impactGrade.z),1.);
 }`,{image:null,glowMap:soft.texture,meterMap:null,depth:target.depthTexture,smudge:noise,px:stepPixel,lensPower:.48,scanSkew:new T.Vector2,tick:0,contact:1,cas:0,impactGrade:new T.Vector4(0,0,0,0)});finishFrame.u.edgeAA={value:0},finishFrame.u.walking={value:0},finishFrame.u.driving={value:0},finishFrame.u.signalFog={value:signalMist.texture},finishFrame.u.fogActive={value:0};let frameId=0,historyValid=!1,lastSteer=0;const lastRoad=new T.Matrix4,lastCab=new T.Matrix4,carBasis=new T.Matrix4,vp=new T.Matrix4;function filmResize(){const e=target.width,t=target.height;stepPixel.set(1/e,1/t);const o=!touchDisplay&&cfg.preset>0;for(const i of historyPair)i.setSize(o?e:1,o?t:1);const r=touchDisplay?mobileProfile().glow:[6,4,3][cfg.preset];soft.setSize(Math.ceil(e/r),Math.ceil(t/r)),touchDisplay?mobileGlow.u.radius.value=r*1.12:bright.setSize(soft.width,soft.height),historyValid=!1}const halton=[0,-.167,-.25,.167,.25,-.389,-.375,-.056,.125,.278,-.125,-.278,.375,.056,-.4375,.389];function beginFilm(){if(touchDisplay||!cfg.preset){jitter.set(0,0);return}let e=frameId%8*2;temporal.u.shift.value.copy(jitter),jitter.set(halton[e]*stepPixel.x,halton[e+1]*stepPixel.y),temporal.u.shift.value.sub(jitter).negate()}function offsetProjection(e){const t=e.projectionMatrix;t.elements[8]+=2*jitter.x,t.elements[9]+=2*jitter.y,e.projectionMatrixInverse.copy(t).invert()}let lastPan=0,lastPitch=0;function finishFilm(e,t=eye,o=null){const r=t===camera&&(touchDisplay?cfg.preset===2:cfg.preset>0);if(finishFrame.u.fogActive.value=+r,r){const l=scatterSignals.u;signalMist.setSize(soft.width,soft.height),l.samples.value=touchDisplay?4:cfg.preset===2?10:6,l.rayMatrix.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse),l.observer.value.copy(camera.position),scatterSignals.draw(signalMist)}const i=currentLens(),s=t===eye;let a=temporal.u,n=frameId%2;if(!touchDisplay&&cfg.preset){carBasis.makeRotationY(yaw);const l=vehicleOrigin();carBasis.elements[12]=-l.x*cos(yaw)+l.z*sin(yaw),carBasis.elements[13]=-chassisHeave,carBasis.elements[14]=l.x*sin(yaw)+l.z*cos(yaw),vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(carBasis),a.roadMotion.value.copy(lastRoad),lastRoad.copy(vp),a.roadMotion.value.multiply(vp.invert()),vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.cabMotion.value.copy(lastCab),lastCab.copy(vp),a.cabMotion.value.multiply(vp.invert()),a.trackPart.value=!!o,o&&a.partMotion.value.copy(o),a.valid.value=historyValid?1:0,a.stable.value=(wipePhase?.68:1)*max(.28,1-abs(steer-lastSteer)*12),lastSteer=steer,a.roadDepth.value=s?outside.depthTexture:target.depthTexture,a.prevFrame.value=historyPair[1-n].texture,temporal.draw(historyPair[n])}const p=t!==camera&&!s;finishFrame.u.walking.value=+p,finishFrame.u.driving.value=+s,meter.u.dt.value=p?e*.68:e,meter.u.previous.value=meters[1-n].texture,meter.u.flash.value=t===camera?signalUniforms.signalState.value.y:0,meter.u.focusDrive.value=s&&!reducedMotion.matches&&i.lens?(1-windshield)*smoothSnow((-tilt-.08)/.17):0,meter.u.resetMeter.value=historyValid?0:1,meter.u.spill.value=p?0:lampSpill,meter.draw(meters[n]),touchDisplay?mobileGlow.draw(soft):(extract.draw(bright),diffuse.draw(soft));let c=finishFrame.u;c.image.value=touchDisplay||!cfg.preset?target.texture:historyPair[n].texture,c.meterMap.value=meters[n].texture,c.edgeAA.value=+(touchDisplay||!cfg.preset),c.lensPower.value=i.lens;const m=historyValid&&s&&!reducedMotion.matches?i.readout/max(.001,e):0;c.scanSkew.value.set(clamp((look-lastPan-yawRate*e)*m,-.012,.012),clamp((tilt-lastPitch)*m,-.008,.008)),lastPan=look,lastPitch=tilt,c.tick.value=reducedMotion.matches?0:frameId%1024,c.contact.value=touchDisplay?0:p?[0,5,8][cfg.preset]:s?[0,7,12][cfg.preset]:0,c.cas.value=!touchDisplay&&cfg.preset===2?1:0,finishFrame.draw(null),frameId++,historyValid=!0}
