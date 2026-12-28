const lampSpacing=108,firstLamp=18;function hasStreetLight(e){return(e.woods<.32||e.pass>.52)&&e.meadow<.15}function lampAt(e){const a=winterAt(e);return hasStreetLight(a)&&(!a.bay||(e-18)/108%2!==0)}const signalUniforms={tailPower:{value:0},signalFrame:{value:new T.Matrix3},signalState:{value:new T.Vector4},signalBlockers:{value:Array.from({length:4},()=>new T.Vector4)}},signalPose=new T.Matrix4;function aimSignals(){signalUniforms.signalFrame.value.setFromMatrix4(signalPose.makeRotationFromQuaternion(bodyRotation)).transpose(),signalUniforms.tailPower.value=+ignition.running,signalUniforms.signalState.value.set(switches.stopLight,switches.filament,switches.reverseLight,cfg.preset);for(const e of signalUniforms.signalBlockers.value)e.set(0,0,0,0)}function signalBlocker(e,a,s,r){if(cfg.preset<2||e*e+a*a>81)return;const o=signalUniforms.signalBlockers.value;let t=o[0];for(const i of o){if(!i.z){t=i;break}i.x*i.x+i.y*i.y>t.x*t.x+t.y*t.y&&(t=i)}(!t.z||e*e+a*a<t.x*t.x+t.y*t.y)&&t.set(e,a,s,r)}const beamUniforms={...signalUniforms,streetAxes:{value:Array.from({length:9},()=>new T.Vector3)},beamMaps:{value:0},beamDepthA:{value:null},beamDepthB:{value:null},beamClipA:{value:new T.Matrix4},beamClipB:{value:new T.Matrix4},beamPixel:{value:new T.Vector2},lensDepth:{value:new T.Vector2},beamTilt:{value:new T.Vector2},mainBeam:{value:0},snowDensity:{value:0},beamHorizon:{value:new Float32Array(30)},fogBeam:{value:0},hid:{value:new T.Vector2(1,0)},aimLag:{value:new T.Vector2}},lensWeather={powder:new T.Vector2,grit:new T.Vector2,clean(){this.powder.set(0,0),this.grit.set(0,0),beamUniforms.lensDepth.value.set(0,0)},step(e){const a=snowAir.rate*canopyExposure(),s=clamp(speed/28,0,1.4),r=clamp(snowAir.across/15,-.48,.48),o=.012*beamUniforms.hid.value.x+.008*beamUniforms.mainBeam.value;for(let t=0;t<2;t++){const i=t?"y":"x",c=s*(wheels[t].snow||0),v=a*(.002+.021*s)*(1+(t?-r:r))+.076*c,l=this.powder[i],f=this.grit[i];this.powder[i]=clamp(l+e*(v*(1-l)-(o+.009*s)*l),0,1),this.grit[i]=clamp(f+e*(85e-5*s+.004*c)*(1-f),0,1),beamUniforms.lensDepth.value[i]=1.72*this.powder[i]+.82*this.grit[i]}}},autoLights={automaticHigh:!1,manualHigh:null,darkTime:0,fog:!1,flash:0,get high(){return ignition.running&&(this.flash>0||keys.has("KeyJ")||(this.manualHigh??this.automaticHigh))},switchMode(e){this.manualHigh=e?null:!(this.manualHigh??this.automaticHigh)},cutPower(){this.flash=this.darkTime=0,this.manualHigh=null,this.automaticHigh=this.fog=!1,beamUniforms.mainBeam.value=beamUniforms.fogBeam.value=0,beamUniforms.hid.value.set(0,0)},reset(){this.cutPower(),lensWeather.clean(),beamUniforms.aimLag.value.set(0,0),this.pitch=this.roll=null},step(e){if(mode==="drive"&&!startup.active&&lensWeather.step(e),!ignition.running)return;const a=distance,s=max(0,forward),r=snowAir.rate,o=18+Math.ceil((a-18)/108)*108,t=o-108,i=30+min(15,s*.35),c=winterBlock(a).station-a,v=abs(c)<i||a-t<14&&lampAt(t)||o-a<i&&lampAt(o);if(gear<0||forward<20/3.6||v||r>.64)this.automaticHigh=!1,this.darkTime=0;else if(!this.automaticHigh&&(this.darkTime=forward>=30/3.6&&r<.39?this.darkTime+e:0,this.darkTime>=.75)){const n=s*1.05;!(o-a<i+n&&lampAt(o)||c>0&&c<i+n)&&snowfallRate(a+n*cos(yaw-heading(a)),snowAir.time+1.05)<.64&&(this.automaticHigh=!0)}const l=beamUniforms.mainBeam,f=+this.high;l.value+=(f-l.value)*(1-Math.exp(-e/(this.high?.066:.035))),this.flash=max(0,this.flash-e),abs(l.value-f)<.001&&(l.value=f);const h=beamUniforms.fogBeam;h.value+=(+this.fog-h.value)*(1-Math.exp(-e/(this.fog?.056:.045))),abs(h.value-+this.fog)<.001&&(h.value=+this.fog);const d=beamUniforms.hid.value;if(startup.active){const n=startup.sinceFire,p=T.MathUtils.smoothstep(n,0,.052);d.set(p*(.43+.57*T.MathUtils.smoothstep(n,.06,2.24)+.42*Math.exp(-n*9)),p*(1-T.MathUtils.smoothstep(n,.06,1.9)))}else d.set(1,0);d.x*=min(1,coldEngine.bus**3);const m=1-Math.exp(-e/.092);this.pitch??=chassisPitch,this.roll??=chassisRoll,this.pitch+=m*(chassisPitch-this.pitch),this.roll+=m*(chassisRoll-this.roll),beamUniforms.aimLag.value.set(.19*(this.pitch-chassisPitch),.15*(this.roll-chassisRoll))}};function aimHeadlights(){beamUniforms.beamTilt.value.set(chassisPitch,chassisRoll),beamUniforms.snowDensity.value=snowAir.rate;const e=beamUniforms.beamHorizon.value,a=chassisHeave+.64+1.92*chassisPitch,s=cos(yaw-heading(distance));let r=-1;for(let o=0;o<e.length;o++){const t=8*(o+1);r=max(r,(roadHeight(distance+s*(t+1.92))-a)/t),e[o]=r}}const lowBeams=`
uniform vec2 beamTilt,aimLag,hid,lensDepth;
uniform float fogBeam;
const vec3 nightFog=vec3(.103,.144,.207);
const vec3 dippedWhite=vec3(1.11,.987,.818);
const vec3 mainWhite=vec3(1.16,.957,.705);
const vec3 fogWhite=vec3(1.23,.914,.543);
// Body-space optical centres, metres. Each emitter has its own parallax.
// Same reflector and housing on the Seven, two filament positions.
const vec3 dippedSeat=vec3(.509,.615,-2.023);
const vec3 mainSeat=dippedSeat;
const vec3 fogSeat=vec3(.455,.282,-1.945);
vec3 seat(vec3 centre,float side){return vec3(side*centre.x,centre.yz);}
vec2 angles(vec3 ray){
 float z=max(.08,-ray.z);
 return vec2(ray.x/z,(ray.y-ray.x*aimLag.y)/z+aimLag.x);
}
// Shield for right-hand traffic. The small dispersive strip belongs
// to the actual edge of the projector, not to the camera.
vec3 projector(vec3 ray,float side){
 float d=-ray.z;
 if(d<=0.||d>=88.)return vec3(0.);
 vec2 a=angles(ray);
 float az=a.x-side*.028-.007;
 float cut=-.0126+.0096*smoothstep(-.028,.051,az)+side*.0015;
 float below=cut-a.y;
 float shoulder=smoothstep(.15,.55,abs(az));
 float blur=.0032+.018/d+.006*shoulder;
 float shade=smoothstep(-blur,blur,below);
 float edge=1.-smoothstep(.0,1.3*blur,abs(below+.32*blur));
 float fan=1.-smoothstep(.24,.69,abs(az));
 float focus=1./(1.+62.*az*az+625.*(below-.016)*(below-.016));
 float fill=1.-smoothstep(.105,.38,below);
 // Fluted glass spreads a warm skirt across the verge. The inner
 // reflector sends a tighter patch just below the cut-off.
 float rib=az-.118*side;
 float stripe=1./(1.+130.*rib*rib+410.*(below-.058)*(below-.058));
 float field=fan*(.278*fill+.702*focus+.113*stripe+.095*shoulder*fill);
 float range=smoothstep(.2,2.,d)*(1.-smoothstep(54.,88.,d))/(1.+.00135*dot(ray,ray));
 vec3 tint=mix(dippedWhite,vec3(.93,1.,1.16),hid.y);
 vec3 mask=tint*tint*shade+vec3(.04,.029,.016)*edge;
 return mask*hid.x*field*field*range;
}
float highProjector(vec3 ray,float side){
 float d=-ray.z;
 if(d<=0.||d>=224.)return 0.;
 vec2 a=angles(ray)-vec2(.007*side,-.003);
 float spread=dot(a*a,vec2(1.,5.4));
 float core=1./(1.+151.*spread);
 float skirt=1.-smoothstep(.065,.30,sqrt(spread));
 float field=(.14+.86*core)*skirt;
 return .69*field*field*smoothstep(.5,2.,d)*(1.-smoothstep(182.,224.,d))/(1.+.00048*dot(ray,ray));
}
float fogProjector(vec3 ray,float side){
 float d=-ray.z;
 if(fogBeam<=0.||d<=0.||d>32.)return 0.;
 vec2 a=angles(ray);
 float fan=1.-smoothstep(.44,1.43,abs(a.x-side*.255));
 float band=smoothstep(.003,.016,-a.y)*(1.-smoothstep(.13,.48,-a.y));
 float range=smoothstep(.12,1.05,d)*(1.-smoothstep(19.,32.,d));
 return fogBeam*.36*fan*band*range/(1.+.01*dot(ray,ray));
}`,signalsGLSL=`
uniform mat3 signalFrame;
uniform float tailPower;
uniform vec4 signalState; // brake, incandescent turn output, reverse, preset
uniform vec4 signalBlockers[4]; // road x,z, radius, height of top
const vec3 ruby=vec3(1.,.008,.003);
const vec3 amber=vec3(1.,.265,.008);
const vec3 reverseWhite=vec3(1.,.92,.76);
vec3 turnLight(float level){
 return level*mix(vec3(1.,.14,.003),amber,smoothstep(.04,.9,level));
}
float signalVisibility(vec3 source,vec3 ray){
 float visible=1.;
 if(signalState.w>1.5){
  for(int i=0;i<4;i++){
   vec4 b=signalBlockers[i];
   if(b.z==0.)break;
   float t=clamp(dot(b.xy-source.xz,ray.xz)/max(.001,dot(ray.xz,ray.xz)),0.,1.);
   vec3 q=source+t*ray;
   float blur=.025+.13*t;
   float edge=max(length(q.xz-b.xy)-b.z,q.y-b.w);
   visible*=mix(1.,smoothstep(-blur,blur,edge),1.-smoothstep(.88,1.,t));
  }
 }
 return visible;
}
vec3 lampFlux(vec3 p,vec3 source,vec2 axis,vec3 cd,float reach,
              vec3 n,vec3 v,float wet,float rough,vec3 albedo){
 vec3 ray=p-source;
 float d2=dot(ray,ray);
 if(d2>=reach*reach)return vec3(0.);
 vec3 dir=ray*inversesqrt(max(.0001,d2));
 float facing=dot(dir.xz,axis);
 if(facing<=0.)return vec3(0.);
 float lobe=smoothstep(0.,.48,facing)*(.22+.78*facing*facing)/(1.+3.*dir.y*dir.y);
 float range=1.-smoothstep(.41,1.,d2/(reach*reach));
 vec3 response=albedo*(dot(n,n)<.01?1.:max(0.,dot(n,-dir)));
#ifdef SIGNAL_GROUND
 if(wet>.01&&signalState.w>.5)
  response+=vec3(wet*min(8.,3.14159265*fixtureSpecular(n,v,-dir,rough,1.31,d2)));
#endif
 float visibility=signalVisibility(source*signalFrame,ray*signalFrame);
 return cd*(.066*lobe*range*visibility*response/(d2+.048));
}
vec3 signals(vec3 point,vec3 normal,vec3 viewDir,float wet,float rough,vec3 albedo){
 if(tailPower<=0.||abs(point.x)>13.||point.z>15.||point.z< -10.||abs(point.y)>8.)return vec3(0.);
 vec3 p=signalFrame*point,n=signalFrame*normal,v=signalFrame*viewDir;
 if(p.z<=1.92&&signalState.y<=0.)return vec3(0.);
 vec3 energy=vec3(0.);
 float brake=signalState.x;
 if(brake>0.&&p.z>2.42)
  energy+=lampFlux(p,vec3(0.,1.051,1.76),vec2(0.,1.),
   ruby*brake*24.*smoothstep(2.42,3.02,p.z),8.5,n,v,wet,rough,albedo);
 for(int i=0;i<2;i++){
  float s=i==0?-1.:1.;
  if(p.z>1.92){
   float aft=smoothstep(1.92,2.7,p.z);
   vec3 red=ruby*(5.+35.*brake)*aft;
   energy+=lampFlux(p,vec3(.549*s,.784,2.42),vec2(.092*s,.996),red,8.,n,v,wet,rough,albedo);
   energy+=lampFlux(p,vec3(.685*s,.777,2.39),vec2(.315*s,.949),red,8.,n,v,wet,rough,albedo);
   if(signalState.z>0.)
    energy+=lampFlux(p,vec3(.456*s,.677,2.41),vec2(.055*s,.998),reverseWhite*102.*aft*signalState.z,12.,n,v,wet,rough,albedo);
  }
  if(signalState.y>0.){
   vec3 turn=turnLight(signalState.y);
   // Wrap-around corners emit aft/forward and outboard. Clip the
   // inboard half-space to avoid shining through the boot or engine.
   float outboard=smoothstep(.78,1.14,s*p.x);
   if(p.z>2.25||outboard>0.)
    energy+=lampFlux(p,vec3(.716*s,.658,2.36),vec2(.46*s,.888),turn*52.*max(outboard,smoothstep(2.25,2.63,p.z)),7.,n,v,wet,rough,albedo);
   if(p.z< -1.66||outboard>0.)
    energy+=lampFlux(p,vec3(.77*s,.656,-1.79),vec2(.59*s,-.807),turn*56.*max(outboard,smoothstep(1.66,2.11,-p.z)),7.,n,v,wet,rough,albedo);
   if(s*p.x>.87)
    energy+=lampFlux(p,vec3(.87*s,.728,-.762),vec2(s,0.),turn*7.,3.,n,v,wet,rough,albedo);
  }
 }
 return energy;
}
vec3 signals(vec3 p,vec3 n,vec3 v,float wet,float rough){
 return signals(p,n,v,wet,rough,vec3(1.));
}
vec3 signalAir(vec3 p){
 return sqrt(signals(p,vec3(0.),vec3(0.),0.,1.));
}
`,panelSignalsGLSL=signalsGLSL+`
vec3 panelSignals(vec3 p,vec3 normal,vec3 eye){
 vec3 q=signalFrame*p,n=signalFrame*normal,v=signalFrame*eye;
 float s=sign(q.x);
 q.x=abs(q.x);n.x*=s;v.x*=s;
 bool rear=q.z>1.45,front=q.z< -1.32;
 vec3 source=rear?vec3(.69,.69,2.4):front?vec3(.77,.656,-1.79):vec3(.87,.728,-.762);
 vec3 d=source-q;
 vec3 heat=turnLight(signalState.y);
 if(rear)heat+=ruby*(.16*tailPower+signalState.x)+reverseWhite*signalState.z;
 float nearLens=1./(1.+60.*dot(d,d));
 float panel=rear?smoothstep(1.45,2.25,q.z):front?smoothstep(1.32,1.75,-q.z):smoothstep(.59,.87,q.x);
 vec3 result=heat*(.094*nearLens*nearLens*panel);
 if(signalState.w<.5||dot(heat,heat)<.0001)return result;
 vec3 ground=rear?vec3(.86,0.,3.32):front?vec3(1.34,0.,-2.52):vec3(1.5,0.,-.76);
 vec3 delta=ground-q;
 float r2=dot(delta,delta)+.04;
 vec3 l=delta*inversesqrt(r2);
 vec3 bounce=heat*.079;
 if(signalState.w>1.5){
  ground.x*=s;
  bounce=.094*signals(ground*signalFrame,vec3(0.,1.,0.),vec3(0.),0.,1.);
 }
 float diffuse=max(0.,dot(n,l));
 float coat=pow(max(0.,dot(reflect(-v,n),l)),9.);
 return result+panel*bounce*(diffuse+.43*coat)*max(0.,-l.y)/(1.+r2);
}
`,streetGLSL=`
// xy = orientation, z = fixture warmth. Apron lights are omnidirectional.
uniform vec3 streetAxes[9];
vec3 streetTint(vec3 axis){
 vec3 warm=mix(vec3(1.,.72,.49),vec3(1.,.43,.148),axis.z);
 return mix(vec3(.8,.88,1.),warm,dot(axis.xy,axis.xy));
}
// Broad lobes reach along the road. The housing shields the upper
// hemisphere and the verge behind it.
float streetFlux(vec3 delta,float power,vec3 fixture){
 vec2 axis=fixture.xy;
 float d2=max(1.,dot(delta,delta));
 if(delta.y<=0.||d2>=1296.)return 0.;
 vec3 dir=delta*inversesqrt(d2);
 float along=dot(dir.xz,vec2(axis.y,-axis.x));
 float across=-dot(dir.xz,axis);
 float road=1.+.84*smoothstep(.15,.83,abs(along));
 float shield=mix(.14,1.,smoothstep(-.6,.32,across));
 float optic=mix(1.,road*shield,dot(axis,axis));
 float down=smoothstep(.02,.31,dir.y)*(.31+.69*dir.y);
 return 78.*power*optic*down*(1.-smoothstep(324.,1296.,d2))/d2;
}
`,headlightsGLSL=mobileGLSL+lowBeams+signalsGLSL+streetGLSL+`
uniform float mainBeam,snowDensity,beamHorizon[30];
uniform sampler2D beamDepthA,beamDepthB;
uniform mat4 beamClipA,beamClipB;
uniform vec2 beamPixel;
uniform float beamMaps;
float beamOcclusion(sampler2D depths,vec4 projected){
 if(projected.w<=.28)return 1.;
 vec3 uvz=.5+.5*projected.xyz/projected.w;
 float edge=max(abs(uvz.x-.5),abs(uvz.y-.5));
 if(edge>.497)return 1.;
 vec2 f=fract(uvz.xy/beamPixel-.5);
 vec2 base=uvz.xy-f*beamPixel;
 float z=uvz.z-.000001;
 float a=step(z,texture2D(depths,base).r);
 float b=step(z,texture2D(depths,base+vec2(beamPixel.x,0.)).r);
 float c=step(z,texture2D(depths,base+vec2(0.,beamPixel.y)).r);
 float d=step(z,texture2D(depths,base+beamPixel).r);
 float lit=mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
 return mix(.055+.945*lit,1.,smoothstep(.44,.497,edge));
}
vec2 beamVisibility(vec3 p){
 if(beamMaps<.5||p.z> -2.12||p.z< -226.)return vec2(1.);
 // Keep the receiver clear of the snow and of its own reflector.
 vec4 r=vec4(p+vec3(0.,.012-.00165*p.z,.066),1.);
 float a=beamOcclusion(beamDepthA,beamClipA*r);
#ifdef SZ_MOBILE
 // Both projectors share the central depth map.
 return vec2(a);
#else
 return vec2(a,beamMaps>1.5?beamOcclusion(beamDepthB,beamClipB*r):a);
#endif
}
// The projector cut-off controls the long beam. A weaker, broad lobe
// below it accounts for foreground light from the outer lens and bezel.
vec3 foregroundLit(vec3 point,vec3 normal,vec3 eye,float wet,float rough,vec2 visible,vec3 albedo){
 if(point.z> -1.65||point.z< -11.||abs(point.x)>9.)return vec3(0.);
 vec3 p=signalFrame*point,n=signalFrame*normal,v=signalFrame*eye;
 vec3 flux=vec3(0.);
 if(p.y>=.82)return vec3(0.);
 for(int i=0;i<2;i++){
  float s=i==0?-1.:1.;
  vec3 source=seat(dippedSeat,s);
  float below=1.-smoothstep(.42,.82,p.y);
  flux+=visible[i]*exp(-lensDepth[i])*lampFlux(p,source,vec2(.17*s,-.985),dippedWhite*dippedWhite*(18.*hid.x+5.*mainBeam)*below,8.5,n,v,wet,rough,albedo);
 }
 return flux;
}
vec3 foregroundFlux(vec3 point,vec3 normal,vec3 eye,float wet,float rough,vec3 albedo){
 if(point.z> -1.65||point.z< -11.||abs(point.x)>9.)return vec3(0.);
 return foregroundLit(point,normal,eye,wet,rough,beamVisibility(point),albedo);
}
vec3 foregroundFlux(vec3 p,vec3 n,vec3 v,float wet,float rough){
 return foregroundFlux(p,n,v,wet,rough,vec3(1.));
}
#ifdef SIGNAL_GROUND
float iceGlint(vec3 emitter,vec3 point,vec3 n,vec3 v,float rough){
 vec3 delta=emitter-point;
 float d2=max(.01,dot(delta,delta));
 return min(8.,3.14159265*fixtureSpecular(n,v,delta*inversesqrt(d2),rough,1.31,d2));
}
#endif
vec3 headlampLight(vec3 p,vec3 normal,vec3 viewDir,float wet,float rough,out vec3 reflected){
 reflected=vec3(0.);
 if(p.z>=-1.6)return vec3(0.);
 vec3 q=signalFrame*p,energy=vec3(0.);
 // All projector lobes are exactly zero beyond these body-space limits.
 // Keep the near halo and the wide fog lamps inside the evaluated range.
 if(q.z< -(mainBeam>0.?226.:90.)&&p.z< -11.)return vec3(0.);
 vec2 visible=beamVisibility(p);
 if(visible.x+visible.y<=0.)return vec3(0.);
 for(int i=0;i<2;i++){
  float s=i==0?-1.:1.;
  vec3 dipped=seat(dippedSeat,s),main=seat(mainSeat,s),fog=seat(fogSeat,s);
  float transmission=exp(-lensDepth[i]);
  vec3 low=transmission*projector(q-dipped,s);
  vec3 high=mainBeam>0.?transmission*mainWhite*mainWhite*mainBeam*highProjector(q-main,s):vec3(0.);
#ifdef SZ_MOBILE
  vec3 fogLight=vec3(0.);
  if(fogBeam>0.&&q.z> -35.)fogLight=fogWhite*fogWhite*fogProjector(q-fog,s)*exp(-1.32*lensDepth[i]);
#else
  vec3 fogLight=fogWhite*fogWhite*fogProjector(q-fog,s)*exp(-1.32*lensDepth[i]);
#endif
  vec3 direct=low+high+fogLight;
#ifdef SIGNAL_GROUND
#ifdef SZ_MOBILE
  if(wet>.01&&signalState.w>.5&&dot(direct,direct)>0.){
#else
  if(wet>.01&&signalState.w>.5){
#endif
   vec3 n=signalFrame*normal,v=signalFrame*viewDir;
   reflected+=visible[i]*wet*(low*iceGlint(dipped,q,n,v,rough)+
    (mainBeam>0.?high*iceGlint(main,q,n,v,rough):vec3(0.))+
    (fogBeam>0.?fogLight*iceGlint(fog,q,n,v,rough):vec3(0.)));
  }
#endif
  // Redirect a small fraction of the intercepted light into a soft veil.
  if(lensDepth[i]>.002&&q.z> -36.){
   vec3 r=q-dipped;
   vec2 spread=angles(r);
   float halo=smoothstep(.04,.9,-r.z)*(1.-smoothstep(22.,36.,-q.z));
   halo/=1.+dot(spread*spread,vec2(4.,15.))+.024*dot(r,r);
   direct+=halo*(1.-transmission)*(.024*hid.x*dippedWhite+.049*mainBeam*mainWhite+.016*fogBeam*fogWhite);
  }
  energy+=visible[i]*direct;
 }
#ifndef SIGNAL_GROUND
 if(p.z> -11.)energy+=.25*foregroundLit(p,vec3(0.),vec3(0.),0.,1.,visible,vec3(1.));
#endif
 float transmittance=exp(-.044*snowDensity*max(0.,-q.z-1.92));
 reflected*=transmittance;
 return sqrt(energy*transmittance);
}
vec3 headlampLight(vec3 p){
 vec3 unused;
 return headlampLight(p,vec3(0.),vec3(0.),0.,1.,unused);
}
// Return from airborne clusters. The high beam also reaches crystals
// above the dipped cut-off. Dense squalls scatter part of that energy
// back towards the driver, especially at short range.
vec3 snowReturn(vec3 p){
 float cloud=snowDensity*snowDensity*(1.-smoothstep(5.,33.,-p.z));
 float veil=cloud*(.13+.86*mainBeam);
 return headlampLight(p)*(1.+veil);
}
float crestShadow(vec3 p){
 float d=-p.z-1.92;
 if(d<14.)return 1.;
 float index=clamp((d-14.)/8.,0.,28.999);
 int i=int(index);
 float slope=mix(beamHorizon[i],beamHorizon[i+1],fract(index));
 float clearance=p.y-(.64+1.92*beamTilt.x+slope*d);
 return smoothstep(-.16,.025,clearance);
}
`;
