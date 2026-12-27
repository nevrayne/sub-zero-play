const sprayLimits=[480,800,1200],sprayDensity=[.52,.76,1],sprayH=1/120,sprayPool=Array.from({length:sprayLimits[2]},()=>({X:0,Y:0,S:0,vX:0,vY:0,vS:0,x:0,y:0,z:0,age:0,chunk:!1,seed:0,dispersion:0,shed:!1,tyre:!1}));let sprayCount=0,sprayClock=0,sprayCarry=0,beadBudget=0,plowNoise=0,prevLoad=0,thumpAt=-9;const wheelAcc=[0,0,0,0];let sprayRandom=rng(1);const sprayGeo=new T.BufferGeometry,sprayBuffer=new T.InterleavedBuffer(new Float32Array(sprayPool.length*9),9).setUsage(T.DynamicDrawUsage);for(const[e,s,i]of[["position",3,0],["aVel",3,3],["aSeed",1,6],["aFade",1,7],["aCloud",1,8]])sprayGeo.setAttribute(e,new T.InterleavedBufferAttribute(sprayBuffer,s,i));const snowClusters=(()=>{const e=surface(384,384),s=rng(33781);for(let i=0;i<16;i++){const a=48+96*(i%4),t=48+96*Math.floor(i/4);for(let c=0;c<21;c++){const d=tau*s(),n=s()**1.3*35,o=a+cos(d)*n,l=t+sin(d)*n,r=1-n/54;for(let f=0;f<20;f++){const u=s()*tau,p=s()*13*r,h=Math.round(115+139*s());disk(e,o+cos(u)*p,l+sin(u)*p,(.65+s()**2*5)*r,"rgba("+h+","+h+","+h+","+(.36+.62*s())+")")}}for(let c=0;c<80;c++){const d=tau*s(),n=s()*44;disk(e,a+cos(d)*n,t+sin(d)*n,.55+1.6*s(),"rgba(255,255,255,.82)")}}return tex(e)})(),sprayUniforms={lights:{value:lamps},lampPower:uniforms.lampPower,...beamUniforms,clusters:{value:snowClusters},pixels:{value:1},shutter:{value:.006},sizeLimit:{value:128}},sprayMat=new T.ShaderMaterial({uniforms:sprayUniforms,transparent:!0,depthWrite:!1,vertexShader:headlightsGLSL+`
uniform vec3 lights[9];
uniform float lampPower[9];
uniform float pixels,shutter,sizeLimit;
attribute vec3 aVel;attribute float aSeed,aFade,aCloud;
varying float cloud;
varying vec3 tint;varying vec4 shape;varying float phaseSnow;
void main(){
 vec3 p=position;
 // Roll the fine suspended wake outwards on either side of the car.
 // Keep solid clumps and the contact simulation on their ballistic paths.
 if(aCloud>.11){
  float radius=min(.33,.25*(aCloud-.11));
  float angle=aCloud*5.7+fract(aSeed*.618)*6.283;
  p.xy+=radius*vec2(sign(p.x-.258)*cos(angle),sin(angle));
 }
 vec4 q=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*q;
 // Points outside the capture are clipped by their centre in WebGL.
 // Skip the light rig for the wake behind the driver's camera.
 if(any(greaterThan(abs(gl_Position.xyz),vec3(gl_Position.w)))){
  gl_PointSize=1.;return;
 }
 float depth=max(.2,-q.z),dist=length(p);
 float fade=aFade*(1.-smoothstep(10.,16.,dist));
 vec3 beam=headlampLight(p)*(1.+.42*(1.-smoothstep(2.,11.,dist)));
 vec3 light=vec3(.12,.15,.2)+beam;
 vec3 energy=light*light+.82*signals(p,vec3(0.),vec3(0.),0.,1.);
 for(int i=0;i<9;i++){
  if(lampPower[i]<=0.)break;
  vec3 delta=lights[i]-p;
  energy+=streetTint(streetAxes[i])*.48*streetFlux(delta,lampPower[i],streetAxes[i]);
 }
 float chunk=step(254.,aSeed);
 float big=mix(fract(aSeed*.61803),.78+.22*fract(aSeed*3.71),chunk);
 float diam=clamp(pixels*(.008+.044*big)*(1.+.65*chunk)/depth,1.6,52.);
 if(aCloud<0.)diam*=.43;
 // Fine grains expand into a translucent wake as the clumps separate.
 cloud=aCloud;
 if(cloud>0.)diam=clamp(pixels*cloud/depth,3.,sizeLimit);
 vec3 vv=mat3(viewMatrix)*aVel;
 vec2 flow=(vv.xy+q.xy*vv.z/depth)*pixels/depth*shutter;
 float trail=min(length(flow)*.26,diam*.48);
 gl_PointSize=min(sizeLimit,diam+trail);
 shape=vec4(normalize(flow+vec2(1e-4)),1.+trail/diam,fade*(.62+.38*big));
 phaseSnow=floor(fract(aSeed*7.31)*16.);tint=sqrt(energy);
}`,fragmentShader:`
uniform sampler2D clusters;
varying float cloud;
varying vec3 tint;varying vec4 shape;varying float phaseSnow;
void main(){
 vec2 uv=gl_PointCoord*2.-1.;uv.y=-uv.y;
 vec2 p=vec2(dot(uv,shape.xy),dot(uv,vec2(-shape.y,shape.x))*shape.z);
 float r=length(p);if(r>1.||shape.w<.01)discard;
 vec2 tile=vec2(mod(phaseSnow,4.),floor(phaseSnow*.25));
 vec4 fleck=texture2D(clusters,(tile+.5+p*.48)*.25);
 if(cloud>0.){
  // Soft suspended dust around denser, porous filaments of powder.
  float density=(1.-smoothstep(.02,1.,r))*(.145+.46*fleck.a);
  gl_FragColor=vec4(tint,density*shape.w/(1.+1.85*cloud*cloud));
  return;
 }
 gl_FragColor=vec4(tint*(.61+.56*fleck.r),fleck.a*shape.w/sqrt(shape.z));
}`}),sprayPoints=new T.Points(sprayGeo,sprayMat);sprayPoints.frustumCulled=!1,sprayPoints.renderOrder=5,scene.add(sprayPoints);function snowProjection(e,s,i,a,t){const c=e.getRenderTarget()?.height??e.domElement.height;t.uniforms.pixels.value=.5*c*i.projectionMatrix.elements[5]}sprayPoints.onBeforeRender=function(e,s,i,a,t){snowProjection(e,s,i,a,t),sprayUniforms.sizeLimit.value=i.userData.mobileMirror?32+16*cfg.preset:128};let sprayCos=1,spraySin=0,sprayOrigin=0,sprayZ=0;function spraySpawn(e,s,i,a,t,c,d,n=0,o=!1,l=!1){if(sprayCount>=sprayLimits[cfg.preset])return;const r=sprayPool[sprayCount++];r.x=e,r.y=s,r.z=i,r.X=sprayOrigin+sprayCos*e-spraySin*i,r.S=sprayZ-spraySin*e-sprayCos*i,r.Y=chassisHeave+s,r.vX=sprayCos*a-spraySin*c,r.vS=-spraySin*a-sprayCos*c,r.vY=t,r.chunk=d,r.shed=o,r.tyre=l,r.age=0,r.seed=o?(sprayClock*413+sprayCount*23)%254:d?254.5+sprayRandom():sprayRandom()*254,r.dispersion=d?0:n}function throwBank(e){const s=sprayRandom,i=s()<.17,a=e.side||e.crossing&&Math.sign(e.y)||e.bankSide,t=e.side||a*e.y>.5&&s()<.62,c=e.vn;let d=e.y+(s()-.5)*e.width,n=-e.x,o=-a*c*(s()*.36-.085),l=-c*(.105+.32*s()),r=c*(.235+.42*s()),f=.87;t&&(d=a*(halfWidth+.015+.21*s()),e.side?(n+=(s()-.5)*e.width,o=a*c*(.1+.65*s()),l=-forward*.12,r=c*(.35+.46*s()),f=.61):(o=a*c*(s()<.21?.12*s():-.115-.255*s()),l=-c*(.08+.31*s()),r*=.73));const u=min(max(0,f-e.height),e.depth*1.6,r*r/19.62),p=sqrt(max(0,r*r-19.62*u)),h=e.side?0:Math.sign(e.x);spraySpawn(d,e.height+u+.025,n-h*.05,o,p,e.side?l:l*h,i,e.crossing?min(3.6,e.depth*c*.48):0)}function emitSpray(e){const s=sprayDensity[cfg.preset],i=sprayRandom;let a=0,t=0;if(bankLoad){for(const n of bankStrips)if(!(!n.flux||n.vn<1.6))for(t+=n.force*n.y,a+=n.flux,n.carry+=min(530,n.flux*116)*s*e;n.carry>=1;)n.carry--,throwBank(n)}const c=bankLoad/(mass*9.81);if(c>.075&&prevLoad<=.075&&sprayClock-thumpAt>.55){thumpAt=sprayClock;const n=clamp(sqrt(c)*.82+max(0,c-prevLoad)*3,.24,1);snowThump(n,t/(bankLoad*halfWidth)),reducedMotion.matches||joltHead(115*n)}prevLoad=c;for(let n=0;n<4;n++){const o=wheels[n],l=o.snow,r=o.loose,f=abs(o.spin)*radius;if(!o.normal||!l&&!r&&!o.dusting||speed+f<1.2)continue;const u=min(1.7,sqrt(o.normal/(o.front?staticFront:staticRear))),p=min(1,abs(o.ratio)+2*abs(o.alpha)),h=110*l*min(speed/8,1.6)+r*min(320,speed*12)+125*p*(l+r)*min(1,(speed+f)/8),v=o.dusting*min(95,3*speed+f)*(1+.65*p),m=u*(h+v);if(a+=u*h/155,wheelAcc[n]+=m*s*e,wheelAcc[n]<1)continue;if(sprayCount>=sprayLimits[cfg.preset]){wheelAcc[n]%=1;continue}const{station:g,lat:C}=carFootprint(o.x,o.y,o),M=sprayFloor(g,C)-chassisHeave,w=Math.sign(o.y),S=slip+yawRate*o.x,x=Math.sign(o.spin)||Math.sign(forward);for(;wheelAcc[n]>=1;){wheelAcc[n]--;const k=i()*(h+v)<v,b=k?1:i(),z=b<.055+.13*r+.06*l,Y=b>.34,y=min(38,f)*(.08+.21*i()),L=w*(speed*(.045+.21*i())+y*(.19+.29*p))+.54*S,R=(.09*speed+y)*(.6+.4*u)*(k?.75:z?.65:1),P=x*y*(.48+.38*p)+forward*.09+speed*.23*clamp(o.ratio,-1,1),F=Y?min(3.6,.083*speed+.16*y+.12*abs(S)):0;spraySpawn(o.y+w*(.14+.09*i()),M+.045,-o.x+x*.14*i(),L,R-o.grade*P,P,z,F,!1,!0)}}const d=clamp(a/10,0,1);plowNoise+=(d-plowNoise)*(1-Math.exp(-e*(d>plowNoise?9:3)))}function sprayContact(e,s,i,a){const t=s-e.x,c=i-e.y,d=a-e.z,n=glassW*5e-4,o=e.z+1.19-lean*(e.y-1.26),l=a+1.19-lean*(i-1.26);if(o<0&&l>=0){const f=-o/(l-o),u=e.x+t*f,p=e.y+c*f;if(abs(u)<=n&&p<=1.26+glassH*cosine*.001)return p>=1.26&&landSpray(e,panes[0],(u+n)*1e3,glassH-(p-1.26)*1e3/cosine,t,-(c+lean*d)*cosine,(l-o)*cosine),!0}const r=Math.sign(e.x);if(abs(e.x)>n&&r*s<=n){const f=(r*n-e.x)/t,u=e.y+c*f,p=e.z+d*f,h=o+(l-o)*f;if(u<=1.716&&h>=0&&p<=1.32){const v=panes[r<0?1:2],m=(u-1.39)*1e3,g=v.w/sideSpan(m);return m>=doorFrame.sill&&m<=doorFrame.header&&p*1e3<doorFrame.post&&landSpray(e,v,h*1e3*g,sideTop-m,g*d,-c,abs(t)),!0}}return abs(s)>.87||abs(a)>halfLength?!1:a<-1.19?bonnetSnow.contact(e,s,i,a):a>1.32?i<1.18:abs(s)<=n&&l>=0&&i<1.731}function landSpray(e,s,i,a,t,c,d){if(e.shed){!s.side&&a>0&&a<s.h&&i>0&&i<s.w&&windscreenSnow.deposit(s,i,a,7+e.seed%7,t,c,.21);return}if(beadBudget<1||beads.length>=beadLimit||i<0||i>=s.w||a<0||a>=s.h)return;beadBudget--;const n=d/sprayH,o=s===panes[0]&&e.dispersion>0?min(1,e.dispersion*.35)*min(1,n/12):0,l=(e.chunk?24:8)+sprayRandom()**1.6*17+min(11,n*.68)+o*58,r=(e.chunk?1.95:.52+.8*o)*(.52+.48*min(1,n/9));windscreenSnow.deposit(s,i,a,min(58,l*.83),t,c,r/sprayDensity[cfg.preset]),carAudio?.spray(s.side||2*i/s.w-1,min(1,l/68*min(1,n/7))),addBead(s,i,a,l,.91+.09*sprayRandom(),clamp(t*22/sprayH,-280,280),clamp(c*22/sprayH,-280,280),!0,o)}function sprayArc(e){const s=Math.exp(-e*sprayH);return{decay:s,k:(1-s)/e,terminal:9.81/e}}const powderArc=sprayArc(3.6),chunkArc=sprayArc(1.65);function trackSpray(){const e=.57*snowAir.x,s=.57*snowAir.s,i=roadCurvature(distance);for(let a=sprayCount-1;a>=0;a--){const t=sprayPool[a],{decay:c,k:d,terminal:n}=t.chunk?chunkArc:powderArc;t.X+=e*sprayH+(t.vX-e)*d,t.S+=s*sprayH+(t.vS-s)*d,t.Y+=(t.vY+n)*d-n*sprayH,t.vX=e+(t.vX-e)*c,t.vS=s+(t.vS-s)*c,t.vY=(t.vY+n)*c-n,t.age+=sprayH;const o=t.X-sprayOrigin,l=sprayZ-t.S,r=sprayCos*o+spraySin*l,f=-spraySin*o+sprayCos*l,u=t.Y-chassisHeave,p=t.age>1.5||r*r+f*f>256,h=footprint(o*vehiclePoint.s-l*vehiclePoint.c,offset+o*vehiclePoint.c+l*vehiclePoint.s,i,t),v=p?-1/0:sprayFloor(h.station,h.lat);t.Y<=v&&t.tyre&&t.chunk&&t.vY<-1.2&&v-t.Y<.09?(t.chunk=!1,t.seed=(t.seed-254.5)*254,t.dispersion=1.6,t.age=sprayH,t.vX*=.42,t.vS*=.42,t.vY=min(1.1,-.28*t.vY),t.Y=v+.015,t.x=r,t.y=t.Y-chassisHeave,t.z=f):p||t.Y<=v||sprayContact(t,r,u,f)?(sprayPool[a]=sprayPool[--sprayCount],sprayPool[sprayCount]=t):(t.x=r,t.y=u,t.z=f)}}function advanceSpray(e){for(sprayCarry+=e;sprayCarry>=sprayH;)sprayClock+=sprayH,sprayCarry-=sprayH,sprayCount=min(sprayCount,sprayLimits[cfg.preset]),sprayOrigin=vehicleOrigin().x,sprayZ=vehiclePoint.z,sprayCos=cos(yaw),spraySin=sin(yaw),beadBudget=min(beadBudget+sprayH*290,48),sprayCount&&trackSpray(),mode==="drive"&&(emitSpray(sprayH),archSnow.step(),bonnetSnow.advance())}function sprayStep(){if(sprayPoints.visible=sprayCount>0,sprayGeo.setDrawRange(0,sprayCount),!sprayCount)return;sprayUniforms.shutter.value=currentLens().exposure;const e=sprayBuffer.array,s=mode==="drive";for(let i=0;i<sprayCount;i++){const a=sprayPool[i],t=i*sprayBuffer.stride;e[t]=a.x+.258,e[t+1]=a.y,e[t+2]=a.z,e[t+3]=sprayCos*a.vX-spraySin*a.vS-(s?slip-yawRate*a.z:0),e[t+4]=a.vY-(s?heaveRate:0),e[t+5]=-spraySin*a.vX-sprayCos*a.vS+(s?forward-yawRate*a.x:0),e[t+6]=a.seed,e[t+7]=min(1,a.age*40,(1.5-a.age)*3),e[t+8]=a.shed?-1:a.dispersion?.11+a.dispersion*a.age:0}sprayBuffer.clearUpdateRanges(),sprayBuffer.addUpdateRange(0,sprayCount*sprayBuffer.stride),sprayBuffer.needsUpdate=!0}function resetSpray(){bonnetSnow.clear(),archSnow.clear(),sprayCount=sprayCarry=sprayClock=prevLoad=plowNoise=0,wheelAcc.fill(0);for(const e of bankStrips)e.carry=0;sprayRandom=rng(seed),beadBudget=48,thumpAt=-9,sprayPoints.visible=!1,sprayGeo.setDrawRange(0,0)}
