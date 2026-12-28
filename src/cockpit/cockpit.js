const ctx=$("cab").getContext("2d");let c,sw,sh,Y,scale;const chromePaint=(t,a)=>gradient(c,t,a,"#4c5769","#f4f6fb","#808b95","#2a303d","#c7d1dc");function rect(t,a,o,i,e,s=0){c.beginPath(),c.roundRect(t,a,o,i,s),c.fillStyle=e,c.fill()}function line(t,a,o=1){c.strokeStyle=a,c.lineWidth=o,c.stroke(new Path2D(t))}function fill(t,a){c.fillStyle=a,c.fill(new Path2D(t))}function label(t,a,o,i,e="#f5fbff",s=""){c.fillStyle=e,c.font=s+" "+i+"px sans-serif",c.textAlign="center",c.fillText(t,a,o)}function ring(t,a,o,i,e,s=0,r=tau){c.beginPath(),c.arc(t,a,o,s,r),c.lineWidth=e,c.strokeStyle=i,c.stroke()}function light(t,a){c.shadowColor=t,c.shadowBlur=a*scale}const glassFlowGLSL=`
 float divertFlake(inout vec3 p,vec3 flow,float inertia,out vec2 drift){
  float x=p.x-.258;
  float t=clamp((p.z+3.1)/2.65,0.,1.);
  float strength=smoothstep(2.,27.,flow.z)*(1.-.77*inertia);
  strength*=1.-smoothstep(.6,1.36,abs(x));
  strength*=smoothstep(.63,1.13,p.y)*(1.-smoothstep(1.7,2.4,p.y));
  vec2 lift=vec2(.31*x+.012*flow.x,.46-.14*abs(x))*strength;
  float tail=clamp((1.6-p.z)/1.45,0.,1.);
  float rise=t*t*(3.-2.*t),wake=tail*tail*(3.-2.*tail);
  p.xy+=lift*rise*wake;
  drift=lift*flow.z*6.*(t*(1.-t)*wake/2.65-tail*(1.-tail)*rise/1.45);
  // Hand off to glass deposits at the pane. World particles must not
  // cross the eye or be visible inside the car when looking sideways.
  float front=.95*(p.y-1.39)-1.0665-p.z;
  float rear=p.z-1.56+1.85*(p.y-1.12);
  float outside=max(max(front,rear),max(abs(p.x-.258)-.782,p.y-1.78));
  return smoothstep(0.,.16,outside);
 }`,snowfall=(()=>{const t=[18800,28800,42e3],a=rng(84317),o=new T.BufferGeometry,i=new Float32Array(t[2]*3);for(let l=0;l<i.length;l++)i[l]=a();o.setAttribute("position",new T.BufferAttribute(i,3));const e={...beamUniforms,lights:{value:lamps},lampPower:uniforms.lampPower,travelSnow:{value:new T.Vector3},clockSnow:{value:0},carYaw:{value:0},pixels:{value:1},airFlow:{value:new T.Vector3},shutterTime:{value:.006}};e.aperture={value:0},e.snowPhase={value:new T.Vector4},e.inertiaSnow={value:new T.Vector4},e.flakeCount={value:0},e.stationOrigin=uniforms.stationOrigin,e.stationAxes=uniforms.stationAxes,e.roofHalf={value:new T.Vector2},e.clusters={value:snowClusters};const s=new T.ShaderMaterial({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:headlightsGLSL+glassFlowGLSL+fallingCrystalGLSL+`
 uniform vec3 lights[9],travelSnow;
 uniform float lampPower[9];
 uniform vec3 airFlow;
 uniform vec4 inertiaSnow,stationOrigin;
 uniform vec2 stationAxes,roofHalf;
 uniform float flakeCount;
 varying float tileSnow,clusterSize;
 uniform float clockSnow,carYaw,pixels,shutterTime,aperture;
 varying vec3 tint;varying vec4 shape;varying float phaseSnow,bokeh;
 void main(){
 float f=fract(dot(position,vec3(73.21,17.3,36.57))),t=clockSnow;
 float big=f*f,grain=fract(dot(position,vec3(19.31,87.6,13.07)));
 vec4 habit=crystal(f,grain,position,t);
 float fall=habit.x,inertia=habit.y;
 float frequency=1.3+2.6*grain,amplitude=.038+.098*big;
 float a=position.y*53.+t*frequency;
 float roll=position.z*19.+t*(.78+f*.42);
 tileSnow=floor(16.*grain);
 vec3 span=vec3(42.,7.,42.);
 vec3 p=position*span-travelSnow;
 p.xz+=inertiaSnow.xy*inertia+amplitude*vec2(sin(a),cos(a*.82));
 p.y+=-habit.w+.041*cos(a)+.11*sin(roll);
 p=mod(p+.5*span,span)-.5*span;
 p.y+=1.55;
 // Coherent eddies move groups of light crystals together.
 float eddy=sin(.61*(p.z+travelSnow.z)+.73*t+.79*p.y);
 float curl=(1.-inertia)*(.045+.21*snowDensity);
 p.xy+=curl*vec2(eddy,sin(.73*(p.x+travelSnow.x)-t+eddy));
 float c=cos(carYaw),s=sin(carYaw);
 p.xz=mat2(c,-s,s,c)*p.xz;
 vec2 drift;
 float exterior=divertFlake(p,airFlow,inertia,drift);
 vec4 q=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*q;
 float depth=max(.2,-q.z),dist=length(p);
 float fade=exterior*smoothstep(.86,1.52,dist)*(1.-smoothstep(15.,20.8,dist));
 // Only fade the changing end of the stable random sequence. Hide the
 // vertical wrap before an old flake re-enters at the top of the volume.
 fade*=smoothstep(0.,.14,1.-float(gl_VertexID)/flakeCount)*(1.-smoothstep(2.85,3.5,abs(p.y-1.55)));
 if(stationOrigin.w>0.&&p.y<stationOrigin.y+4.8){
  vec2 h=stationAxes;
  vec2 local=mat2(h.x,h.y,-h.y,h.x)*(p.xz-stationOrigin.xz);
  vec2 edge=abs(local-vec2(13.,0.))-roofHalf;
  fade*=smoothstep(-2.5,.5,max(edge.x,edge.y));
 }
 if(fade<.005||q.z>0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
 vec3 beam=snowReturn(p)*crestShadow(p)*(1.+.42*(1.-smoothstep(2.,11.,dist)));
 // Indirect light bounced off the snow reaches flakes above the
 // projector cutoff, where the direct low beam is almost black.
 float height=p.y+p.z*beamTilt.x-p.x*beamTilt.y;
 float bounce=smoothstep(1.7,4.,-p.z)*(1.-smoothstep(.6,3.5,height))*
  (1.-smoothstep(.18,.84,abs(p.x)/max(1.,-p.z)))*(1.-smoothstep(9.,19.,dist));
 float clear=sqrt(.5*dot(exp(-lensDepth),vec2(1.)));
 vec3 reflected=clear*(hid.x*dippedWhite+.31*mainBeam*mainWhite+.24*fogBeam*fogWhite);
 vec3 light=vec3(.28,.36,.46)+beam*1.12+reflected*bounce*(.16+.21*snowDensity);
 light=sqrt(light*light+.85*signals(p,vec3(0.),vec3(0.),0.,1.));
 for(int i=0;i<9;i++){
 if(lampPower[i]<=0.)break;
 vec3 delta=lights[i]-p;
 light=sqrt(light*light+streetTint(streetAxes[i])*.57*streetFlux(delta,lampPower[i],streetAxes[i]));
 }
 // A point represents a small cluster. Preserve distant subpixel grains
 // without turning every fine crystal into a full-brightness disc.
 float projected=pixels*habit.z/depth;
 float diam=clamp(projected,1.75,19.);
 fade*=mix(.62,1.,smoothstep(.15,1.75,projected));
 // A near flake spreads its energy across a defocused aperture, while
 // its projected velocity still determines the direction of the trail.
 bokeh=aperture*(1.-smoothstep(1.3,5.6,dist));
 float radius=min(28.,pixels*.046*bokeh/depth);
 float original=diam;
 diam=sqrt(diam*diam+radius*radius);
 fade*=original*original/(diam*diam);
 // Differentiate the trajectory, including the slow rocking and drag,
 // before projecting it onto the camera for shutter blur.
 vec3 flutter=frequency*vec3(amplitude*cos(a),-.041*sin(a),-.82*amplitude*sin(a*.82));
 flutter.xz+=inertiaSnow.zw*inertia;
 flutter.y+=.11*(.78+f*.42)*cos(roll)-fall;
 flutter.xz=mat2(c,-s,s,c)*flutter.xz;
 flutter.xy+=drift;
 vec3 vel=mat3(viewMatrix)*(airFlow+flutter);
 vec2 flow=(vel.xy+q.xy*vel.z/depth)*pixels/depth*shutterTime;
 float trail=min(length(flow),diam*2.7);
 gl_PointSize=diam+trail;
 shape=vec4(normalize(flow+vec2(.0001)),1.+trail/diam,fade*(.58+.42*big)*(.9+.1*sin(a*3.)));
 clusterSize=diam;phaseSnow=roll;tint=light;
 }`,fragmentShader:`
 uniform sampler2D clusters;
 varying float tileSnow,clusterSize;
 varying vec3 tint;varying vec4 shape;varying float phaseSnow,bokeh;
 void main(){
 vec2 uv=gl_PointCoord*2.-1.;uv.y=-uv.y;
 vec2 p=vec2(dot(uv,shape.xy),dot(uv,vec2(-shape.y,shape.x))*shape.z);
 float r=length(p);if(r>1.||shape.w<.01)discard;
 float irregular=.105*sin(p.x*7.+phaseSnow)*cos(p.y*8.-phaseSnow)+.08*cos(4.*p.y+phaseSnow);
 float mask=1.-smoothstep(.28,1.,r+irregular);
 if(clusterSize>4.){
  vec2 tile=vec2(mod(tileSnow,4.),floor(tileSnow*.25));
  float c=cos(phaseSnow),s=sin(phaseSnow);
  vec2 grain=mat2(c,s,-s,c)*p;
  vec4 fleck=texture2D(clusters,(tile+.5+grain*.47)*.25);
  mask=mix(mask,fleck.a*(.74+.26*fleck.r),.63*smoothstep(4.,12.,clusterSize));
 }
 float disc=(1.-smoothstep(.68,1.,r))*(.49+.32*smoothstep(.32,.76,r));
 mask=mix(mask,disc,bokeh);
 gl_FragColor=vec4(tint,min(.96,1.35*mask*shape.w/sqrt(shape.z)));
 }`}),r=new T.Points(o,s);return r.frustumCulled=!1,r.renderOrder=5,scene.add(r),touchDisplay&&mirrorParticles.push({mesh:r,visible:!1}),r.onBeforeRender=snowProjection,()=>{const l=snowAir.rate,n=snowAir.air;e.snowPhase.value.set(n.wet,n.pellets,n.rain,snowAir.wetTime);const p=stationRoofs[winterBlock(distance).chain];e.roofHalf.value.set(.5*p.width,.5*p.length),e.inertiaSnow.value.set(snowAir.lagX,-snowAir.lagS,snowAir.heavyX-snowAir.x,snowAir.s-snowAir.heavyS),blowingSnow(),e.clockSnow.value=snowAir.time;const h=vehicleOrigin();e.travelSnow.value.set(h.x-snowAir.dx,1.4+chassisHeave,snowAir.ds-h.z);const f=mode==="drive",d=f?forward:mode==="ready"?introSpeed:0;e.airFlow.value.set(snowAir.across-(f?slip:0),f?-heaveRate:0,d-snowAir.along),e.shutterTime.value=currentLens().exposure,e.aperture.value=currentLens().aperture,e.carYaw.value=yaw,e.flakeCount.value=(touchDisplay?mobileProfile().flakes:t[cfg.preset])*(.255+.745*l)*smoothSnow(l/.09),o.setDrawRange(0,Math.ceil(e.flakeCount.value))}})();function drawCab(t){paintGlass(t)}
