const sprayLimits=[480,800,1200],sprayH=1/120,sprayPool=Array.from({length:sprayLimits[2]},()=>({X:0,Y:0,S:0,vX:0,vY:0,vS:0,x:0,y:0,z:0,age:0,chunk:!1,seed:0,dispersion:0,shed:!1,tyre:!1}));let sprayCount=0,sprayClock=0,sprayCarry=0,beadBudget=0,plowNoise=0,prevLoad=0,thumpAt=-9;const wheelAcc=[0,0,0,0];let sprayRandom=rng(1);const sprayGeo=new T.BufferGeometry,sprayBuffer=new T.InterleavedBuffer(new Float32Array(sprayPool.length*9),9).setUsage(T.DynamicDrawUsage);for(const[t,s,o]of[["position",3,0],["aVel",3,3],["aSeed",1,6],["aFade",1,7],["aCloud",1,8]])sprayGeo.setAttribute(t,new T.InterleavedBufferAttribute(sprayBuffer,s,o));const snowClusters=(()=>{const t=surface(384,384),s=rng(33781);for(let o=0;o<16;o++){const r=48+96*(o%4),e=48+96*Math.floor(o/4);for(let n=0;n<21;n++){const i=tau*s(),a=s()**1.3*35,l=r+cos(i)*a,d=e+sin(i)*a,c=1-a/54;for(let f=0;f<20;f++){const p=s()*tau,u=s()*13*c,h=Math.round(115+139*s());disk(t,l+cos(p)*u,d+sin(p)*u,(.65+s()**2*5)*c,"rgba("+h+","+h+","+h+","+(.36+.62*s())+")")}}for(let n=0;n<80;n++){const i=tau*s(),a=s()*44;disk(t,r+cos(i)*a,e+sin(i)*a,.55+1.6*s(),"rgba(255,255,255,.82)")}}return tex(t)})(),sprayUniforms={lights:{value:lamps},lampPower:uniforms.lampPower,...beamUniforms,clusters:{value:snowClusters},pixels:{value:1},shutter:{value:.006},sizeLimit:{value:128}},sprayMat=new T.ShaderMaterial({uniforms:sprayUniforms,transparent:!0,depthWrite:!1,vertexShader:headlightsGLSL+`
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
}`}),sprayPoints=new T.Points(sprayGeo,sprayMat);sprayPoints.frustumCulled=!1,sprayPoints.renderOrder=5,scene.add(sprayPoints);function snowProjection(t,s,o,r,e){const n=t.getRenderTarget()?.height??t.domElement.height;e.uniforms.pixels.value=.5*n*o.projectionMatrix.elements[5]}sprayPoints.onBeforeRender=function(t,s,o,r,e){snowProjection(t,s,o,r,e),sprayUniforms.sizeLimit.value=o.userData.mobileMirror?32+16*cfg.preset:128};let sprayCos=1,spraySin=0,sprayOrigin=0,sprayZ=0;function spraySpawn(t,s,o,r,e,n,i,a=0,l=!1,d=!1){if(sprayCount>=sprayPool.length)return;const c=sprayPool[sprayCount++];c.x=t,c.y=s,c.z=o,c.X=sprayOrigin+sprayCos*t-spraySin*o,c.S=sprayZ-spraySin*t-sprayCos*o,c.Y=chassisHeave+s,c.vX=sprayCos*r-spraySin*n,c.vS=-spraySin*r-sprayCos*n,c.vY=e,c.chunk=i,c.shed=l,c.tyre=d,c.age=0,c.seed=l?(sprayClock*413+sprayCount*23)%254:i?254.5+sprayRandom():sprayRandom()*254,c.dispersion=i?0:a}function throwBank(t){const s=sprayRandom,o=s()<.17,r=t.side||t.crossing&&Math.sign(t.y)||t.bankSide,e=t.side||r*t.y>.5&&s()<.62,n=t.vn;let i=t.y+(s()-.5)*t.width,a=-t.x,l=-r*n*(s()*.36-.085),d=-n*(.105+.32*s()),c=n*(.235+.42*s()),f=.87;e&&(i=r*(halfWidth+.015+.21*s()),t.side?(a+=(s()-.5)*t.width,l=r*n*(.1+.65*s()),d=-forward*.12,c=n*(.35+.46*s()),f=.61):(l=r*n*(s()<.21?.12*s():-.115-.255*s()),d=-n*(.08+.31*s()),c*=.73));const p=min(max(0,f-t.height),t.depth*1.6,c*c/19.62),u=sqrt(max(0,c*c-19.62*p)),h=t.side?0:Math.sign(t.x);spraySpawn(i,t.height+p+.025,a-h*.05,l,u,t.side?d:d*h,o,t.crossing?min(3.6,t.depth*n*.48):0)}function emitSpray(t){const s=sprayRandom;let o=0,r=0;if(bankLoad){for(const i of bankStrips)if(!(!i.flux||i.vn<1.6))for(r+=i.force*i.y,o+=i.flux,i.carry+=min(530,i.flux*116)*t;i.carry>=1;)i.carry--,throwBank(i)}const e=bankLoad/(mass*9.81);if(e>.075&&prevLoad<=.075&&sprayClock-thumpAt>.55){thumpAt=sprayClock;const i=clamp(sqrt(e)*.82+max(0,e-prevLoad)*3,.24,1);snowThump(i,r/(bankLoad*halfWidth)),reducedMotion.matches||joltHead(115*i)}prevLoad=e;for(let i=0;i<4;i++){const a=wheels[i],l=a.snow,d=a.loose,c=abs(a.spin)*radius;if(!a.normal||!l&&!d&&!a.dusting||speed+c<1.2)continue;const f=min(1.7,sqrt(a.normal/(a.front?staticFront:staticRear))),p=min(1,abs(a.ratio)+2*abs(a.alpha)),u=110*l*min(speed/8,1.6)+d*min(320,speed*12)+125*p*(l+d)*min(1,(speed+c)/8),h=a.dusting*min(95,3*speed+c)*(1+.65*p),v=f*(u+h);if(o+=f*u/155,wheelAcc[i]+=v*t,wheelAcc[i]<1)continue;if(sprayCount>=sprayPool.length){wheelAcc[i]%=1;continue}const{station:m,lat:g}=carFootprint(a.x,a.y,a),M=sprayFloor(m,g)-chassisHeave,w=Math.sign(a.y),S=slip+yawRate*a.x,x=Math.sign(a.spin)||Math.sign(forward);for(;wheelAcc[i]>=1;){wheelAcc[i]--;const k=s()*(u+h)<h,b=k?1:s(),z=b<.055+.13*d+.06*l,C=b>.34,y=min(38,c)*(.08+.21*s()),Y=w*(speed*(.045+.21*s())+y*(.19+.29*p))+.54*S,L=(.09*speed+y)*(.6+.4*f)*(k?.75:z?.65:1),P=x*y*(.48+.38*p)+forward*.09+speed*.23*clamp(a.ratio,-1,1),R=C?min(3.6,.083*speed+.16*y+.12*abs(S)):0;spraySpawn(a.y+w*(.14+.09*s()),M+.045,-a.x+x*.14*s(),Y,L-a.grade*P,P,z,R,!1,!0)}}const n=clamp(o/10,0,1);plowNoise+=(n-plowNoise)*(1-Math.exp(-t*(n>plowNoise?9:3)))}function sprayContact(t,s,o,r){const e=s-t.x,n=o-t.y,i=r-t.z,a=glassW*5e-4,l=t.z+1.19-lean*(t.y-1.26),d=r+1.19-lean*(o-1.26);if(l<0&&d>=0){const f=-l/(d-l),p=t.x+e*f,u=t.y+n*f;if(abs(p)<=a&&u<=1.26+glassH*cosine*.001)return u>=1.26&&landSpray(t,panes[0],(p+a)*1e3,glassH-(u-1.26)*1e3/cosine,e,-(n+lean*i)*cosine,(d-l)*cosine),!0}const c=Math.sign(t.x);if(abs(t.x)>a&&c*s<=a){const f=(c*a-t.x)/e,p=t.y+n*f,u=t.z+i*f,h=l+(d-l)*f;if(p<=1.716&&h>=0&&u<=1.32){const v=panes[c<0?1:2],m=(p-1.39)*1e3,g=v.w/sideSpan(m);return m>=doorFrame.sill&&m<=doorFrame.header&&u*1e3<doorFrame.post&&landSpray(t,v,h*1e3*g,sideTop-m,g*i,-n,abs(e)),!0}}return abs(s)>.87||abs(r)>halfLength?!1:r<-1.19?bonnetSnow.contact(t,s,o,r):r>1.32?o<1.18:abs(s)<=a&&d>=0&&o<1.731}function landSpray(t,s,o,r,e,n,i){if(t.shed){!s.side&&r>0&&r<s.h&&o>0&&o<s.w&&windscreenSnow.deposit(s,o,r,7+t.seed%7,e,n,.21);return}if(beadBudget<1||o<0||o>=s.w||r<0||r>=s.h)return;beadBudget--;const a=i/sprayH,l=s===panes[0]&&t.dispersion>0?min(1,t.dispersion*.35)*min(1,a/12):0,d=(t.chunk?24:8)+sprayRandom()**1.6*17+min(11,a*.68)+l*58,c=(t.chunk?1.95:.52+.8*l)*(.52+.48*min(1,a/9));windscreenSnow.deposit(s,o,r,min(58,d*.83),e,n,c),carAudio?.spray(s.side||2*o/s.w-1,min(1,d/68*min(1,a/7)));const f=.91+.09*sprayRandom();beads.length<beadLimit&&addBead(s,o,r,d,f,clamp(e*22/sprayH,-280,280),clamp(n*22/sprayH,-280,280),!0,l)}function sprayArc(t){const s=Math.exp(-t*sprayH);return{decay:s,k:(1-s)/t,terminal:9.81/t}}const powderArc=sprayArc(3.6),chunkArc=sprayArc(1.65);function trackSpray(){const t=.57*snowAir.x,s=.57*snowAir.s,o=roadCurvature(distance);for(let r=sprayCount-1;r>=0;r--){const e=sprayPool[r],{decay:n,k:i,terminal:a}=e.chunk?chunkArc:powderArc;e.X+=t*sprayH+(e.vX-t)*i,e.S+=s*sprayH+(e.vS-s)*i,e.Y+=(e.vY+a)*i-a*sprayH,e.vX=t+(e.vX-t)*n,e.vS=s+(e.vS-s)*n,e.vY=(e.vY+a)*n-a,e.age+=sprayH;const l=e.X-sprayOrigin,d=sprayZ-e.S,c=sprayCos*l+spraySin*d,f=-spraySin*l+sprayCos*d,p=e.Y-chassisHeave,u=e.age>1.5||c*c+f*f>256,h=footprint(l*vehiclePoint.s-d*vehiclePoint.c,offset+l*vehiclePoint.c+d*vehiclePoint.s,o,e),v=u?-1/0:sprayFloor(h.station,h.lat);e.Y<=v&&e.tyre&&e.chunk&&e.vY<-1.2&&v-e.Y<.09?(e.chunk=!1,e.seed=(e.seed-254.5)*254,e.dispersion=1.6,e.age=sprayH,e.vX*=.42,e.vS*=.42,e.vY=min(1.1,-.28*e.vY),e.Y=v+.015,e.x=c,e.y=e.Y-chassisHeave,e.z=f):u||e.Y<=v||sprayContact(e,c,p,f)?(sprayPool[r]=sprayPool[--sprayCount],sprayPool[sprayCount]=e):(e.x=c,e.y=p,e.z=f)}}function advanceSpray(t){for(sprayCarry+=t;sprayCarry>=sprayH;)sprayClock+=sprayH,sprayCarry-=sprayH,sprayOrigin=vehicleOrigin().x,sprayZ=vehiclePoint.z,sprayCos=cos(yaw),spraySin=sin(yaw),beadBudget=min(beadBudget+sprayH*290,48),sprayCount&&trackSpray(),mode==="drive"&&(emitSpray(sprayH),archSnow.step(),bonnetSnow.advance())}function sprayStep(){sprayPoints.visible=sprayCount>0;const t=min(sprayCount,sprayLimits[cfg.preset]);if(sprayGeo.setDrawRange(0,t),!sprayCount)return;sprayUniforms.shutter.value=currentLens().exposure;const s=sprayBuffer.array,o=mode==="drive";for(let r=0;r<t;r++){const e=sprayPool[Math.floor(r*sprayCount/t)],n=r*sprayBuffer.stride;s[n]=e.x+.258,s[n+1]=e.y,s[n+2]=e.z,s[n+3]=sprayCos*e.vX-spraySin*e.vS-(o?slip-yawRate*e.z:0),s[n+4]=e.vY-(o?heaveRate:0),s[n+5]=-spraySin*e.vX-sprayCos*e.vS+(o?forward-yawRate*e.x:0),s[n+6]=e.seed,s[n+7]=min(1,e.age*40,(1.5-e.age)*3),s[n+8]=e.shed?-1:e.dispersion?.11+e.dispersion*e.age:0}sprayBuffer.clearUpdateRanges(),sprayBuffer.addUpdateRange(0,t*sprayBuffer.stride),sprayBuffer.needsUpdate=!0}function resetSpray(){bonnetSnow.clear(),archSnow.clear(),sprayCount=sprayCarry=sprayClock=prevLoad=plowNoise=0,wheelAcc.fill(0);for(const t of bankStrips)t.carry=0;sprayRandom=rng(seed),beadBudget=48,thumpAt=-9,sprayPoints.visible=!1,sprayGeo.setDrawRange(0,0)}
