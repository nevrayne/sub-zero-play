const sprayLimits=[480,800,1200],sprayH=1/120,sprayPool=Array.from({length:sprayLimits[2]},()=>({X:0,Y:0,S:0,vX:0,vY:0,vS:0,x:0,y:0,z:0,age:0,chunk:!1,seed:0,dispersion:0,shed:!1,tyre:!1}));let sprayCount=0,sprayClock=0,sprayCarry=0,beadBudget=0,plowNoise=0,prevLoad=0,thumpAt=-9;const wheelAcc=[0,0,0,0];let sprayRandom=rng(1),bankRandom=rng(2);const sprayGeo=new T.BufferGeometry,sprayBuffer=new T.InterleavedBuffer(new Float32Array(sprayPool.length*9),9).setUsage(T.DynamicDrawUsage);for(const[t,s,r]of[["position",3,0],["aVel",3,3],["aSeed",1,6],["aFade",1,7],["aCloud",1,8]])sprayGeo.setAttribute(t,new T.InterleavedBufferAttribute(sprayBuffer,s,r));const snowClusters=(()=>{const t=surface(384,384),s=rng(33781);for(let r=0;r<16;r++){const c=48+96*(r%4),e=48+96*Math.floor(r/4);for(let i=0;i<21;i++){const a=tau*s(),n=s()**1.3*35,l=c+cos(a)*n,d=e+sin(a)*n,o=1-n/54;for(let f=0;f<20;f++){const h=s()*tau,p=s()*13*o,u=Math.round(115+139*s());disk(t,l+cos(h)*p,d+sin(h)*p,(.65+s()**2*5)*o,"rgba("+u+","+u+","+u+","+(.36+.62*s())+")")}}for(let i=0;i<80;i++){const a=tau*s(),n=s()*44;disk(t,c+cos(a)*n,e+sin(a)*n,.55+1.6*s(),"rgba(255,255,255,.82)")}}return tex(t)})(),sprayUniforms={lights:{value:lamps},lampPower:uniforms.lampPower,...beamUniforms,clusters:{value:snowClusters},pixels:{value:1},shutter:{value:.006},sizeLimit:{value:128}},sprayMat=new T.ShaderMaterial({uniforms:sprayUniforms,transparent:!0,depthWrite:!1,vertexShader:headlightsGLSL+`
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
}`}),sprayPoints=new T.Points(sprayGeo,sprayMat);sprayPoints.frustumCulled=!1,sprayPoints.renderOrder=5,scene.add(sprayPoints);function snowProjection(t,s,r,c,e){const i=t.getRenderTarget()?.height??t.domElement.height;e.uniforms.pixels.value=.5*i*r.projectionMatrix.elements[5]}sprayPoints.onBeforeRender=function(t,s,r,c,e){snowProjection(t,s,r,c,e),sprayUniforms.sizeLimit.value=r.userData.mobileMirror?32+16*cfg.preset:128};let sprayCos=1,spraySin=0,sprayOrigin=0,sprayZ=0;function spraySpawn(t,s,r,c,e,i,a,n=0,l=!1,d=!1){if(sprayCount>=sprayPool.length)return;const o=sprayPool[sprayCount++];return o.x=t,o.y=s,o.z=r,o.X=sprayOrigin+sprayCos*t-spraySin*r,o.S=sprayZ-spraySin*t-sprayCos*r,o.Y=chassisHeave+s,o.vX=sprayCos*c-spraySin*i,o.vS=-spraySin*c-sprayCos*i,o.vY=e,o.kg=d?0:-1,o.chunk=a,o.shed=l,o.tyre=d,o.age=0,o.seed=l?(sprayClock*413+sprayCount*23)%254:a?254.5+sprayRandom():sprayRandom()*254,o.dispersion=a?0:n,o}function throwBank(t){const s=bankRandom,r=s()<.17,c=t.side||t.crossing&&Math.sign(t.y)||t.bankSide,e=t.side||c*t.y>.5&&s()<.62,i=t.vn;let a=t.y+(s()-.5)*t.width,n=-t.x,l=-c*i*(s()*.36-.085),d=-i*(.105+.32*s()),o=i*(.235+.42*s()),f=.87;e&&(a=c*(halfWidth+.015+.21*s()),t.side?(n+=(s()-.5)*t.width,l=c*i*(.1+.65*s()),d=-forward*.12,o=i*(.35+.46*s()),f=.61):(l=c*i*(s()<.21?.12*s():-.115-.255*s()),d=-i*(.08+.31*s()),o*=.73));const h=min(max(0,f-t.height),t.depth*1.6,o*o/19.62),p=sqrt(max(0,o*o-19.62*h)),u=t.side?0:Math.sign(t.x);spraySpawn(a,t.height+h+.025,n-u*.05,l,p,t.side?d:d*u,r,t.crossing?min(3.6,t.depth*i*.48):0)}function emitSpray(t){const s=sprayRandom;let r=0,c=0;if(bankLoad){for(const a of bankStrips)if(!(!a.flux||a.vn<1.6))for(c+=a.force*a.y,r+=a.flux,a.carry+=min(530,a.flux*116)*t;a.carry>=1;)a.carry--,throwBank(a)}const e=bankLoad/(mass*9.81);if(e>.075&&prevLoad<=.075&&sprayClock-thumpAt>.55){thumpAt=sprayClock;const a=clamp(sqrt(e)*.82+max(0,e-prevLoad)*3,.24,1);snowThump(a,c/(bankLoad*halfWidth)),reducedMotion.matches||joltHead(115*a)}prevLoad=e;for(let a=0;a<4;a++){const n=wheels[a],l=n.snow,d=n.loose,o=abs(n.spin)*radius,f=archSnow.pending[a];if(n.snowFlow+=(f/t-n.snowFlow)*(1-Math.exp(-t*12)),!f)continue;if(!n.normal||speed+o<1.2){archSnow.settle(a,n.station,n.lat);continue}const h=min(1.7,sqrt(n.normal/(n.front?staticFront:staticRear))),p=min(1,abs(n.ratio)+2*abs(n.alpha)),u=110*l*min(speed/8,1.6)+d*min(320,speed*12)+125*p*(l+d)*min(1,(speed+o)/8),m=n.dusting*min(95,3*speed+o)*(1+.65*p),v=min(h*(u+m),f/(t*12e-5));if(r+=min(2,n.snowFlow*2),!v){archSnow.settle(a,n.station,n.lat);continue}if(wheelAcc[a]+=v*t,wheelAcc[a]<1)continue;const g=f/Math.floor(wheelAcc[a]);archSnow.pending[a]=0;const{station:P,lat:F}=carFootprint(n.x,n.y,n),C=sprayFloor(P,F)-chassisHeave,y=Math.sign(n.y),S=slip+yawRate*n.x,x=Math.sign(n.spin)||Math.sign(forward);for(;wheelAcc[a]>=1;){wheelAcc[a]--;const k=s()*(u+m)<m,b=k?1:s(),z=b<.055+.13*d+.06*l,Y=b>.34,w=min(38,o)*(.08+.21*s()),L=y*(speed*(.045+.21*s())+w*(.19+.29*p))+.54*S,R=(.09*speed+w)*(.6+.4*h)*(k?.75:z?.65:1),M=x*w*(.48+.38*p)+forward*.09+speed*.23*clamp(n.ratio,-1,1),A=Y?min(3.6,.083*speed+.16*w+.12*abs(S)):0;archSnow.launch(spraySpawn(n.y+y*(.14+.09*s()),C+.045,-n.x+x*.14*s(),L,R-n.grade*M,M,z,A,!1,!0),g)}}const i=clamp(r/10,0,1);plowNoise+=(i-plowNoise)*(1-Math.exp(-t*(i>plowNoise?9:3)))}function sprayContact(t,s,r,c){const e=s-t.x,i=r-t.y,a=c-t.z,n=glassW*5e-4,l=t.z+1.19-lean*(t.y-1.26),d=c+1.19-lean*(r-1.26);if(l<0&&d>=0){const f=-l/(d-l),h=t.x+e*f,p=t.y+i*f;if(abs(h)<=n&&p<=1.26+glassH*cosine*.001)return p>=1.26&&landSpray(t,panes[0],(h+n)*1e3,glassH-(p-1.26)*1e3/cosine,e,-(i+lean*a)*cosine,(d-l)*cosine),!0}const o=Math.sign(t.x);if(abs(t.x)>n&&o*s<=n){const f=(o*n-t.x)/e,h=t.y+i*f,p=t.z+a*f,u=l+(d-l)*f;if(h<=1.716&&u>=0&&p<=1.32){const m=panes[o<0?1:2],v=(h-1.39)*1e3,g=m.w/sideSpan(v);return v>=doorFrame.sill&&v<=doorFrame.header&&p*1e3<doorFrame.post&&landSpray(t,m,u*1e3*g,sideTop-v,g*a,-i,abs(e)),!0}}return abs(s)>.87||abs(c)>halfLength?!1:c<-1.19?bonnetSnow.contact(t,s,r,c):c>1.32?r<1.18:abs(s)<=n&&d>=0&&r<1.731}function landSpray(t,s,r,c,e,i,a){if(t.shed){!s.side&&c>0&&c<s.h&&r>0&&r<s.w&&windscreenSnow.deposit(s,r,c,7+t.seed%7,e,i,.21);return}if(r<0||r>=s.w||c<0||c>=s.h)return;const n=a/sprayH,l=s===panes[0]&&t.dispersion>0?min(1,t.dispersion*.35)*min(1,n/12):0,d=(t.chunk?24:8)+sprayRandom()**1.6*17+min(11,n*.68)+l*58,o=(t.chunk?1.95:.52+.8*l)*(.52+.48*min(1,n/9));if(windscreenSnow.deposit(s,r,c,min(58,d*.83),e,i,o,t),beadBudget<(s.side?1:6))return;beadBudget--,carAudio?.spray(s.side||2*r/s.w-1,min(1,d/68*min(1,n/7)));const f=.91+.09*sprayRandom();beads.length<beadLimit&&addBead(s,r,c,d,f,clamp(e*22/sprayH,-280,280),clamp(i*22/sprayH,-280,280),!0,l)}function sprayArc(t){const s=Math.exp(-t*sprayH);return{decay:s,k:(1-s)/t,terminal:9.81/t}}const powderArc=sprayArc(3.6),chunkArc=sprayArc(1.65);function trackSpray(){const t=.57*snowAir.x,s=.57*snowAir.s,r=roadCurvature(distance);for(let c=sprayCount-1;c>=0;c--){const e=sprayPool[c],{decay:i,k:a,terminal:n}=e.chunk?chunkArc:powderArc;e.X+=t*sprayH+(e.vX-t)*a,e.S+=s*sprayH+(e.vS-s)*a,e.Y+=(e.vY+n)*a-n*sprayH,e.vX=t+(e.vX-t)*i,e.vS=s+(e.vS-s)*i,e.vY=(e.vY+n)*i-n,e.age+=sprayH;const l=e.X-sprayOrigin,d=sprayZ-e.S,o=sprayCos*l+spraySin*d,f=-spraySin*l+sprayCos*d,h=e.Y-chassisHeave,p=e.age>1.5||o*o+f*f>256,u=footprint(l*vehiclePoint.s-d*vehiclePoint.c,offset+l*vehiclePoint.c+d*vehiclePoint.s,r,e),m=p?-1/0:sprayFloor(u.station,u.lat);e.Y<=m&&e.tyre&&e.chunk&&e.vY<-1.2&&m-e.Y<.09?(e.chunk=!1,e.seed=(e.seed-254.5)*254,e.dispersion=1.6,e.age=sprayH,e.vX*=.42,e.vS*=.42,e.vY=min(1.1,-.28*e.vY),e.Y=m+.015,e.x=o,e.y=e.Y-chassisHeave,e.z=f):p||e.Y<=m||sprayContact(e,o,h,f)?(e.kg>0&&archSnow.land(e,!p),sprayPool[c]=sprayPool[--sprayCount],sprayPool[sprayCount]=e):(e.x=o,e.y=h,e.z=f)}}function advanceSpray(t){for(sprayCarry+=t;sprayCarry>=sprayH;)sprayClock+=sprayH,sprayCarry-=sprayH,sprayOrigin=vehicleOrigin().x,sprayZ=vehiclePoint.z,sprayCos=cos(yaw),spraySin=sin(yaw),beadBudget=min(beadBudget+sprayH*290,48),sprayCount&&trackSpray(),mode==="drive"&&(emitSpray(sprayH),archSnow.step(),bonnetSnow.advance())}function sprayStep(){sprayPoints.visible=sprayCount>0;const t=min(sprayCount,sprayLimits[cfg.preset]);if(sprayGeo.setDrawRange(0,t),!sprayCount)return;sprayUniforms.shutter.value=currentLens().exposure;const s=sprayBuffer.array,r=mode==="drive";for(let c=0;c<t;c++){const e=sprayPool[Math.floor(c*sprayCount/t)],i=c*sprayBuffer.stride;s[i]=e.x+.258,s[i+1]=e.y,s[i+2]=e.z,s[i+3]=sprayCos*e.vX-spraySin*e.vS-(r?slip-yawRate*e.z:0),s[i+4]=e.vY-(r?heaveRate:0),s[i+5]=-spraySin*e.vX-sprayCos*e.vS+(r?forward-yawRate*e.x:0),s[i+6]=e.seed,s[i+7]=min(1,e.age*40,(1.5-e.age)*3),s[i+8]=e.shed?-1:e.dispersion?.11+e.dispersion*e.age:0}sprayBuffer.clearUpdateRanges(),sprayBuffer.addUpdateRange(0,t*sprayBuffer.stride),sprayBuffer.needsUpdate=!0}function resetSpray(){bonnetSnow.clear(),archSnow.clear(),sprayCount=sprayCarry=sprayClock=prevLoad=plowNoise=0;for(const t of wheels)t.snowFlow=0;wheelAcc.fill(0);for(const t of bankStrips)t.carry=0;sprayRandom=rng(seed),bankRandom=rng(seed^115),beadBudget=48,thumpAt=-9,sprayPoints.visible=!1,sprayGeo.setDrawRange(0,0)}
