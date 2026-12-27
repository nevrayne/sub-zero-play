const glassW=1564,glassH=650,glassLeft=-524,lean=.95,cosine=1/Math.hypot(1,.95),atlas=surface(1600,1120),frost=surface(1600,1120),film=surface(1600,1120),liquid=tex(atlas);liquid.minFilter=T.LinearFilter,liquid.generateMipmaps=!1,liquid.flipY=!1;const panes=[{x:0,y:0,w:1564,h:650,side:0},{x:0,y:658,w:790,h:452,side:-1},{x:800,y:658,w:790,h:452,side:1}],sideRear=doorFrame.post+34,sideTop=doorFrame.sill-26+panes[1].h;function sideSpan(e){return sideRear+1066.5-.95*e}const glassFrame=new T.Group;glassFrame.rotation.x=Math.atan(.95),glassFrame.position.set(0,-130,-1190),interior.add(glassFrame);const blades=buildWipers(glassFrame);let lastWipePhase=0;const flakeStamps=Array.from({length:8},(e,o)=>{let r=surface(48,48),a=rng(4113+o);for(let n=0;n<33;n++){let t=a()*tau,i=a()*15;disk(r,24+cos(t)*i,24+sin(t)*i,1+a()*6,"rgba(255,0,0,"+(.32+.56*a())+")")}return r.canvas}),patchStamps=Array.from({length:8},(e,o)=>{const r=surface(96,96),a=rng(5932+o),n=a()*tau;for(let t=0;t<23;t++){const i=a()*tau,l=32*a()**.83,p=1-.43*l/32,c=48+l*(cos(i)*cos(n)-.68*sin(i)*sin(n)),w=48+l*(cos(i)*sin(n)+.68*sin(i)*cos(n));for(let v=0;v<20;v++){const b=a()*tau,M=a()*14*p;disk(r,c+cos(b)*M,w+sin(b)*M,p*(.55+5*a()**2),"rgba("+Math.round(148+107*a())+",0,0,"+(.41+.58*a())+")")}}for(let t=0;t<108;t++){const i=a()*tau,l=20+25*a();disk(r,48+l*cos(i),48+l*sin(i),.7+1.9*a()**2,"rgba(255,0,0,.79)")}return r.canvas}),bead=surface(64,64),profileDrop=bead.createRadialGradient(32,32,0,32,32,32);for(let e=0;e<=16;e++)profileDrop.addColorStop(e/16,"rgb(0,"+Math.round(251*sqrt(1-(e/16)**2))+",0)");disk(bead,32,32,32,profileDrop);const beadLimit=1450,beads=[],buckets=new Int16Array(7e3),nextDrop=new Int16Array(beadLimit),freeBeads=Array.from({length:beadLimit},()=>({}));function clearBeads(e=!1){for(const r of blades)r.water=0;let o=0;for(const r of beads)e&&r.p.side?beads[o++]=r:freeBeads.push(r);beads.length=o}function joinWater(e,o){for(let r=-100;r<=100;r+=100)for(let a=-1;a<=1;a++)for(let n=buckets[o+r+a];n>=0;n=nextDrop[n]){const t=beads[n];if(t.p!==e.p||(t.x-e.x)**2+(t.y-e.y)**2>((t.r+e.r)*.83)**2)continue;const i=t.r**3+e.r**3;if(i>512)continue;const l=e.r**3/i;return t.vx+=(e.vx-t.vx)*l,t.vy+=(e.vy-t.vy)*l,t.snow+=(e.snow-t.snow)*l,t.r=Math.cbrt(i),!0}return!1}let glassElapsed=0,fadeTime=0,weatherTime=0,heater=0,fromAir=0;const waveStamp=surface(96,96);{const e=rng(71402);for(let o=0;o<36;o++){const r=tau*e(),a=32*sqrt(e());waveStamp.globalAlpha=.16+.5*e(),glow(waveStamp,48+a*cos(r),48+a*sin(r),6+10*e(),"red")}waveStamp.globalAlpha=1}function addBead(e,o,r,a,n,t=0,i=0,l=!1,p=0){const c=freeBeads.pop()||{};c.p=e,c.x=o,c.y=r,c.r=a,c.snow=n,c.vx=t,c.vy=i,c.patch=l,c.wave=p,c.age=0,c.pin=.7+.65*random(),c.noise=random()*tau,c.stamp=Math.floor(random()*8),beads.push(c)}function clearWeather(){windscreenSnow.clear(),frost.clearRect(0,0,1600,1120),glassElapsed=0,fadeTime=weatherTime=heater=fromAir=0,clearBeads(),film.clearRect(0,0,1600,1120),lastWipePhase=wipeWait=brushSpeed=0;for(let e of blades)e.angle=e.low=e.high=e.pivot.rotation.z=e.park;for(let e of panes){for(let o=0;o<(e.side?105:248);o++)addBead(e,random()*e.w,random()*e.h,1+random()**2*4.8,random()>.6?1:0);for(let o=0;o<(e.side?3600:7400);o++){let r=random()*e.w,a=random()*e.h;o%3===0?r=(random()<.5?0:e.w)+(random()-.5)*95:a=(random()<.5?0:e.h)+(random()-.5)*118,!(r<0||a<0||r>=e.w||a>=e.h)&&disk(frost,r+e.x,a+e.y,random()**3*3+.4,"rgba(255,0,60,"+random()*.64+")")}}}function crossed(e,o,r,a){if(e.low===e.high)return!1;const n=o-e.x,t=e.y-r,i=Math.hypot(n,t);if(i<Math.hypot(e.inner,e.lift)-a||i>Math.hypot(e.outer,e.lift)+a)return!1;const l=clamp(Math.atan2(t,n)-Math.asin(min(1,e.lift/i)),e.low,e.high),p=n*cos(l)+t*sin(l),c=t*cos(l)-n*sin(l)-e.lift;return(p-clamp(p,e.inner,e.outer))**2+c**2<=a*a}function bladeProfile(e){const o=rng(7281+e.x),r=Math.hypot(e.inner,e.lift),a=Math.hypot(e.outer,e.lift),n=film.createRadialGradient(0,0,r,0,0,a),t=(i,l,p)=>n.addColorStop(i/(a-r),"rgba(0,"+l+",255,"+p+")");t(0,40,.64);for(let i=5;i<a-r-4;i+=6+o()*19){const l=.65+o()**2*2.7;t(i-l,0,.16+.15*o()),t(i,l>2?54:0,.48+.32*o()),t(i+l,0,.18+.18*o())}return t(a-r,68,.76),n}function dryFilm(e,o){film.save(),film.globalCompositeOperation="destination-out",film.fillStyle="rgba(0,0,0,"+(1-Math.exp(-e*.9))+")",film.fillRect(0,650,1600,470),film.translate(735,650),film.scale(585,435);const r=film.createRadialGradient(0,0,0,0,0,2);for(let a=0;a<=6;a++){const n=.96+o*(.56+2.55*Math.exp(-a*a/9));r.addColorStop(a/6,"rgba(0,0,0,"+(1-Math.exp(-e*n))+")")}film.fillStyle=r,film.fillRect(-735/585,-650/435,1564/585,650/435),film.restore()}function sweepFilm(e){const o=e.low-.002,r=e.high+.002;function a(t,i,l=!1){const p=Math.atan2(e.lift,i);t.arc(0,0,Math.hypot(i,e.lift),p+(l?r:o),p+(l?o:r),l)}const n=new Path2D;a(n,e.outer),a(n,e.inner,!0),n.closePath();for(const t of[frost,film]){if(t.save(),t.beginPath(),t.rect(0,0,1564,650),t.clip(),t.translate(e.x,e.y),t.scale(1,-1),t.globalCompositeOperation="destination-out",t.fillStyle="#000",t.globalAlpha=1-.48*bladeWear.gap,t.fill(n),t.globalAlpha=1,t===frost||e.water<.03){t.restore();continue}t.globalCompositeOperation="source-over",t.globalAlpha=sqrt(e.water),t.fillStyle=e.profile??=bladeProfile(e),t.fill(n),bladeWear.gap&&(t.clip(n),bladeWear.streaks(t,e,a)),t.restore()}}function advanceWeather(e){weatherTime+=e,heater=mode==="drive"?glassSnow.warmth():1-Math.exp(-weatherTime/14),fadeTime+=e,fadeTime>=.11-.04*heater&&(dryFilm(fadeTime,heater),fadeTime=0);const o=wiperDrive.stroke(wipePhase),r=wipePhase<lastWipePhase,a=lastWipePhase<wiperDrive.turn&&wipePhase>=wiperDrive.turn;for(const f of blades){const s=f.park+f.range*o;f.low=r?f.park:min(f.angle,s),f.high=a?f.park+f.range:max(f.angle,s),f.angle=s,f.pivot.rotation.z=s+bladeWear.chatter*min(1,brushSpeed)*1.5/f.outer,f.water*=Math.exp(-e*(.88+.72*heater)-.32*(f.high-f.low))}lastWipePhase=wipePhase;const n=mode==="drive",t=snowAir.across-(n?slip:0),i=(n?forward:0)-snowAir.along,l=Math.hypot(i,t),p=l*l,c=1-Math.exp(-e*6.4),w=n?corner*6+slip*4:0,v=n?accel:0,b=blades[0].low!==blades[0].high,M=.64*smoothSnow((i-2)/25),A=snowAir.rate,z=max(0,12+3.6*i)*(1-M),L=3+2.7*abs(t);for(fromAir+=e*(z+L)*(.42+1.52*A)*canopyExposure();fromAir>=1;){fromAir--;const f=random()*(z+L)<z?panes[0]:panes[random()*L<1.5+2.7*max(0,t)?1:2];beads.length<beadLimit-220&&addBead(f,random()*f.w,random()*f.h,1.2+random()**2*(5.6+2.3*A),1)}buckets.fill(-1);let k=0;for(let f=0;f<beads.length;f++){let s=beads[f],{p:m,x:h,y:u,r:x}=s;if(x<=.57){freeBeads.push(s);continue}const H=min(h,m.w-h,u),V=m.side?0:Math.exp(-(((h-735)/688)**2+((m.h-u)/424)**2)),W=m.side?.072+.098*heater:(.21+.62*V+heater*(.37+1.04*V))*(.44+.56*min(1,H/76)),G=min(s.snow,e*W*(4.6/(min(x,13)+1))/(1+l*.009));s.snow-=G,s.r-=G*x*(s.patch?1.8:.29),s.age+=e;let D=1-s.snow,d;if(b&&!m.side&&(crossed(blades[0],h,u,x+3)?d=blades[0]:crossed(blades[1],h,u,x+3)&&(d=blades[1])),d&&bladeWear.gap){const g=sqrt(max(0,(h-d.x)**2+(d.y-u)**2-d.lift*d.lift));bladeWear.leak(d,g)>s.noise/tau&&(s.r*=.93,s.snow*=.86,d=null)}if(d){if(d.water=min(1,d.water+min(1,x*x/95)*(1-s.snow*(.78-.43*heater))),random()<.33){const g=a||r,y=g?a?d.high:d.low:d.angle,B=Math.hypot(h-d.x,d.y-u),U=g?sqrt(max(0,B*B-d.lift*d.lift)):d.outer+3+random()*11,O=d.lift+(g?(a?1:-1)*(3+random()*6):0),F=d.x+U*cos(y)-O*sin(y),P=d.y-U*sin(y)-O*cos(y),_=min(7,x*.76,F,1564-F,P,650-P);_>0&&disk(film,F,P,_,s.snow>.4?"rgba(246,30,50,.62)":"rgba(0,174,255,.37)")}freeBeads.push(s);continue}let R=sin(s.noise+weatherTime*1.3),q=m.side?l*i*.22:(h/775-1)*p*.17+t*l*.18-w,C=m.side?72+v*.6:76-.207*p+R*13-v*2,S=clamp((Math.hypot(q,C)*x-76*s.pin)/140,0,1)*D*D;if(s.snow>0){const g=m.side?i*i:.48*i*i+t*t,y=max(0,g-60*s.pin)*(s.patch?38e-5:.0024);S=max(S,min(1,y)*s.snow),s.r*=Math.exp(-e*y*s.snow)}if(s.vx+=((q+R*14)*S-s.vx)*c,s.vy+=((C+cos(s.noise)*6)*S-s.vy)*c,s.x+=s.vx*e,s.y+=s.vy*e,m.side&&(s.x+=(m.w-h)*.95*(s.y-u)/sideSpan(sideTop-s.y)),s.x<0||s.x>=m.w||s.y<0||s.y>=m.h||s.age>42){freeBeads.push(s);continue}let I=Math.hypot(h-s.x,u-s.y);if(I>.06&&s.r>1.3&&(film.lineWidth=min(3.2,s.r*.52),film.strokeStyle="rgba(0,80,255,.27)",film.beginPath(),film.moveTo(m.x+h,m.y+u),film.lineTo(m.x+s.x,m.y+s.y),film.stroke()),s.r-=e*(.045+W*.097)*D+I*.0017,s.snow<.3&&s.r<=8&&k<beadLimit){const g=Math.floor((s.x+m.x)/16)+100*Math.floor((s.y+m.y)/16);if(joinWater(s,g)){freeBeads.push(s);continue}nextDrop[k]=buckets[g],buckets[g]=k}beads[k++]=s}if(beads.length=k,b)for(const f of blades)f.high>f.low&&sweepFilm(f)}function paintGlass(e){if(mode==="drive"||mode==="ready"||mode==="impact"&&e>0){if(glassElapsed+=e,glassElapsed<1/[24,40,60][cfg.preset]&&weatherTime>0&&!wipePhase&&blades[0].angle===blades[0].park)return;advanceWeather(glassElapsed),glassElapsed=0}let o=atlas;o.globalCompositeOperation="source-over",o.fillStyle="black",o.fillRect(0,0,1600,1120),o.drawImage(frost.canvas,0,0),o.drawImage(film.canvas,0,0),o.globalCompositeOperation="lighter",windscreenSnow.paint(o);for(let r of beads){let{p:a,r:n,snow:t}=r,i=a.x+r.x,l=a.y+r.y;const p=min(r.x,r.y,a.w-r.x,a.h-r.y)<n*(r.wave?3.5:1.7);if(p&&(o.save(),o.beginPath(),o.rect(a.x,a.y,a.w,a.h),o.clip()),r.wave&&r.age<.95){const c=n*2.7;o.globalAlpha=r.wave*.58*(1-smoothSnow((r.age-.08)/.7)),o.drawImage(waveStamp.canvas,i-c,l-c,2*c,2*c)}if(t>.01&&(o.globalAlpha=r.patch?.74*t:t,o.drawImage((r.patch?patchStamps:flakeStamps)[r.stamp],i-n,l-n,2*n,2*n)),t<.97){o.globalAlpha=1-t;const c=1+min(.68,(abs(r.vx)+abs(r.vy))*.0028);let w=min(n,8)*c,v=min(n,8)/c;c>1.08?(o.save(),o.translate(i,l),o.rotate(Math.atan2(r.vy,r.vx)),o.drawImage(bead.canvas,-w,-v,w*2,v*2),o.restore()):o.drawImage(bead.canvas,i-w,l-v,w*2,v*2)}p&&o.restore()}o.globalAlpha=1,liquid.needsUpdate=!0}const glassOptics=`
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
 }`,outside=new T.WebGLRenderTarget(1,1,{depthBuffer:!0,samples:0});outside.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);const lens=new T.ShaderMaterial({defines:touchDisplay?{MOBILE_GLASS:1}:{},uniforms:{...beamUniforms,sceneZ:{value:outside.depthTexture},viewMap:{value:outside.texture},wetness:{value:liquid},basis:{value:new T.Matrix3},origin:{value:eye.position},fov:{value:new T.Vector2},lightPos:{value:new T.Vector4}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:headlightsGLSL+glassOptics+`varying vec2 v;
 uniform sampler2D sceneZ,viewMap,wetness,frontView,leftView,rightView,marks;uniform float tier,lampBounce;
 uniform float exhale;
 uniform sampler2D powderGrain;
 uniform sampler2D paneDepth;
 uniform mat3 basis;uniform vec3 origin;uniform vec4 lightPos;uniform vec2 fov;uniform vec2 lensShift;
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
 vec3 bg=texture2D(viewMap,clearUV).rgb;
 // Integrate only up to the visible surface, avoiding haze over the cabin.
 if(front && tier>.5 && rd.y<.14){
 float endZ=min(32.,42./(420.-419.9*texture2D(sceneZ,v).r));
 vec3 fog=vec3(0.);
 #ifdef MOBILE_GLASS
 const int steps=3;
 #else
 const int steps=5;
 #endif
 for(int i=0;i<steps;i++){
 float z=endZ*(float(i)+.5)*(1./float(steps));
 fog+=headlampLight(vec3(0.,1.39,0.)+rd*z/max(.1,-rd.z));
 }
 bg+=fog*(5./float(steps))*endZ*(.00042+.0011*snowDensity);
 }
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
 bg=sqrt(max(vec3(0.),bg*bg*flux.y+reflected*reflected*strength));
 if(front&&exhale>0.){
  vec2 puff=(px-vec2(414.,459.))/vec2(186.,133.);
  bg=mix(bg,vec3(.47,.54,.61),exhale*exp(-dot(puff,puff)));
 }
 if(tier>.5){
 float wear=texture2D(marks,p*vec2(1.48,1.85)).a;
 bg+=wear*(vec3(.029,.033,.044)+warm*.4+vec3(.12,.066,.031)*lampBounce);
 }

 // Alpha tells the temporal pass which pixels are stuck to the glass.
 gl_FragColor=vec4(bg,1.-m.r);
 }`});lens.uniforms.exhale={value:0},lens.uniforms.paneDepth={value:null},lens.uniforms.lensShift={value:new T.Vector2};const glassBackdrop=new T.Mesh(new T.PlaneGeometry(2,2),lens);glassBackdrop.frustumCulled=!1,glassBackdrop.renderOrder=-1e3,glassBackdrop.layers.set(7),eye.layers.enable(7),interior.add(glassBackdrop);const glarePosition=new T.Vector3,glareRotation=new T.Quaternion;function renderGlass(){lens.uniforms.exhale.value=mode==="drive"&&!reducedMotion.matches?.155*(1-heater)*max(0,sin(elapsed*1.72))**3:0,lens.uniforms.paneDepth.value=outside.depthTexture,lens.uniforms.lensShift.value.copy(jitter),eye.updateMatrixWorld(),lens.uniforms.basis.value.setFromMatrix4(eye.matrixWorld);const e=Math.tan(eye.fov*Math.PI/360)/eye.zoom;lens.uniforms.fov.value.set(eye.aspect*e,e);const o=lens.uniforms.lightPos.value;o.set(0,12,10,0);for(let r=0;r<lamps.length&&lampPower[r]>0;r++){const a=lamps[r];if(a.z>=-2)continue;const n=Math.hypot(a.x,a.z);if(n>=48)continue;const t=lampPower[r]*smoothSnow((-a.z-2)/4)*smoothSnow((48-n)/16);t>o.w&&(fixtureInCabin(glarePosition,a,glareRotation.copy(bodyRotation).invert()),o.set(glarePosition.x,glarePosition.y,glarePosition.z,t))}renderer.setRenderTarget(target)}
