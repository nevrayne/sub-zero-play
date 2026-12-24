const sprayLimits=[480,800,1200],sprayDensity=[.52,.76,1],sprayH=1/120,sprayPool=Array.from({length:sprayLimits[2]},()=>({X:0,Y:0,S:0,vX:0,vY:0,vS:0,x:0,y:0,z:0,age:0,chunk:!1,seed:0,dispersion:0,shed:!1}));let sprayCount=0,sprayClock=0,sprayCarry=0,beadBudget=0,plowNoise=0,prevLoad=0,thumpAt=-9;const wheelAcc=[0,0,0,0];let sprayRandom=rng(1);const sprayGeo=new T.BufferGeometry,sprayBuffer=new T.InterleavedBuffer(new Float32Array(sprayPool.length*9),9).setUsage(T.DynamicDrawUsage);for(const[e,a,n]of[["position",3,0],["aVel",3,3],["aSeed",1,6],["aFade",1,7],["aCloud",1,8]])sprayGeo.setAttribute(e,new T.InterleavedBufferAttribute(sprayBuffer,a,n));const snowClusters=(()=>{const e=surface(384,384),a=rng(33781);for(let n=0;n<16;n++){const t=48+96*(n%4),c=48+96*Math.floor(n/4);for(let r=0;r<21;r++){const l=tau*a(),s=a()**1.3*35,i=t+cos(l)*s,o=c+sin(l)*s,d=1-s/54;for(let p=0;p<20;p++){const f=a()*tau,h=a()*13*d,u=Math.round(115+139*a());disk(e,i+cos(f)*h,o+sin(f)*h,(.65+a()**2*5)*d,"rgba("+u+","+u+","+u+","+(.36+.62*a())+")")}}for(let r=0;r<80;r++){const l=tau*a(),s=a()*44;disk(e,t+cos(l)*s,c+sin(l)*s,.55+1.6*a(),"rgba(255,255,255,.82)")}}return tex(e)})(),sprayUniforms={lights:{value:lamps},lampPower:uniforms.lampPower,...beamUniforms,clusters:{value:snowClusters},pixels:{value:1},shutter:{value:.006}},sprayMat=new T.ShaderMaterial({uniforms:sprayUniforms,transparent:!0,depthWrite:!1,vertexShader:headlightsGLSL+`
uniform vec3 lights[9];
uniform float lampPower[9];
uniform float pixels,shutter;
attribute vec3 aVel;attribute float aSeed,aFade,aCloud;
varying float cloud;
varying vec3 tint;varying vec4 shape;varying float phaseSnow;
void main(){
 vec3 p=position;
 vec4 q=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*q;
 float depth=max(.2,-q.z),dist=length(p);
 float fade=aFade*(1.-smoothstep(10.,16.,dist));
 vec3 beam=headlampLight(p)*(1.+.42*(1.-smoothstep(2.,11.,dist)));
 vec3 light=vec3(.12,.15,.2)+beam;
 light=sqrt(light*light+.63*signals(p,vec3(0.),vec3(0.),0.,1.));
 for(int i=0;i<9;i++){
  vec3 delta=lights[i]-p;
  light=sqrt(light*light+streetTint(streetAxes[i])*.48*streetFlux(delta,lampPower[i],streetAxes[i]));
 }
 float chunk=step(254.,aSeed);
 float big=mix(fract(aSeed*.61803),.78+.22*fract(aSeed*3.71),chunk);
 float diam=clamp(pixels*(.008+.044*big)*(1.+.65*chunk)/depth,1.6,52.);
 if(aCloud<0.)diam*=.43;
 // Fine grains expand into a translucent wake as the clumps separate.
 cloud=aCloud;
 if(cloud>0.)diam=clamp(pixels*cloud/depth,3.,128.);
 vec3 vv=mat3(viewMatrix)*aVel;
 vec2 flow=(vv.xy+q.xy*vv.z/depth)*pixels/depth*shutter;
 float trail=min(length(flow)*.26,diam*.48);
 gl_PointSize=diam+trail;
 shape=vec4(normalize(flow+vec2(1e-4)),1.+trail/diam,fade*(.62+.38*big));
 phaseSnow=floor(fract(aSeed*7.31)*16.);tint=light;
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
  float density=(1.-smoothstep(.06,1.,r))*(.105+.54*fleck.a);
  gl_FragColor=vec4(tint,density*shape.w/(1.+2.8*cloud*cloud));
  return;
 }
 gl_FragColor=vec4(tint*(.61+.56*fleck.r),fleck.a*shape.w/sqrt(shape.z));
}`}),sprayPoints=new T.Points(sprayGeo,sprayMat);sprayPoints.frustumCulled=!1,sprayPoints.renderOrder=5,scene.add(sprayPoints);function snowProjection(e,a,n,t,c){const r=e.getRenderTarget()?.height??e.domElement.height;c.uniforms.pixels.value=.5*r*n.projectionMatrix.elements[5]}sprayPoints.onBeforeRender=snowProjection;let sprayCos=1,spraySin=0,sprayOrigin=0;function spraySpawn(e,a,n,t,c,r,l,s=0,i=!1){if(sprayCount>=sprayLimits[cfg.preset])return;const o=sprayPool[sprayCount++];o.x=e,o.y=a,o.z=n,o.X=sprayOrigin+sprayCos*e-spraySin*n,o.S=distance-spraySin*e-sprayCos*n,o.Y=chassisHeave+a,o.vX=sprayCos*t-spraySin*r,o.vS=-spraySin*t-sprayCos*r,o.vY=c,o.chunk=l,o.shed=i,o.age=0,o.seed=i?(sprayClock*413+sprayCount*23)%254:l?254.5+sprayRandom():sprayRandom()*254,o.dispersion=l?0:s}function throwBank(e){const a=sprayRandom,n=a()<.17,t=e.side||e.crossing&&Math.sign(e.y)||e.bankSide,c=e.side||t*e.y>.5&&a()<.62,r=e.vn;let l=e.y+(a()-.5)*e.width,s=-e.x,i=-t*r*(a()*.36-.085),o=-r*(.105+.32*a()),d=r*(.235+.42*a()),p=.87;c&&(l=t*(halfWidth+.015+.21*a()),e.side?(s+=(a()-.5)*e.width,i=t*r*(.1+.65*a()),o=-forward*.12,d=r*(.35+.46*a()),p=.61):(i=t*r*(a()<.21?.12*a():-.115-.255*a()),o=-r*(.08+.31*a()),d*=.73));const f=min(max(0,p-e.height),e.depth*1.6,d*d/19.62),h=sqrt(max(0,d*d-19.62*f)),u=e.side?0:Math.sign(e.x);spraySpawn(l,e.height+f+.025,s-u*.05,i,h,e.side?o:o*u,n,e.crossing?min(3.6,e.depth*r*.48):0)}function emitSpray(e){const a=sprayDensity[cfg.preset],n=sprayRandom;let t=0,c=0;if(bankLoad){for(const s of bankStrips)if(!(!s.flux||s.vn<1.6))for(c+=s.force*s.y,t+=s.flux,s.carry+=min(530,s.flux*116)*a*e;s.carry>=1;)s.carry--,throwBank(s)}const r=bankLoad/(mass*9.81);if(r>.075&&prevLoad<=.075&&sprayClock-thumpAt>.55){thumpAt=sprayClock;const s=clamp(sqrt(r)*.82+max(0,r-prevLoad)*3,.24,1);snowThump(s,c/(bankLoad*halfWidth)),!ui.reduced&&!reducedMotion.matches&&joltHead(115*s)}prevLoad=r;for(let s=0;s<4;s++){const i=wheels[s],o=i.snow,d=i.loose,p=abs(i.spin)*radius;if(!i.normal||!o&&!d||speed+p<1.2)continue;const f=min(1.7,sqrt(i.normal/(i.front?staticFront:staticRear))),h=min(1,abs(i.ratio)+2*abs(i.alpha)),u=f*(110*o*min(speed/8,1.6)+d*min(320,speed*12)+125*h*(o+d)*min(1,(speed+p)/8));if(t+=u/155,wheelAcc[s]+=u*a*e,wheelAcc[s]<1)continue;const m=distance+i.x*sprayCos-i.y*spraySin,v=sprayOrigin+i.x*spraySin+i.y*sprayCos-route(m),g=roadHeight(m)-chassisHeave+terrain(m,v)+powderDepth(m,v);for(;wheelAcc[s]>=1;){wheelAcc[s]--;const w=Math.sign(i.y),x=n()<.04+.12*d+.06*o,y=min(38,p)*(.08+.21*n()),k=w*(speed*(.05+.19*n())+y*.22)+.38*(slip+yawRate*i.x),b=(.09*speed+y)*(.6+.4*f)*(x?.68:1),S=Math.sign(forward)*(.42*y+speed*.09)+speed*.23*clamp(i.ratio,-1,1);spraySpawn(i.y+w*(.14+.09*n()),g+.045,-i.x+.14*n(),k,b-i.grade*S,S,x,min(3,.065*speed+.12*y))}}const l=clamp(t/10,0,1);plowNoise+=(l-plowNoise)*(1-Math.exp(-e*(l>plowNoise?9:3)))}function sprayContact(e,a,n,t){const c=a-e.x,r=n-e.y,l=t-e.z,s=glassW*5e-4,i=e.z+1.08-lean*(e.y-1.26),o=t+1.08-lean*(n-1.26);if(i<0&&o>=0){const p=-i/(o-i),f=e.x+c*p,h=e.y+r*p;if(abs(f)<=s&&h<=1.26+glassH*cosine*.001)return h>=1.26&&landSpray(e,panes[0],(f+s)*1e3,glassH-(h-1.26)*1e3/cosine,c,-(r+lean*l)*cosine,(o-i)*cosine),!0}const d=Math.sign(e.x);if(abs(e.x)>s&&d*a<=s){const p=(d*s-e.x)/c,f=e.y+r*p,h=e.z+l*p,u=i+(o-i)*p;if(f<=1.716&&u>=0&&h<=1.32){const m=panes[d<0?1:2],v=(f-1.39)*1e3,g=m.w/sideSpan(v);return v>=doorFrame.sill&&v<=doorFrame.header&&h*1e3<doorFrame.post&&landSpray(e,m,u*1e3*g,sideTop-v,g*l,-r,abs(c)),!0}}return abs(a)>.87||abs(t)>halfLength?!1:t<-1.08?bonnetSnow.contact(e,a,n,t):t>1.32?n<1.18:abs(a)<=s&&o>=0&&n<1.731}function landSpray(e,a,n,t,c,r,l){if(e.shed||beadBudget<1||beads.length>=beadLimit||n<0||n>=a.w||t<0||t>=a.h)return;beadBudget--;const s=l/sprayH,i=a===panes[0]&&e.dispersion>0?min(1,e.dispersion*.35)*min(1,s/12):0,o=(e.chunk?24:8)+sprayRandom()**1.6*17+min(11,s*.68)+i*58;carAudio?.spray(a.side||2*n/a.w-1,min(1,o/68*min(1,s/7))),addBead(a,n,t,o,.91+.09*sprayRandom(),clamp(c*22/sprayH,-280,280),clamp(r*22/sprayH,-280,280),!0,i)}function sprayArc(e){const a=Math.exp(-e*sprayH);return{decay:a,k:(1-a)/e,terminal:9.81/e}}const powderArc=sprayArc(3.6),chunkArc=sprayArc(1.65);function trackSpray(){const e=.57*snowAir.x,a=.57*snowAir.s;for(let n=sprayCount-1;n>=0;n--){const t=sprayPool[n],{decay:c,k:r,terminal:l}=t.chunk?chunkArc:powderArc;t.X+=e*sprayH+(t.vX-e)*r,t.S+=a*sprayH+(t.vS-a)*r,t.Y+=(t.vY+l)*r-l*sprayH,t.vX=e+(t.vX-e)*c,t.vS=a+(t.vS-a)*c,t.vY=(t.vY+l)*c-l,t.age+=sprayH;const s=t.X-sprayOrigin,i=distance-t.S,o=sprayCos*s+spraySin*i,d=-spraySin*s+sprayCos*i,p=t.Y-chassisHeave,f=t.X-route(t.S);t.age>1.5||o*o+d*d>256||t.Y<=roadHeight(t.S)+terrain(t.S,f)+powderDepth(t.S,f)||sprayContact(t,o,p,d)?(sprayPool[n]=sprayPool[--sprayCount],sprayPool[sprayCount]=t):(t.x=o,t.y=p,t.z=d)}}function advanceSpray(e){for(sprayCarry+=e;sprayCarry>=sprayH;)sprayClock+=sprayH,sprayCarry-=sprayH,sprayCount=min(sprayCount,sprayLimits[cfg.preset]),sprayOrigin=route(distance)+offset,sprayCos=cos(yaw),spraySin=sin(yaw),beadBudget=min(beadBudget+sprayH*290,48),sprayCount&&trackSpray(),mode==="drive"&&(emitSpray(sprayH),bonnetSnow.advance())}function sprayStep(){if(sprayPoints.visible=sprayCount>0,sprayGeo.setDrawRange(0,sprayCount),!sprayCount)return;sprayUniforms.shutter.value=profiles[cfg.imageMode].exposure;const e=sprayBuffer.array,a=mode==="drive";for(let n=0;n<sprayCount;n++){const t=sprayPool[n],c=n*sprayBuffer.stride;e[c]=t.x+.258,e[c+1]=t.y,e[c+2]=t.z,e[c+3]=sprayCos*t.vX-spraySin*t.vS-(a?slip-yawRate*t.z:0),e[c+4]=t.vY-(a?heaveRate:0),e[c+5]=-spraySin*t.vX-sprayCos*t.vS+(a?forward-yawRate*t.x:0),e[c+6]=t.seed,e[c+7]=min(1,t.age*40,(1.5-t.age)*3),e[c+8]=t.shed?-1:t.dispersion?.11+t.dispersion*t.age:0}sprayBuffer.clearUpdateRanges(),sprayBuffer.addUpdateRange(0,sprayCount*sprayBuffer.stride),sprayBuffer.needsUpdate=!0}function resetSpray(){bonnetSnow.clear(),sprayCount=sprayCarry=sprayClock=prevLoad=plowNoise=0,wheelAcc.fill(0);for(const e of bankStrips)e.carry=0;sprayRandom=rng(seed),beadBudget=48,thumpAt=-9,sprayPoints.visible=!1,sprayGeo.setDrawRange(0,0)}
