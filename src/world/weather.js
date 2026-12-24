const glassW=1564,glassH=650,glassLeft=-524,lean=.95,cosine=1/Math.hypot(1,.95),atlas=surface(1600,1120),frost=surface(1600,1120),film=surface(1600,1120),liquid=tex(atlas);liquid.minFilter=T.LinearFilter,liquid.generateMipmaps=!1,liquid.flipY=!1;const panes=[{x:0,y:0,w:1564,h:650,side:0},{x:0,y:658,w:790,h:452,side:-1},{x:800,y:658,w:790,h:452,side:1}],sideRear=doorFrame.post+34,sideTop=doorFrame.sill-26+panes[1].h;function sideSpan(e){return sideRear+956.5-.95*e}const glassFrame=new T.Group;glassFrame.rotation.x=Math.atan(.95),glassFrame.position.set(0,-130,-1080),interior.add(glassFrame);const blades=buildWipers(glassFrame);let lastWipePhase=0;const flakeStamps=Array.from({length:8},(e,r)=>{let o=surface(48,48),a=rng(4113+r);for(let i=0;i<33;i++){let t=a()*tau,s=a()*15;disk(o,24+cos(t)*s,24+sin(t)*s,1+a()*6,"rgba(255,0,0,"+(.32+.56*a())+")")}return o.canvas}),patchStamps=Array.from({length:8},(e,r)=>{const o=surface(96,96),a=rng(5932+r),i=a()*tau;for(let t=0;t<23;t++){const s=a()*tau,l=32*a()**.83,d=1-.43*l/32,p=48+l*(cos(s)*cos(i)-.68*sin(s)*sin(i)),u=48+l*(cos(s)*sin(i)+.68*sin(s)*cos(i));for(let h=0;h<20;h++){const k=a()*tau,M=a()*14*d;disk(o,p+cos(k)*M,u+sin(k)*M,d*(.55+5*a()**2),"rgba("+Math.round(148+107*a())+",0,0,"+(.41+.58*a())+")")}}for(let t=0;t<108;t++){const s=a()*tau,l=20+25*a();disk(o,48+l*cos(s),48+l*sin(s),.7+1.9*a()**2,"rgba(255,0,0,.79)")}return o.canvas}),bead=surface(64,64),profileDrop=bead.createRadialGradient(32,32,0,32,32,32);for(let e=0;e<=16;e++)profileDrop.addColorStop(e/16,"rgb(0,"+Math.round(251*sqrt(1-(e/16)**2))+",0)");disk(bead,32,32,32,profileDrop);const beadLimit=1450,beads=[],buckets=new Int16Array(7e3),nextDrop=new Int16Array(beadLimit);function joinWater(e,r){for(let o=-100;o<=100;o+=100)for(let a=-1;a<=1;a++)for(let i=buckets[r+o+a];i>=0;i=nextDrop[i]){const t=beads[i];if(t.p!==e.p||(t.x-e.x)**2+(t.y-e.y)**2>((t.r+e.r)*.83)**2)continue;const s=t.r**3+e.r**3;if(s>512)continue;const l=e.r**3/s;return t.vx+=(e.vx-t.vx)*l,t.vy+=(e.vy-t.vy)*l,t.snow+=(e.snow-t.snow)*l,t.r=Math.cbrt(s),!0}return!1}let glassElapsed=0,fadeTime=0,weatherTime=0,heater=0,fromAir=0;const waveStamp=surface(96,96);glow(waveStamp,48,48,48,"red");function addBead(e,r,o,a,i,t=0,s=0,l=!1,d=0){beads.push({p:e,x:r,y:o,r:a,snow:i,vx:t,vy:s,patch:l,wave:d,age:0,pin:.7+.65*random(),noise:random()*tau,stamp:Math.floor(random()*8)})}function clearWeather(){windscreenSnow.clear(),frost.clearRect(0,0,1600,1120),glassElapsed=0,fadeTime=weatherTime=heater=fromAir=0,beads.length=0,film.clearRect(0,0,1600,1120),lastWipePhase=wipeWait=brushSpeed=0;for(let e of blades)e.angle=e.low=e.high=e.pivot.rotation.z=e.park;for(let e of panes){for(let r=0;r<(e.side?105:248);r++)addBead(e,random()*e.w,random()*e.h,1+random()**2*4.8,random()>.6?1:0);for(let r=0;r<(e.side?3600:7400);r++){let o=random()*e.w,a=random()*e.h;r%3===0?o=(random()<.5?0:e.w)+(random()-.5)*95:a=(random()<.5?0:e.h)+(random()-.5)*118,!(o<0||a<0||o>=e.w||a>=e.h)&&disk(frost,o+e.x,a+e.y,random()**3*3+.4,"rgba(255,0,60,"+random()*.64+")")}}}function crossed(e,r,o,a){if(e.low===e.high)return!1;const i=r-e.x,t=e.y-o,s=Math.hypot(i,t);if(s<Math.hypot(e.inner,e.lift)-a||s>Math.hypot(e.outer,e.lift)+a)return!1;const l=clamp(Math.atan2(t,i)-Math.asin(min(1,e.lift/s)),e.low,e.high),d=i*cos(l)+t*sin(l),p=t*cos(l)-i*sin(l)-e.lift;return(d-clamp(d,e.inner,e.outer))**2+p**2<=a*a}function sweepFilm(e){const r=e.low-.002,o=e.high+.002;function a(t,s,l=!1){const d=Math.atan2(e.lift,s);t.arc(0,0,Math.hypot(s,e.lift),d+(l?o:r),d+(l?r:o),l)}const i=new Path2D;a(i,e.outer),a(i,e.inner,!0),i.closePath();for(const t of[frost,film]){if(t.save(),t.beginPath(),t.rect(0,0,1564,650),t.clip(),t.translate(e.x,e.y),t.scale(1,-1),t.globalCompositeOperation="destination-out",t.fillStyle="#000",t.fill(i),t===frost){t.restore();continue}t.globalCompositeOperation="source-over",t.fillStyle="rgba(0,0,255,.19)",t.fill(i),t.clip(i);for(let s=0;s<32;s++){const l=e.inner+(e.outer-e.inner)*((s*.618034+.027)%1);t.strokeStyle=s%6?"rgba(0,0,255,.25)":"rgba(0,92,255,.35)",t.lineWidth=s%6?1:2.4,t.beginPath(),a(t,l),t.stroke()}t.restore()}}function advanceWeather(e){weatherTime+=e,heater=mode==="drive"?glassSnow.warmth():1-Math.exp(-weatherTime/14),fadeTime+=e,fadeTime>=.16&&(film.globalCompositeOperation="destination-out",film.fillStyle="rgba(0,0,0,"+(1-Math.exp(-fadeTime*.9))+")",film.fillRect(0,0,1600,1120),film.globalCompositeOperation="source-over",fadeTime=0);const r=wiperDrive.stroke(wipePhase),o=wipePhase<lastWipePhase,a=lastWipePhase<wiperDrive.turn&&wipePhase>=wiperDrive.turn;for(const c of blades){const n=c===blades[0]?r:wiperDrive.follow(r,blades[0],c),f=c.park+c.range*n;c.low=o?c.park:min(c.angle,f),c.high=a?c.park+c.range:max(c.angle,f),c.pivot.rotation.z=c.angle=f,c.high>c.low&&sweepFilm(c)}lastWipePhase=wipePhase;const i=mode==="drive",t=snowAir.across-(i?slip:0),s=(i?forward:0)-snowAir.along,l=Math.hypot(s,t),d=l*l,p=1-Math.exp(-e*6.4),u=i?corner*6+slip*4:0,h=i?accel:0,k=blades[0].low!==blades[0].high,M=.64*smoothSnow((s-2)/25),R=snowAir.rate,z=max(0,12+3.6*s)*(1-M),D=3+2.7*abs(t);for(fromAir+=e*(z+D)*(.42+1.52*R)*canopyExposure();fromAir>=1;){fromAir--;const c=random()*(z+D)<z?panes[0]:panes[random()*D<1.5+2.7*max(0,t)?1:2];beads.length<beadLimit-220&&addBead(c,random()*c.w,random()*c.h,1.2+random()**2*(5.6+2.3*R),1)}buckets.fill(-1);let b=0;for(let c=0;c<beads.length;c++){let n=beads[c],{p:f,x:v,y:x,r:w}=n;if(w<=.57)continue;const _=min(v,f.w-v,x),L=f.side?0:Math.exp(-(((v-735)/688)**2+((f.h-x)/424)**2)),W=f.side?.072+.098*heater:(.21+.62*L+heater*(.37+1.04*L))*(.44+.56*min(1,_/76)),q=min(n.snow,e*W*(4.6/(min(w,13)+1))/(1+l*.009));n.snow-=q,n.r-=q*w*(n.patch?1.8:.29),n.age+=e;let F=1-n.snow,m;if(k&&!f.side&&(crossed(blades[0],v,x,w+3)?m=blades[0]:crossed(blades[1],v,x,w+3)&&(m=blades[1])),m){if(random()<.33){const g=a||o,y=g?a?m.high:m.low:m.angle,I=Math.hypot(v-m.x,m.y-x),O=g?sqrt(max(0,I*I-m.lift*m.lift)):m.outer+3+random()*11,B=m.lift+(g?(a?1:-1)*(3+random()*6):0),P=m.x+O*cos(y)-B*sin(y),V=m.y-O*sin(y)-B*cos(y),Z=min(7,w*.76,P,1564-P,V,650-V);Z>0&&disk(film,P,V,Z,n.snow>.4?"rgba(246,30,50,.62)":"rgba(0,174,255,.37)")}continue}let G=sin(n.noise+weatherTime*1.3),A=f.side?l*s*.22:(v/775-1)*d*.17+t*l*.18-u,C=f.side?72+h*.6:76-.207*d+G*13-h*2,S=clamp((Math.hypot(A,C)*w-76*n.pin)/140,0,1)*F*F;if(n.snow>0){const g=f.side?s*s:.48*s*s+t*t,y=max(0,g-60*n.pin)*(n.patch?38e-5:.0024);S=max(S,min(1,y)*n.snow),n.r*=Math.exp(-e*y*n.snow)}if(n.vx+=((A+G*14)*S-n.vx)*p,n.vy+=((C+cos(n.noise)*6)*S-n.vy)*p,n.x+=n.vx*e,n.y+=n.vy*e,f.side&&(n.x+=(f.w-v)*.95*(n.y-x)/sideSpan(sideTop-n.y)),n.x<0||n.x>=f.w||n.y<0||n.y>=f.h||n.age>42)continue;let U=Math.hypot(v-n.x,x-n.y);if(U>.06&&n.r>1.3&&(film.lineWidth=min(3.2,n.r*.52),film.strokeStyle="rgba(0,80,255,.27)",film.beginPath(),film.moveTo(f.x+v,f.y+x),film.lineTo(f.x+n.x,f.y+n.y),film.stroke()),n.r-=e*(.045+W*.097)*F+U*.0017,n.snow<.3&&n.r<=8&&b<beadLimit){const g=Math.floor((n.x+f.x)/16)+100*Math.floor((n.y+f.y)/16);if(joinWater(n,g))continue;nextDrop[b]=buckets[g],buckets[g]=b}beads[b++]=n}beads.length=b}function paintGlass(e){if(mode==="drive"||mode==="ready"||mode==="impact"&&e>0){if(glassElapsed+=e,glassElapsed<1/[24,40,60][cfg.preset]&&weatherTime>0&&!wipePhase&&blades[0].angle===blades[0].park)return;advanceWeather(glassElapsed),glassElapsed=0}let r=atlas;r.globalCompositeOperation="source-over",r.fillStyle="black",r.fillRect(0,0,1600,1120),r.drawImage(frost.canvas,0,0),r.drawImage(film.canvas,0,0),r.globalCompositeOperation="lighter",windscreenSnow.paint(r);for(let o of beads){let{p:a,r:i,snow:t}=o,s=a.x+o.x,l=a.y+o.y;const d=min(o.x,o.y,a.w-o.x,a.h-o.y)<i*(o.wave?3.5:1.7);if(d&&(r.save(),r.beginPath(),r.rect(a.x,a.y,a.w,a.h),r.clip()),o.wave&&o.age<.95){const p=i*3.5;r.globalAlpha=o.wave*.78*(1-smoothSnow((o.age-.12)/.83)),r.drawImage(waveStamp.canvas,s-p,l-p,2*p,2*p)}if(t>.01&&(r.globalAlpha=t,r.drawImage((o.patch?patchStamps:flakeStamps)[o.stamp],s-i,l-i,2*i,2*i)),t<.97){r.globalAlpha=1-t;const p=1+min(.68,(abs(o.vx)+abs(o.vy))*.0028);let u=min(i,8)*p,h=min(i,8)/p;p>1.08?(r.save(),r.translate(s,l),r.rotate(Math.atan2(o.vy,o.vx)),r.drawImage(bead.canvas,-u,-h,u*2,h*2),r.restore()):r.drawImage(bead.canvas,s-u,l-h,u*2,h*2)}d&&r.restore()}r.globalAlpha=1,liquid.needsUpdate=!0}const glassOptics=`
 // Side hits in cabin millimetres. Use the same trapezoid for the visible
 // film and for light passing through it into the cabin.
 const float doorRear=${sideRear.toFixed(1)};
 float doorSpan(float y){return doorRear+956.5-.95*y;}
 vec2 sideFilm(vec3 q){
  return vec2(790.*(1.-(doorRear-q.z)/doorSpan(q.y)),${sideTop.toFixed(1)}-q.y);
 }
 float sideBorder(vec3 q){
  float post=${doorFrame.post.toFixed(1)}-q.z;
  float roof=${doorFrame.header.toFixed(1)}-26.*smoothstep(220.,600.,-q.z);
  float front=(q.z+956.5-.95*q.y-55.)*.725;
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
 }`,outside=new T.WebGLRenderTarget(1,1,{depthBuffer:!0,samples:4}),lens=new T.ShaderMaterial({uniforms:{...beamUniforms,sceneZ:{value:outside.depthTexture},viewMap:{value:outside.texture},wetness:{value:liquid},basis:{value:new T.Matrix3},origin:{value:eye.position},fov:{value:new T.Vector2},lightPos:{value:new T.Vector4}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:headlightsGLSL+glassOptics+`varying vec2 v;
 uniform sampler2D sceneZ,viewMap,wetness,frontView,leftView,rightView,marks;uniform float tier,lampBounce;
 uniform float exhale;
 uniform sampler2D powderGrain;
 uniform sampler2D paneDepth;
 uniform mat3 basis;uniform vec3 origin;uniform vec4 lightPos;uniform vec2 fov;uniform vec2 lensShift;
 void main(){
 vec3 rd=basis*vec3(((v+lensShift)*2.-1.)*fov,-1.);
 float t=(-956.5-origin.z+.95*origin.y)/min(-.0001,rd.z-.95*rd.y);
 vec3 at=origin+rd*t;
 bool front=at.x>=-524.&&at.x<=1040.;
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
 for(int i=0;i<5;i++){
 float z=endZ*(float(i)+.5)*.2;
 fog+=headlampLight(vec3(0.,1.39,0.)+rd*z/max(.1,-rd.z));
 }
 bg+=fog*endZ*(.00042+.0011*snowDensity);
 }
 if(!front){
 float side=sign(rd.x);
 t=((side<0.?-524.:1040.)-origin.x)/rd.x;
 at=origin+t*rd;px=sideFilm(at);
 if(px.x<0.||px.x>=790.||px.y<0.||px.y>=452.){gl_FragColor=vec4(bg,1.);return;}
 px+=vec2(side>0.?800.:0.,658.);
 }else if(px.y<0.||px.y>649.){gl_FragColor=vec4(bg,1.);return;}
 vec2 stepUV=1./vec2(1600.,1120.),p=px*stepUV;
 vec3 m=texture2D(wetness,p).rgb;
 vec3 sun=normalize(lightPos.xyz-at*.001);
 float halo=pow(max(0.,dot(ray,sun)),14.)*lightPos.w;
 float streak=exp(-abs(ray.y-sun.y)*78.)*halo;
 vec3 warm=vec3(1.,.61,.3)*halo;
 bg+=warm*(.068+.36*m.g+.22*m.b)+vec3(1.,.67,.41)*streak*(.026+.17*m.b+.12*m.g);
 if(max(m.r,max(m.g,m.b))>.012){
 float scatter=.12+.76*smoothstep(.02,.62,bg.b)+.34*lampBounce;
 if(m.g>.012){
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
 vec2 smear=vec2(.0018,.0032);
 vec3 blur=.25*(texture2D(viewMap,v+smear).rgb+texture2D(viewMap,v-smear).rgb+texture2D(viewMap,v+vec2(-smear.x,smear.y)).rgb+texture2D(viewMap,v+vec2(smear.x,-smear.y)).rgb);
 bg=mix(bg,blur*.82+vec3(.14,.17,.21)*scatter+warm*.42,m.b*.74);
 }
 // Backlit granular rims. Keep the opaque centre darker than a thin edge.
 vec3 snow=vec3(.54,.64,.76)*scatter*(.95+.27*(1.-m.r))+warm*.48;
 if(m.r>.012){
  float grain=textureLod(powderGrain,px/690.,0.).r-.5;
  float clump=textureLod(powderGrain,px/3700.,0.).r-.5;
  float drift=textureLod(powderGrain,px/17000.,0.).r-.5;
  float relief=textureLod(wetness,p-vec2(2.,4.)*stepUV,0.).r-m.r;
  float compacted=smoothstep(.845,.97,m.r);
  m.r=min(1.,m.r*1.1);
  m.r=clamp(m.r+m.r*(1.-m.r)*(2.1*grain+1.65*clump),0.,1.);
  snow=(vec3(.158,.176,.198)+vec3(.29,.335,.39)*scatter+warm*.5)*
   (1.11+.35*grain+.36*clump+.23*drift-.42*relief-.15*m.r-.38*compacted);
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
 }`});lens.uniforms.exhale={value:0},lens.uniforms.paneDepth={value:null},lens.uniforms.lensShift={value:new T.Vector2};const glassBackdrop=new T.Mesh(new T.PlaneGeometry(2,2),lens);glassBackdrop.frustumCulled=!1,glassBackdrop.renderOrder=-1e3,glassBackdrop.layers.set(7),eye.layers.enable(7),interior.add(glassBackdrop);const glarePosition=new T.Vector3,glareRotation=new T.Quaternion;function renderGlass(){lens.uniforms.exhale.value=mode==="drive"&&!ui.reduced?.155*(1-heater)*max(0,sin(elapsed*1.72))**3:0,lens.uniforms.paneDepth.value=outside.depthTexture,lens.uniforms.lensShift.value.copy(jitter),eye.updateMatrixWorld(),lens.uniforms.basis.value.setFromMatrix4(eye.matrixWorld);const e=Math.tan(eye.fov*Math.PI/360);lens.uniforms.fov.value.set(eye.aspect*e,e);const r=lens.uniforms.lightPos.value;r.set(0,12,10,0);for(let o=0;o<lamps.length&&lampPower[o]>0;o++){const a=lamps[o];if(a.z>=-2)continue;const i=Math.hypot(a.x,a.z);if(i>=48)continue;const t=lampPower[o]*smoothSnow((-a.z-2)/4)*smoothSnow((48-i)/16);t>r.w&&(fixtureInCabin(glarePosition,a,glareRotation.copy(bodyRotation).invert()),r.set(glarePosition.x,glarePosition.y,glarePosition.z,t))}renderer.setRenderTarget(target)}
