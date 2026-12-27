const glassW=1564,glassH=650,glassLeft=-524,lean=.95,cosine=1/Math.hypot(1,.95),atlas=surface(1600,1120),frost=surface(1600,1120),film=surface(1600,1120),liquid=tex(atlas);liquid.minFilter=T.LinearFilter,liquid.generateMipmaps=!1,liquid.flipY=!1;const panes=[{x:0,y:0,w:1564,h:650,side:0},{x:0,y:658,w:790,h:452,side:-1},{x:800,y:658,w:790,h:452,side:1}],sideRear=doorFrame.post+34,sideTop=doorFrame.sill-26+panes[1].h;function sideSpan(e){return sideRear+1066.5-.95*e}const glassFrame=new T.Group;glassFrame.rotation.x=Math.atan(.95),glassFrame.position.set(0,-130,-1190),interior.add(glassFrame);const blades=buildWipers(glassFrame);let lastWipePhase=0;const flakeStamps=Array.from({length:8},(e,r)=>{let a=surface(48,48),o=rng(4113+r);for(let i=0;i<33;i++){let t=o()*tau,n=o()*15;disk(a,24+cos(t)*n,24+sin(t)*n,1+o()*6,"rgba(255,0,0,"+(.32+.56*o())+")")}return a.canvas}),patchStamps=Array.from({length:8},(e,r)=>{const a=surface(96,96),o=rng(5932+r),i=o()*tau;for(let t=0;t<23;t++){const n=o()*tau,l=32*o()**.83,f=1-.43*l/32,c=48+l*(cos(n)*cos(i)-.68*sin(n)*sin(i)),h=48+l*(cos(n)*sin(i)+.68*sin(n)*cos(i));for(let g=0;g<20;g++){const k=o()*tau,b=o()*14*f;disk(a,c+cos(k)*b,h+sin(k)*b,f*(.55+5*o()**2),"rgba("+Math.round(148+107*o())+",0,0,"+(.41+.58*o())+")")}}for(let t=0;t<108;t++){const n=o()*tau,l=20+25*o();disk(a,48+l*cos(n),48+l*sin(n),.7+1.9*o()**2,"rgba(255,0,0,.79)")}return a.canvas}),bead=surface(64,64),profileDrop=bead.createRadialGradient(32,32,0,32,32,32);for(let e=0;e<=16;e++)profileDrop.addColorStop(e/16,"rgb(0,"+Math.round(251*sqrt(1-(e/16)**2))+",0)");disk(bead,32,32,32,profileDrop);const beadLimit=1450,beads=[],buckets=new Int16Array(7e3),nextDrop=new Int16Array(beadLimit),freeBeads=Array.from({length:beadLimit},()=>({}));function clearBeads(e=!1){for(const a of blades)a.water=0;let r=0;for(const a of beads)e&&a.p.side?beads[r++]=a:freeBeads.push(a);beads.length=r}function joinWater(e,r){for(let a=-100;a<=100;a+=100)for(let o=-1;o<=1;o++)for(let i=buckets[r+a+o];i>=0;i=nextDrop[i]){const t=beads[i];if(t.p!==e.p||(t.x-e.x)**2+(t.y-e.y)**2>((t.r+e.r)*.83)**2)continue;const n=t.r**3+e.r**3;if(n>512)continue;const l=e.r**3/n;return t.vx+=(e.vx-t.vx)*l,t.vy+=(e.vy-t.vy)*l,t.snow+=(e.snow-t.snow)*l,t.r=Math.cbrt(n),t.x+=(e.x-t.x)*l,t.y+=(e.y-t.y)*l,t.pin=Math.max(.56,Math.min(t.pin,e.pin)*.92),!0}return!1}let glassElapsed=0,fadeTime=0,weatherTime=0,heater=0,fromAir=0,snowWind=0;const waveStamp=surface(96,96);let condensate=0,innerRime=0;{const e=rng(71402);for(let r=0;r<36;r++){const a=tau*e(),o=32*sqrt(e());waveStamp.globalAlpha=.16+.5*e(),glow(waveStamp,48+o*cos(a),48+o*sin(a),6+10*e(),"red")}waveStamp.globalAlpha=1}function addBead(e,r,a,o,i,t=0,n=0,l=!1,f=0){const c=freeBeads.pop()||{};c.p=e,c.x=r,c.y=a,c.r=o,c.snow=i,c.vx=t,c.vy=n,c.patch=l,c.wave=f,c.age=0,c.pin=.7+.65*random(),c.noise=random()*tau,c.stamp=Math.floor(random()*8),beads.push(c)}function clearWeather(){windscreenSnow.clear(),snowWind=0,condensate=.53,innerRime=.42,frost.clearRect(0,0,1600,1120),glassElapsed=0,fadeTime=weatherTime=heater=fromAir=0,clearBeads(),film.clearRect(0,0,1600,1120),lastWipePhase=wipeWait=brushSpeed=0;for(let e of blades)e.angle=e.low=e.high=e.pivot.rotation.z=e.park;for(let e of panes){for(let r=0;r<(e.side?105:248);r++)addBead(e,random()*e.w,random()*e.h,1+random()**2*4.8,random()>.6?1:0);for(let r=0;r<(e.side?3600:7400);r++){let a=random()*e.w,o=random()*e.h;r%3===0?a=(random()<.5?0:e.w)+(random()-.5)*95:o=(random()<.5?0:e.h)+(random()-.5)*118,!(a<0||o<0||a>=e.w||o>=e.h)&&disk(frost,a+e.x,o+e.y,random()**3*3+.4,"rgba(255,0,60,"+random()*.64+")")}}}function crossed(e,r,a,o){if(e.low===e.high)return!1;const i=r-e.x,t=e.y-a,n=Math.hypot(i,t);if(n<Math.hypot(e.inner,e.lift)-o||n>Math.hypot(e.outer,e.lift)+o)return!1;const l=clamp(Math.atan2(t,i)-Math.asin(min(1,e.lift/n)),e.low,e.high),f=i*cos(l)+t*sin(l),c=t*cos(l)-i*sin(l)-e.lift;return(f-clamp(f,e.inner,e.outer))**2+c**2<=o*o}function bladeProfile(e){const r=rng(7281+e.x),a=Math.hypot(e.inner,e.lift),o=Math.hypot(e.outer,e.lift),i=film.createRadialGradient(0,0,a,0,0,o);function t(n,l,f){const c=n/(o-a),h=.56+.36*(2*c-1)**2+.09*cos(18*c+.42*e.x);i.addColorStop(c,"rgba(0,"+l+",255,"+f*h+")")}t(0,40,.64);for(let n=5;n<o-a-4;n+=6+r()*19){const l=.65+r()**2*2.7;t(n-l,0,.16+.15*r()),t(n,l>2?54:0,.48+.32*r()),t(n+l,0,.18+.18*r())}return t(o-a,68,.76),i}function dryFilm(e,r){film.save(),film.globalCompositeOperation="destination-out",film.fillStyle="rgba(0,0,0,"+(1-Math.exp(-e*.9))+")",film.fillRect(0,650,1600,470),film.translate(735,650),film.scale(585,435);const a=film.createRadialGradient(0,0,0,0,0,2);for(let o=0;o<=6;o++){const i=.96+r*(.56+2.55*Math.exp(-o*o/9));a.addColorStop(o/6,"rgba(0,0,0,"+(1-Math.exp(-e*i))+")")}film.fillStyle=a,film.fillRect(-735/585,-650/435,1564/585,650/435),film.restore()}function sweepFilm(e){const r=e.low-.002,a=e.high+.002;function o(t,n,l=!1){const f=Math.atan2(e.lift,n);t.arc(0,0,Math.hypot(n,e.lift),f+(l?a:r),f+(l?r:a),l)}const i=new Path2D;o(i,e.outer),o(i,e.inner,!0),i.closePath();for(const t of[frost,film]){if(t.save(),t.beginPath(),t.rect(0,0,1564,650),t.clip(),t.translate(e.x,e.y),t.scale(1,-1),t.globalCompositeOperation="destination-out",t.fillStyle="#000",t.globalAlpha=1-.48*bladeWear.gap,t.fill(i),t.globalAlpha=1,t===frost||e.water<.03){t.restore();continue}t.globalCompositeOperation="source-over";const n=.84+.14*sin(23*e.angle+.58*weatherTime)+.1*bladeWear.chatter;t.globalAlpha=clamp(sqrt(e.water)*n,0,1),t.fillStyle=e.profile??=bladeProfile(e),t.fill(i),bladeWear.gap&&(t.clip(i),bladeWear.streaks(t,e,o)),t.restore()}}function advanceWeather(e){weatherTime+=e,heater=mode==="drive"?glassSnow.warmth():1-Math.exp(-weatherTime/14);const r=winterAt(distance).white;snowWind=-.64*snowAir.dx;const a=.24*min(1,speed/28)+.46*r;condensate+=(.72+.35*a-.54*heater-condensate)*(1-Math.exp(-e/6)),innerRime+=(.58+.58*a-.47*heater-innerRime)*(1-Math.exp(-e/12)),fadeTime+=e,fadeTime>=.11-.04*heater&&(dryFilm(fadeTime,heater),fadeTime=0);const o=wiperDrive.stroke(wipePhase),i=wipePhase<lastWipePhase,t=lastWipePhase<wiperDrive.turn&&wipePhase>=wiperDrive.turn;for(const d of blades){const s=d.park+d.range*o;d.low=i?d.park:min(d.angle,s),d.high=t?d.park+d.range:max(d.angle,s),d.angle=s,d.pivot.rotation.z=s+bladeWear.chatter*min(1,brushSpeed)*1.5/d.outer,d.water*=Math.exp(-e*(.88+.72*heater)-.32*(d.high-d.low))}lastWipePhase=wipePhase;const n=mode==="drive",l=snowAir.across-(n?slip:0),f=(n?forward:0)-snowAir.along,c=Math.hypot(f,l),h=c*c,g=1-Math.exp(-e*6.4),k=n?corner*6+slip*4:0,b=n?accel:0,z=n?clamp(bounce*1580+pitchRate*31,-43,43):0,H=n?clamp(rollRate*38,-28,28):0,q=blades[0].low!==blades[0].high,j=.64*smoothSnow((f-2)/25),G=snowAir.rate,L=max(0,12+3.6*f)*(1-j),D=3+2.7*abs(l);for(fromAir+=e*(L+D)*(.42+1.52*G)*canopyExposure();fromAir>=1;){fromAir--;const d=random()*(L+D)<L?panes[0]:panes[random()*D<1.5+2.7*max(0,l)?1:2];beads.length<beadLimit-220&&addBead(d,random()*d.w,random()*d.h,1.2+random()**2*(5.6+2.3*G),1)}buckets.fill(-1);let M=0;for(let d=0;d<beads.length;d++){let s=beads[d],{p:m,x:u,y:x,r:w}=s;if(w<=.57){freeBeads.push(s);continue}const $=min(u,m.w-u,x),B=m.side?0:Math.exp(-(((u-735)/688)**2+((m.h-x)/424)**2)),I=m.side?.072+.098*heater:(.21+.62*B+heater*(.37+1.04*B))*(.44+.56*min(1,$/76)),U=min(s.snow,e*I*(4.6/(min(w,13)+1))/(1+c*.009));s.snow-=U,s.r-=U*w*(s.patch?1.8:.29),s.age+=e;let F=1-s.snow,p;if(q&&!m.side&&(crossed(blades[0],u,x,w+3)?p=blades[0]:crossed(blades[1],u,x,w+3)&&(p=blades[1])),p&&bladeWear.gap){const v=sqrt(max(0,(u-p.x)**2+(p.y-x)**2-p.lift*p.lift));bladeWear.leak(p,v)>s.noise/tau&&(s.r*=.93,s.snow*=.86,p=null)}if(p){if(p.water=min(1,p.water+min(1,w*w/95)*(1-s.snow*(.78-.43*heater))),random()<.33){const v=t||i,y=v?t?p.high:p.low:p.angle,O=Math.hypot(u-p.x,p.y-x),E=v?sqrt(max(0,O*O-p.lift*p.lift)):p.outer+3+random()*11,_=p.lift+(v?(t?1:-1)*(3+random()*6):0),A=p.x+E*cos(y)-_*sin(y),P=p.y-E*sin(y)-_*cos(y),N=min(7,w*.76,A,1564-A,P,650-P);N>0&&disk(film,A,P,N,s.snow>.4?"rgba(246,30,50,.62)":"rgba(0,174,255,.37)")}freeBeads.push(s);continue}let V=sin(s.noise+weatherTime*1.3),R=m.side?c*f*.22:(u/775-1)*h*.17+l*c*.18-k,W=m.side?72+b*.6:76-.207*h+V*13-b*2;R+=H+V*z*.2,W+=z;const K=76*s.pin*(1-.005*abs(z));let S=clamp((Math.hypot(R,W)*w-K)/140,0,1)*F*F;if(s.snow>0){const v=m.side?f*f:.48*f*f+l*l,y=max(0,v-60*s.pin)*(s.patch?38e-5:.0024);S=max(S,min(1,y)*s.snow),s.r*=Math.exp(-e*y*s.snow)}if(s.vx+=((R+V*14)*S-s.vx)*g,s.vy+=((W+cos(s.noise)*6)*S-s.vy)*g,s.x+=s.vx*e,s.y+=s.vy*e,m.side&&(s.x+=(m.w-u)*.95*(s.y-x)/sideSpan(sideTop-s.y)),s.x<0||s.x>=m.w||s.y<0||s.y>=m.h||s.age>42){freeBeads.push(s);continue}let C=Math.hypot(u-s.x,x-s.y);if(C>.06&&s.r>1.3&&(film.lineWidth=min(3.2,s.r*.52),film.strokeStyle="rgba(0,80,255,.27)",film.beginPath(),film.moveTo(m.x+u,m.y+x),film.lineTo(m.x+s.x,m.y+s.y),film.stroke()),s.r-=e*(.045+I*.097)*F+C*.0017,s.snow<.3&&s.r<=8&&M<beadLimit){const v=Math.floor((s.x+m.x)/16)+100*Math.floor((s.y+m.y)/16);if(joinWater(s,v)){freeBeads.push(s);continue}nextDrop[M]=buckets[v],buckets[v]=M}beads[M++]=s}if(beads.length=M,q)for(const d of blades)d.high>d.low&&sweepFilm(d)}function paintGlass(e){if(mode==="drive"||mode==="ready"||mode==="impact"&&e>0){if(glassElapsed+=e,glassElapsed<1/[24,40,60][cfg.preset]&&weatherTime>0&&!wipePhase&&blades[0].angle===blades[0].park)return;advanceWeather(glassElapsed),glassElapsed=0}let r=atlas;r.globalCompositeOperation="source-over",r.fillStyle="black",r.fillRect(0,0,1600,1120),r.drawImage(frost.canvas,0,0),r.drawImage(film.canvas,0,0),r.globalCompositeOperation="lighter",windscreenSnow.paint(r);for(let a of beads){let{p:o,r:i,snow:t}=a,n=o.x+a.x,l=o.y+a.y;const f=min(a.x,a.y,o.w-a.x,o.h-a.y)<i*(a.wave?3.5:1.7);if(f&&(r.save(),r.beginPath(),r.rect(o.x,o.y,o.w,o.h),r.clip()),a.wave&&a.age<.95){const c=i*2.7;r.globalAlpha=a.wave*.58*(1-smoothSnow((a.age-.08)/.7)),r.drawImage(waveStamp.canvas,n-c,l-c,2*c,2*c)}if(t>.01&&(r.globalAlpha=a.patch?.74*t:t,r.drawImage((a.patch?patchStamps:flakeStamps)[a.stamp],n-i,l-i,2*i,2*i)),t<.97){r.globalAlpha=1-t;const c=1+min(.68,(abs(a.vx)+abs(a.vy))*.0028);let h=min(i,8)*c,g=min(i,8)/c;c>1.08?(r.save(),r.translate(n,l),r.rotate(Math.atan2(a.vy,a.vx)),r.drawImage(bead.canvas,-h,-g,h*2,g*2),r.restore()):r.drawImage(bead.canvas,n-h,l-g,h*2,g*2)}f&&r.restore()}r.globalAlpha=1,liquid.needsUpdate=!0}const glassOptics=`
 // Side hits in cabin millimetres. Use the same trapezoid for the visible
 // film and for light passing through it into the cabin.
 const float doorRear=${sideRear.toFixed(1)};
 float doorSpan(float y){return doorRear+1066.5-.95*y;}
 vec2 sideFilm(vec3 q){
  return vec2(790.*(1.-(doorRear-q.z)/doorSpan(q.y)),${sideTop.toFixed(1)}-q.y);
 }
 float sideBorder(vec3 q){
  float post=${doorFrame.post.toFixed(1)}-q.z;
  float roof=${doorFrame.header.toFixed(1)}-26.*smoothstep(220.,600.,-q.z);
  float front=(q.z+1066.5-.95*q.y-55.)*.725;
  return min(min(post,front),min(roof-q.y,q.y-(${doorFrame.sill.toFixed(1)})));
 }
 // Return reflected and transmitted energy plus the back-surface fraction
 // of the reflection. The two polarisations make independent round trips.
 vec3 paneFlux(float cosine,float normalPass){
  float c=clamp(cosine,0.,1.);
  float k=sqrt(1.52*1.52-1.+c*c);
  vec2 r=vec2((c-k)/(c+k),(2.3104*c-k)/(2.3104*c+k));
  r*=r;
  float a=pow(normalPass,1.52/k);
  vec2 through=(1.-r)*(1.-r)*a/max(vec2(.000001),1.-r*r*a*a);
  float back=.5*dot(through,r*a);
  float total=.5*(r.x+r.y)+back;
  return vec3(total,.5*(through.x+through.y),back/max(.000001,total));
 }
 float glassReflectance(float cosine){return paneFlux(cosine,1.).x;}
 // Trace outwards. A dry, parallel pane restores the incident direction
 // but displaces its origin. All lengths here are in metres.
 vec3 glassStep(vec3 ray,vec3 outward,float thickness){
  vec3 inside=refract(ray,-outward,1./1.52);
  return inside*(thickness/max(.001,dot(inside,outward)));
 }
 vec3 waterExit(vec3 inside,vec3 pane,vec3 drop,out float reflectivity){
  vec3 water=refract(inside,-pane,1.52/1.333);
  float c=dot(water,drop);
  vec3 exitRay=refract(water,-drop,1.333);
  float k=dot(exitRay,drop);
  if(c<=0.||k<=0.){reflectivity=1.;return vec3(0.);}
  float s=(1.333*c-k)/(1.333*c+k),p=(c-1.333*k)/(c+1.333*k);
  reflectivity=.5*(s*s+p*p);
  return exitRay;
 }`,outside=new T.WebGLRenderTarget(1,1,{depthBuffer:!0,samples:0});outside.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);const lens=new T.ShaderMaterial({defines:touchDisplay?{MOBILE_GLASS:1}:{},uniforms:{...beamUniforms,viewMap:{value:outside.texture},wetness:{value:liquid},basis:{value:new T.Matrix3},origin:{value:eye.position},fov:{value:new T.Vector2},lightPos:{value:new T.Vector4}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:glassOptics+`varying vec2 v;
 uniform sampler2D airMap,viewMap,wetness,frontView,leftView,rightView,marks;uniform float tier,lampBounce;
 uniform sampler2D iceFlowers,windowNoise,hazyView;
 uniform vec3 climate;
 uniform float exhale;
 uniform sampler2D powderGrain;
 uniform sampler2D paneDepth;
 uniform vec4 shutterTravel;
 uniform mat3 basis;uniform vec3 origin;uniform vec4 lightPos;uniform vec2 fov;uniform vec2 lensShift;
 // Project the distance travelled during one exposure at this surface's
 // depth. Integrate symmetrically before reflections, wipers or the cabin.
 vec3 roadExposure(vec2 uv,float depth){
  vec3 center=texture2D(viewMap,uv).rgb;
  if(shutterTravel.w<=0.)return center;
  vec2 ndc=2.*(v+lensShift)-1.;
  float amount=shutterTravel.w*smoothstep(.018,.23,dot(ndc,ndc));
  vec2 stride=.1*(shutterTravel.xy+ndc*shutterTravel.z)/depth;
  vec2 size=vec2(textureSize(viewMap,0));
  float span=length(stride*size);
  if(amount<=0.||span<.12)return center;
  stride*=min(1.,clamp(.00185*size.y,.9,3.)/span);
#ifdef MOBILE_GLASS
  stride*=1.35;
  vec3 sides=textureLod(viewMap,uv-stride,0.).rgb+textureLod(viewMap,uv+stride,0.).rgb;
  return mix(center,.5*sides,.58*amount);
#else
  vec3 inner=textureLod(viewMap,uv-stride,0.).rgb+textureLod(viewMap,uv+stride,0.).rgb;
  vec3 outer=textureLod(viewMap,uv-2.*stride,0.).rgb+textureLod(viewMap,uv+2.*stride,0.).rgb;
  return mix(center,.28*center+.22*inner+.14*outer,amount);
#endif
 }
 void main(){
 vec3 rd=basis*vec3(((v+lensShift)*2.-1.)*fov,-1.);
 float t=(-1066.5-origin.z+.95*origin.y)/min(-.0001,rd.z-.95*rd.y);
 vec3 at=origin+rd*t;
 bool front=abs(at.x-338.)<683.-.237*at.y;
 vec2 px=vec2(at.x+524.,650.-(at.y+130.)*1.37931);
 vec3 ray=normalize(rd);
 vec3 outward=front?normalize(vec3(0.,.95,-1.)):vec3(sign(rd.x),0.,0.);
 float facing=max(0.,dot(ray,outward));
 // Gentle wrap of the laminate, expressed in the tangent frame (mm).
 if(front){
  vec2 bow=(px-vec2(782.,325.))/vec2(6050.,9700.);
  outward=normalize(outward+vec3(bow.x,-bow.y*.725,-bow.y*.689));
  facing=max(0.,dot(ray,outward));
 }
 vec3 flux=paneFlux(facing,front?.87:.83);
 vec3 stepGlass=glassStep(ray,outward,front?.0045:.0035);
 vec3 stepView=stepGlass*basis;
 // Reproject at the exterior surface depth. At infinity a flat pane
 // cannot deflect the horizon. Keep the two existing camera FOVs intact.
 float depth=42./(420.-419.9*texture2D(paneDepth,v).r);
 vec2 slope=((v+lensShift)*2.-1.)*fov;
 vec2 offset=(stepView.xy+slope*stepView.z)/max(.1,depth);
 vec2 clearUV=clamp(v+.5*offset/fov,.0,1.);
 vec3 bg=roadExposure(clearUV,depth);
 vec4 air=texture2D(airMap,clearUV);
 bg=bg*(1.-air.a)+air.rgb;
 if(t<0.){gl_FragColor=vec4(bg,1.);return;}
 if(!front){
 float side=sign(rd.x);
 t=(338.+side*710.-origin.x)/rd.x;
 at=origin+t*rd;px=sideFilm(at);
 if(px.x<0.||px.x>=790.||px.y<0.||px.y>=452.){gl_FragColor=vec4(bg,1.);return;}
 px+=vec2(side>0.?800.:0.,658.);
 }else if(px.y<0.||px.y>649.){gl_FragColor=vec4(bg,1.);return;}
 vec2 stepUV=1./vec2(1600.,1120.),p=px*stepUV;
 vec3 m=texture2D(wetness,p).rgb;
 // Fracture the meniscus on both sides of the swept boundary without
 // shifting the refracting core of a bead or sampling the next pane.
 if(front){
  vec3 filmNoise=textureLod(powderGrain,px/6100.,0.).rgb;
  vec2 curl=(filmNoise.gb-.5)*8.+(filmNoise.r-.5)*2.;
  vec2 q=clamp(px+curl,vec2(.5),vec2(1563.5,649.5))*stepUV;
  float rolled=texture2D(wetness,q).r;
  m.r=mix(m.r,rolled,.78*smoothstep(.04,.34,max(m.r,rolled)));
  float islands=smoothstep(.14,.66,filmNoise.r+.32*filmNoise.g);
  m.b*=.23+.82*islands;
 }
 if(!front){
  // Softer deposition in the defroster stream at the forward window corners.
  vec2 vent=(at.zy-vec2(rd.x<0.?-773.:-870.,-54.))/vec2(355.,219.);
  float cover=smoothstep(.33,1.3,length(vent));
  m*=.018+.64*cover;
 }
 m.b*=smoothstep(.025,.085,m.b);
 vec3 sun=normalize(lightPos.xyz-at*.001);
 float halo=pow(max(0.,dot(ray,sun)),14.)*lightPos.w;
 float streak=exp(-abs(ray.y-sun.y)*78.)*halo;
 vec3 warm=vec3(1.,.61,.3)*halo;
 bg+=warm*(.068+.36*m.g+.22*m.b)+vec3(1.,.67,.41)*streak*(.026+.17*m.b+.12*m.g);
 if(max(m.r,max(m.g,m.b))>.012){
 float scatter=.12+.76*smoothstep(.02,.62,bg.b)+.34*lampBounce;
 if(m.g>.025){
  // Green stores water height. Convert central differences from the
  // packed atlas to tangent slopes, including the side pane's skew.
  vec2 diff=vec2(textureLod(wetness,p+vec2(stepUV.x,0.),0.).g-textureLod(wetness,p-vec2(stepUV.x,0.),0.).g,
   textureLod(wetness,p-vec2(0.,stepUV.y),0.).g-textureLod(wetness,p+vec2(0.,stepUV.y),0.).g);
  vec3 grad=vec3(diff.x,0.,0.)+diff.y*normalize(vec3(0.,1.,.95));
  if(!front){
   float u=(px.x-(rd.x>0.?800.:0.))/790.;
   float dz=diff.x*790./doorSpan(at.y);
   grad=vec3(0.,diff.y-.95*(1.-u)*dz,dz);
  }
  // One millimetre peak height over a two-millimetre stencil.
  vec3 drop=normalize(outward-.5*grad);
  float reflectedWater;
  vec3 exitRay=waterExit(normalize(stepGlass),outward,drop,reflectedWater);
  vec3 dir=exitRay*basis;
  float freePath=max(0.,depth-t*.001+stepView.z);
  vec2 delta=(dir.xy/max(.01,-dir.z)-slope)*freePath/max(.1,depth);
  vec2 uv=clearUV+.5*delta/fov;
  vec2 edge=min(uv,1.-uv);
  float valid=smoothstep(.0,.025,min(edge.x,edge.y))*step(.01,-dir.z);
  // Outside the captured frustum and under total internal reflection,
  // fall back to local scattered light rather than stretching an edge.
  vec3 transmitted=mix(vec3(.09,.13,.18)*scatter,textureLod(viewMap,clamp(uv,.0,1.),0.).rgb,valid);
  float glint=pow(max(0.,dot(exitRay,sun)),420.)*lightPos.w;
  vec3 waterLight=vec3(.11,.15,.21)*scatter+warm*.24;
  vec3 bend=mix(transmitted*transmitted,waterLight*waterLight,reflectedWater);
  bend+=vec3(1.,.497,.22)*glint*(1.-reflectedWater);
  bg=sqrt(mix(bg*bg,bend,smoothstep(.012,.28,m.g)));
 }
 if(m.b>.025){
 // Break up the edges of a dirty water ribbon in pane coordinates.
 // Microdroplets survive between passes and catch grazing lamp light.
 float beads=textureLod(powderGrain,px/1850.,0.).r;
 float flecks=smoothstep(.17,.65,m.b)*smoothstep(.24,.86,beads);
 vec2 smear=vec2(.0018,.0032)*(.6+beads+flecks);
#ifdef MOBILE_GLASS
 vec3 blur=.5*(texture2D(viewMap,v+smear).rgb+texture2D(viewMap,v-smear).rgb);
#else
 vec3 blur=.25*(texture2D(viewMap,v+smear).rgb+texture2D(viewMap,v-smear).rgb+texture2D(viewMap,v+vec2(-smear.x,smear.y)).rgb+texture2D(viewMap,v+vec2(smear.x,-smear.y)).rgb);
#endif
 bg=mix(bg,blur*.81+vec3(.17,.2,.24)*scatter+warm*.42,m.b*(.55+.45*beads));
 // Fine ridges scatter the bright road and catch passing lamps. The
 // strongest glints disappear first as the continuous sheet breaks up.
 bg+=flecks*(warm*.3+vec3(.085,.098,.115)*scatter);
 if(front)bg+=vec3(.072,.086,.105)*m.b*(.45+beads)*min(1.,.26+3.6*scatter)*(1.-smoothstep(.2,.72,bg.b));
 }
 // Backlit granular rims. Keep the opaque centre darker than a thin edge.
 vec3 snow=vec3(.54,.64,.76)*scatter*(.95+.27*(1.-m.r))+warm*.48;
 if(m.r>.012){
  float grain=textureLod(powderGrain,px/690.,0.).r-.5;
  float clump=textureLod(powderGrain,px/3700.,0.).r-.5;
  float drift=textureLod(powderGrain,px/17000.,0.).r-.5;
  // The illuminated side of a clump transmits more light. Use the same
  // millimetre field for the moving wiper roll and frozen spray on glass.
  vec2 stepLight=vec2(4.*sun.x,3.8)*stepUV;
  float above=textureLod(wetness,p-stepLight,0.).r;
  float below=textureLod(wetness,p+stepLight,0.).r;
  float relief=below-above;
  float compacted=smoothstep(.78,.97,m.r);
  float pore=m.r*(1.-m.r);
  m.r=clamp(m.r+pore*(.28+1.52*grain+1.48*clump+.81*drift),0.,1.);
  float rim=max(0.,m.r-min(above,below));
  float transmit=1.-.27*compacted+.22*rim;
  snow=(vec3(.14,.164,.195)+vec3(.34,.38,.43)*scatter+warm*.52)*
   (1.+.34*grain+.37*clump+.21*drift+.32*relief)*transmit;
  // Through loose areas resolve a diffuse glow rather than a sharp
  // silhouette of the road behind every porous grain.
#ifndef MOBILE_GLASS
  if(pore>.035){
   vec2 blur=vec2(.0024,.0042)*(.72+clump);
   vec3 backing=.5*(textureLod(viewMap,v+blur,0.).rgb+textureLod(viewMap,v-blur,0.).rgb);
   bg=mix(bg,backing,2.6*pore);
  }
#endif
 }
 bg=mix(bg,snow,min(.97,m.r*1.14));
 }
 // Sample the surface point seen by the mirrored eye on this exact plane.
 vec2 panel=front?1.-px/vec2(1564.,650.):vec2(.5-sign(rd.x)*(at.z+370.)/1420.,(at.y+166.)/492.);
 // Curvature shifts the virtual image about twice the normal deviation.
 if(front)panel+=(px-vec2(782.,325.))*vec2(-.000068,-.000054);
 vec3 reflected;
 if(front){
 reflected=texture2D(frontView,panel).rgb;
 if(tier>1.5){
  // Second image after crossing the laminate twice. Lateral offset
  // follows Snell's law, and vanishes at normal incidence.
  vec2 along=vec2(-stepGlass.x,dot(stepGlass,normalize(vec3(0.,1.,.95))));
  vec2 ghost=panel+2.*along/vec2(1.564,.65);
  vec3 second=texture2D(frontView,ghost).rgb;
  reflected=sqrt(mix(reflected*reflected,second*second,flux.z));
 }
 }else if(rd.x<0.)reflected=texture2D(leftView,panel).rgb;
 else reflected=texture2D(rightView,panel).rgb;
 float edgeFade=smoothstep(.0,.018,min(min(panel.x,1.-panel.x),min(panel.y,1.-panel.y)));
 // Longer optical paths absorb more red in the tinted side panes.
 float pathTint=(front?.34:.76)*(1.+.46*(1.-facing));
 bg*=vec3(1.-.058*pathTint,1.,1.-.017*pathTint);
 float strength=flux.x*edgeFade;
 // On a dry screen the reflected dash is most visible above the cowl.
 if(front){
  float lower=smoothstep(325.,631.,px.y);
  float glare=dot(bg,vec3(.2126,.7152,.0722));
  strength*=.87+lower*(1.34+.87*lampBounce)*(1.-smoothstep(.24,.84,glare));
 }
 bg=sqrt(max(vec3(0.),bg*bg*flux.y+reflected*reflected*strength));
 if(front&&exhale>0.){
  vec2 puff=(px-vec2(414.,459.))/vec2(186.,133.);
  bg=mix(bg,vec3(.47,.54,.61),exhale*exp(-dot(puff,puff)));
 }
 if(tier>.5){
 float wear=texture2D(marks,p*vec2(1.48,1.85)).a;
 // Fine deposits left by the rubber scatter oblique lamp light.
 float arc=length((px-vec2(457.,712.))*vec2(.98,1.));
 float residue=texture2D(windowNoise,vec2(arc*.0018,.24)).r;
 float breaks=texture2D(windowNoise,px/22800.).r;
 float grazing=halo*(.18+1.24*breaks)+lampBounce*.56;
 float wipe=front?smoothstep(184.,248.,arc)*(1.-smoothstep(530.,568.,arc)):0.;
 bg+=wear*(vec3(.008,.011,.016)+vec3(.77,.49,.25)*grazing);
 bg+=wipe*breaks*residue*residue*(.041*warm+vec3(.019,.013,.008)*lampBounce);
 }
 // The lower vents clear the centre first. Side panes remain colder, and
 // exterior wiper arcs leave the inner coating intact.
 vec2 mm=front?px:vec2(at.z+1080.,326.-at.y);
 vec2 edge=min(px,vec2(1564.,650.)-px);
 float border=front?min(edge.x,edge.y-64.):sideBorder(at);
 if(border<215.){
  vec2 vent=(mm-vec2(740.,604.))/vec2(660.,485.);
  float heat=climate.x*(front?.22+.96*exp(-dot(vent,vent)):.15);
  float mottling=texture2D(windowNoise,mm/23500.).r;
  float cold=1.-smoothstep(-22.,170.,border+heat*110.-mottling*37.);
  float mist=cold*climate.y;
  float ice=smoothstep(.57,1.08,cold+.62*climate.z-.29*heat);
  if(mist+ice>.005){
   float crystal=texture2D(iceFlowers,(mm+mottling*7.)/368.).a;
   vec3 blur=sqrt(max(textureLod(hazyView,v,2.).rgb,vec3(0.)));
   vec3 scatter=vec3(.061,.09,.13)+.18*warm+.095*lampBounce;
   bg=mix(bg,.74*blur+scatter,mist*.64);
   bg=mix(bg,.43*blur+scatter*1.52,ice*(.13+.59*crystal));
  }
 }

 // Alpha tells the temporal pass which pixels are stuck to the glass.
 gl_FragColor=vec4(bg,1.-m.r);
 }`});lens.uniforms.exhale={value:0},lens.uniforms.paneDepth={value:null},lens.uniforms.lensShift={value:new T.Vector2},lens.uniforms.shutterTravel={value:new T.Vector4(0,0,0,0)};const glassBackdrop=new T.Mesh(new T.PlaneGeometry(2,2),lens);glassBackdrop.frustumCulled=!1,glassBackdrop.renderOrder=-1e3,glassBackdrop.layers.set(7),eye.layers.enable(7),interior.add(glassBackdrop);const glarePosition=new T.Vector3,glareRotation=new T.Quaternion;function updateRoadExposure(){const e=lens.uniforms.shutterTravel.value,r=currentLens();if(mode!=="drive"||speed<=4||!r.lens||reducedMotion.matches||windshield>=1){e.set(0,0,0,0);return}e.set(slip,heaveRate,-forward,0).applyMatrix4(camera.matrixWorldInverse).multiplyScalar(r.exposure);const a=camera.projectionMatrix.elements;e.x*=a[0],e.y*=a[5],e.w=smoothSnow((speed-4)/18)*(1-.55*plowNoise)*(1-windshield)}function renderGlass(){updateRoadExposure(),lens.uniforms.exhale.value=mode==="drive"&&!reducedMotion.matches?.155*(1-heater)*max(0,sin(elapsed*1.72))**3:0,lens.uniforms.paneDepth.value=outside.depthTexture,winterAir.draw(),lens.uniforms.lensShift.value.copy(jitter),eye.updateMatrixWorld(),lens.uniforms.basis.value.setFromMatrix4(eye.matrixWorld);const e=Math.tan(eye.fov*Math.PI/360)/eye.zoom;lens.uniforms.fov.value.set(eye.aspect*e,e);const r=lens.uniforms.lightPos.value;r.set(0,12,10,0);for(let a=0;a<lamps.length&&lampPower[a]>0;a++){const o=lamps[a];if(o.z>=-2)continue;const i=Math.hypot(o.x,o.z);if(i>=48)continue;const t=lampPower[a]*smoothSnow((-o.z-2)/4)*smoothSnow((48-i)/16);t>r.w&&(fixtureInCabin(glarePosition,o,glareRotation.copy(bodyRotation).invert()),r.set(glarePosition.x,glarePosition.y,glarePosition.z,t))}renderer.setRenderTarget(target)}
