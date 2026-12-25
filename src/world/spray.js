const sprayLimits=[480,800,1200],sprayDensity=[.52,.76,1],sprayH=1/120,sprayPool=Array.from({length:sprayLimits[2]},()=>({X:0,Y:0,S:0,vX:0,vY:0,vS:0,x:0,y:0,z:0,age:0,chunk:!1,seed:0,dispersion:0,shed:!1,tyre:!1}));let sprayCount=0,sprayClock=0,sprayCarry=0,beadBudget=0,plowNoise=0,prevLoad=0,thumpAt=-9;const wheelAcc=[0,0,0,0];let sprayRandom=rng(1);const sprayGeo=new T.BufferGeometry,sprayBuffer=new T.InterleavedBuffer(new Float32Array(sprayPool.length*9),9).setUsage(T.DynamicDrawUsage);for(const[t,s,a]of[["position",3,0],["aVel",3,3],["aSeed",1,6],["aFade",1,7],["aCloud",1,8]])sprayGeo.setAttribute(t,new T.InterleavedBufferAttribute(sprayBuffer,s,a));const snowClusters=(()=>{const t=surface(384,384),s=rng(33781);for(let a=0;a<16;a++){const e=48+96*(a%4),c=48+96*Math.floor(a/4);for(let r=0;r<21;r++){const d=tau*s(),n=s()**1.3*35,i=e+cos(d)*n,l=c+sin(d)*n,o=1-n/54;for(let f=0;f<20;f++){const h=s()*tau,p=s()*13*o,u=Math.round(115+139*s());disk(t,i+cos(h)*p,l+sin(h)*p,(.65+s()**2*5)*o,"rgba("+u+","+u+","+u+","+(.36+.62*s())+")")}}for(let r=0;r<80;r++){const d=tau*s(),n=s()*44;disk(t,e+cos(d)*n,c+sin(d)*n,.55+1.6*s(),"rgba(255,255,255,.82)")}}return tex(t)})(),sprayUniforms={lights:{value:lamps},lampPower:uniforms.lampPower,...beamUniforms,clusters:{value:snowClusters},pixels:{value:1},shutter:{value:.006},sizeLimit:{value:128}},sprayMat=new T.ShaderMaterial({uniforms:sprayUniforms,transparent:!0,depthWrite:!1,vertexShader:headlightsGLSL+`
uniform vec3 lights[9];
uniform float lampPower[9];
uniform float pixels,shutter,sizeLimit;
attribute vec3 aVel;attribute float aSeed,aFade,aCloud;
varying float cloud;
varying vec3 tint;varying vec4 shape;varying float phaseSnow;
void main(){
 vec3 p=position;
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
}`}),sprayPoints=new T.Points(sprayGeo,sprayMat);sprayPoints.frustumCulled=!1,sprayPoints.renderOrder=5,scene.add(sprayPoints);function snowProjection(t,s,a,e,c){const r=t.getRenderTarget()?.height??t.domElement.height;c.uniforms.pixels.value=.5*r*a.projectionMatrix.elements[5]}sprayPoints.onBeforeRender=function(t,s,a,e,c){snowProjection(t,s,a,e,c),sprayUniforms.sizeLimit.value=a.userData.mobileMirror?32+16*cfg.preset:128};let sprayCos=1,spraySin=0,sprayOrigin=0;function spraySpawn(t,s,a,e,c,r,d,n=0,i=!1,l=!1){if(sprayCount>=sprayLimits[cfg.preset])return;const o=sprayPool[sprayCount++];o.x=t,o.y=s,o.z=a,o.X=sprayOrigin+sprayCos*t-spraySin*a,o.S=distance-spraySin*t-sprayCos*a,o.Y=chassisHeave+s,o.vX=sprayCos*e-spraySin*r,o.vS=-spraySin*e-sprayCos*r,o.vY=c,o.chunk=d,o.shed=i,o.tyre=l,o.age=0,o.seed=i?(sprayClock*413+sprayCount*23)%254:d?254.5+sprayRandom():sprayRandom()*254,o.dispersion=d?0:n}function throwBank(t){const s=sprayRandom,a=s()<.17,e=t.side||t.crossing&&Math.sign(t.y)||t.bankSide,c=t.side||e*t.y>.5&&s()<.62,r=t.vn;let d=t.y+(s()-.5)*t.width,n=-t.x,i=-e*r*(s()*.36-.085),l=-r*(.105+.32*s()),o=r*(.235+.42*s()),f=.87;c&&(d=e*(halfWidth+.015+.21*s()),t.side?(n+=(s()-.5)*t.width,i=e*r*(.1+.65*s()),l=-forward*.12,o=r*(.35+.46*s()),f=.61):(i=e*r*(s()<.21?.12*s():-.115-.255*s()),l=-r*(.08+.31*s()),o*=.73));const h=min(max(0,f-t.height),t.depth*1.6,o*o/19.62),p=sqrt(max(0,o*o-19.62*h)),u=t.side?0:Math.sign(t.x);spraySpawn(d,t.height+h+.025,n-u*.05,i,p,t.side?l:l*u,a,t.crossing?min(3.6,t.depth*r*.48):0)}function emitSpray(t){const s=sprayDensity[cfg.preset],a=sprayRandom;let e=0,c=0;if(bankLoad){for(const n of bankStrips)if(!(!n.flux||n.vn<1.6))for(c+=n.force*n.y,e+=n.flux,n.carry+=min(530,n.flux*116)*s*t;n.carry>=1;)n.carry--,throwBank(n)}const r=bankLoad/(mass*9.81);if(r>.075&&prevLoad<=.075&&sprayClock-thumpAt>.55){thumpAt=sprayClock;const n=clamp(sqrt(r)*.82+max(0,r-prevLoad)*3,.24,1);snowThump(n,c/(bankLoad*halfWidth)),!ui.reduced&&!reducedMotion.matches&&joltHead(115*n)}prevLoad=r;for(let n=0;n<4;n++){const i=wheels[n],l=i.snow,o=i.loose,f=abs(i.spin)*radius;if(!i.normal||!l&&!o&&!i.dusting||speed+f<1.2)continue;const h=min(1.7,sqrt(i.normal/(i.front?staticFront:staticRear))),p=min(1,abs(i.ratio)+2*abs(i.alpha)),u=110*l*min(speed/8,1.6)+o*min(320,speed*12)+125*p*(l+o)*min(1,(speed+f)/8),m=i.dusting*min(95,3*speed+f)*(1+.65*p),v=h*(u+m);if(e+=h*u/155,wheelAcc[n]+=v*s*t,wheelAcc[n]<1)continue;if(sprayCount>=sprayLimits[cfg.preset]){wheelAcc[n]%=1;continue}const g=distance+i.x*sprayCos-i.y*spraySin,Y=sprayOrigin+i.x*spraySin+i.y*sprayCos-route(g),L=sprayFloor(g,Y)-chassisHeave,w=Math.sign(i.y),S=slip+yawRate*i.x,x=Math.sign(i.spin)||Math.sign(forward);for(;wheelAcc[n]>=1;){wheelAcc[n]--;const k=a()*(u+m)<m,b=k?1:a(),z=b<.055+.13*o+.06*l,P=b>.34,y=min(38,f)*(.08+.21*a()),A=w*(speed*(.045+.21*a())+y*(.19+.29*p))+.54*S,C=(.09*speed+y)*(.6+.4*h)*(k?.75:z?.65:1),M=x*y*(.48+.38*p)+forward*.09+speed*.23*clamp(i.ratio,-1,1),F=P?min(3.6,.083*speed+.16*y+.12*abs(S)):0;spraySpawn(i.y+w*(.14+.09*a()),L+.045,-i.x+x*.14*a(),A,C-i.grade*M,M,z,F,!1,!0)}}const d=clamp(e/10,0,1);plowNoise+=(d-plowNoise)*(1-Math.exp(-t*(d>plowNoise?9:3)))}function sprayContact(t,s,a,e){const c=s-t.x,r=a-t.y,d=e-t.z,n=glassW*5e-4,i=t.z+1.08-lean*(t.y-1.26),l=e+1.08-lean*(a-1.26);if(i<0&&l>=0){const f=-i/(l-i),h=t.x+c*f,p=t.y+r*f;if(abs(h)<=n&&p<=1.26+glassH*cosine*.001)return p>=1.26&&landSpray(t,panes[0],(h+n)*1e3,glassH-(p-1.26)*1e3/cosine,c,-(r+lean*d)*cosine,(l-i)*cosine),!0}const o=Math.sign(t.x);if(abs(t.x)>n&&o*s<=n){const f=(o*n-t.x)/c,h=t.y+r*f,p=t.z+d*f,u=i+(l-i)*f;if(h<=1.716&&u>=0&&p<=1.32){const m=panes[o<0?1:2],v=(h-1.39)*1e3,g=m.w/sideSpan(v);return v>=doorFrame.sill&&v<=doorFrame.header&&p*1e3<doorFrame.post&&landSpray(t,m,u*1e3*g,sideTop-v,g*d,-r,abs(c)),!0}}return abs(s)>.87||abs(e)>halfLength?!1:e<-1.08?bonnetSnow.contact(t,s,a,e):e>1.32?a<1.18:abs(s)<=n&&l>=0&&a<1.731}function landSpray(t,s,a,e,c,r,d){if(t.shed){!s.side&&e>0&&e<s.h&&a>0&&a<s.w&&windscreenSnow.deposit(s,a,e,7+t.seed%7,c,r,.21);return}if(beadBudget<1||beads.length>=beadLimit||a<0||a>=s.w||e<0||e>=s.h)return;beadBudget--;const n=d/sprayH,i=s===panes[0]&&t.dispersion>0?min(1,t.dispersion*.35)*min(1,n/12):0,l=(t.chunk?24:8)+sprayRandom()**1.6*17+min(11,n*.68)+i*58,o=(t.chunk?1.95:.52+.8*i)*(.52+.48*min(1,n/9));windscreenSnow.deposit(s,a,e,min(58,l*.83),c,r,o/sprayDensity[cfg.preset]),carAudio?.spray(s.side||2*a/s.w-1,min(1,l/68*min(1,n/7))),addBead(s,a,e,l,.91+.09*sprayRandom(),clamp(c*22/sprayH,-280,280),clamp(r*22/sprayH,-280,280),!0,i)}function sprayArc(t){const s=Math.exp(-t*sprayH);return{decay:s,k:(1-s)/t,terminal:9.81/t}}const powderArc=sprayArc(3.6),chunkArc=sprayArc(1.65);function trackSpray(){const t=.57*snowAir.x,s=.57*snowAir.s;for(let a=sprayCount-1;a>=0;a--){const e=sprayPool[a],{decay:c,k:r,terminal:d}=e.chunk?chunkArc:powderArc;e.X+=t*sprayH+(e.vX-t)*r,e.S+=s*sprayH+(e.vS-s)*r,e.Y+=(e.vY+d)*r-d*sprayH,e.vX=t+(e.vX-t)*c,e.vS=s+(e.vS-s)*c,e.vY=(e.vY+d)*c-d,e.age+=sprayH;const n=e.X-sprayOrigin,i=distance-e.S,l=sprayCos*n+spraySin*i,o=-spraySin*n+sprayCos*i,f=e.Y-chassisHeave,h=e.X-route(e.S),p=e.age>1.5||l*l+o*o>256,u=p?-1/0:sprayFloor(e.S,h);e.Y<=u&&e.tyre&&e.chunk&&e.vY<-1.2&&u-e.Y<.09?(e.chunk=!1,e.seed=(e.seed-254.5)*254,e.dispersion=1.6,e.age=sprayH,e.vX*=.42,e.vS*=.42,e.vY=min(1.1,-.28*e.vY),e.Y=u+.015,e.x=l,e.y=e.Y-chassisHeave,e.z=o):p||e.Y<=u||sprayContact(e,l,f,o)?(sprayPool[a]=sprayPool[--sprayCount],sprayPool[sprayCount]=e):(e.x=l,e.y=f,e.z=o)}}function advanceSpray(t){for(sprayCarry+=t;sprayCarry>=sprayH;)sprayClock+=sprayH,sprayCarry-=sprayH,sprayCount=min(sprayCount,sprayLimits[cfg.preset]),sprayOrigin=route(distance)+offset,sprayCos=cos(yaw),spraySin=sin(yaw),beadBudget=min(beadBudget+sprayH*290,48),sprayCount&&trackSpray(),mode==="drive"&&(emitSpray(sprayH),archSnow.step(),bonnetSnow.advance())}function sprayStep(){if(sprayPoints.visible=sprayCount>0,sprayGeo.setDrawRange(0,sprayCount),!sprayCount)return;sprayUniforms.shutter.value=profiles[cfg.imageMode].exposure;const t=sprayBuffer.array,s=mode==="drive";for(let a=0;a<sprayCount;a++){const e=sprayPool[a],c=a*sprayBuffer.stride;t[c]=e.x+.258,t[c+1]=e.y,t[c+2]=e.z,t[c+3]=sprayCos*e.vX-spraySin*e.vS-(s?slip-yawRate*e.z:0),t[c+4]=e.vY-(s?heaveRate:0),t[c+5]=-spraySin*e.vX-sprayCos*e.vS+(s?forward-yawRate*e.x:0),t[c+6]=e.seed,t[c+7]=min(1,e.age*40,(1.5-e.age)*3),t[c+8]=e.shed?-1:e.dispersion?.11+e.dispersion*e.age:0}sprayBuffer.clearUpdateRanges(),sprayBuffer.addUpdateRange(0,sprayCount*sprayBuffer.stride),sprayBuffer.needsUpdate=!0}function resetSpray(){bonnetSnow.clear(),archSnow.clear(),sprayCount=sprayCarry=sprayClock=prevLoad=plowNoise=0,wheelAcc.fill(0);for(const t of bankStrips)t.carry=0;sprayRandom=rng(seed),beadBudget=48,thumpAt=-9,sprayPoints.visible=!1,sprayGeo.setDrawRange(0,0)}
