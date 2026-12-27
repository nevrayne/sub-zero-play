const panelWeather={snow:0,dirt:0,wet:0,depthMM:0,reset(){this.depthMM=this.snow=this.dirt=this.wet=0},advance(e){const i=canopyExposure(),m=snowAir.rate,x=m*i,d=bonnetSnow.airSpeed(),f=1e3*snowFlux(m)*e*i*(1-smoothSnow((d-2)/11));bonnetSnow.collect(f,e);const v=min(1,speed/36);let u=0;for(const c of wheels)u+=c.snow;const r=v*clamp(bankLoad/4e3+u,0,1);this.wet+=(.45*x+.55*r-this.wet)*(1-Math.exp(-e*(.24+.13*r)));const z=max(0,d*d-49)/625;this.depthMM=clamp(this.depthMM+f+e*(.42*r-z*(.55+.24*this.depthMM)),0,45),this.snow=1-Math.exp(-this.depthMM/3),this.dirt=clamp(this.dirt+e*(v*.004+.022*r)*(1-this.dirt),0,1)}};function finishExterior(e){const{root:i}=e,m=createBodyProbe(),x=createBodyShadow(),d=new Map,f=new Map,{W:v,H:u,step:r,D0:z}=bonnetSnow.grid,c=new T.DataTexture(new Uint8Array(v*u),v,u,T.RedFormat);c.minFilter=c.magFilter=T.LinearFilter;const D=new T.Vector4,L=new T.Vector4;let N=-1;const b={...x.uniforms,compression:{value:D},sidewall:{value:e.sidewall},lights:uniforms.lights,lampPower:uniforms.lampPower,...m.uniforms,...signalUniforms,streetAxes:beamUniforms.streetAxes,lensDepth:beamUniforms.lensDepth,fogPower:beamUniforms.fogBeam,hidPower:beamUniforms.hid,mainPower:beamUniforms.mainBeam,wet:{value:0},bonnet:{value:c},arches:{value:L},grid:{value:new T.Vector3(r*v,r*u,z-r*.5).multiplyScalar(.001)},grain:uniforms.grain,localFrame:{value:new T.Matrix3},deposits:{value:new T.Vector2}},q=exteriorOptics+silverPaintGLSL+bodyProbeGLSL+bodyShadowGLSL+panelSignalsGLSL+streetGLSL+`
 uniform vec3 lights[9],tint,glow;
 uniform float lampPower[9],metal,rough,coat,opacity,pane,label,reflector,opticalCover,projector,bowl;
 uniform vec2 deposits,lensDepth,hidPower;
 uniform vec4 arches;
 uniform float fogPower,mainPower,auxiliary;
 uniform float paneId,liner,wet;
 uniform sampler2D windowFilm;
 uniform float carbon,tyre,rim,rotor;
 uniform sampler2D grain,ink,bonnet,sidewall;
 uniform vec3 grid;
 uniform mat3 localFrame;
 varying vec3 p,n,local,partPoint;
 varying vec2 st;
 // Approximate the flake reflection cone from the live probe. Sample
 // neighbouring directions across cube boundaries as well as a wider mip.
 vec3 broadReflection(vec3 r,float lod){
  vec3 axis=abs(r.y)<.92?vec3(0.,1.,0.):vec3(1.,0.,0.);
  vec3 u=normalize(cross(r,axis))*(alloyRough*alloyRough);
  vec3 w=cross(r,u);
  return .4*incident(r,lod)+.15*(incident(r+u,lod)+incident(r-u,lod)
            +incident(r+w,lod)+incident(r-w,lod));
 }
 // Two-over-two carbon twill under resin. Fade the weave when a pixel
 // spans several tows rather than drawing a high-frequency checkerboard.
 float twill(vec2 pos){
  vec2 uv=vec2(pos.x+pos.y,pos.y-pos.x)*204.;
  float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
  float strand=step(2.,mod(floor(uv.x)-floor(uv.y),4.));
  float across=mix(uv.x,uv.y,strand);
  return (1.-smoothstep(.18,.84,footprint))*
   (.36*(strand-.5)-.27*cos(6.2831853*across));
 }
 void main(){
  vec3 v=normalize(cameraPosition-p);
  vec3 N=faceforward(normalize(n),-v,normalize(n));
  vec3 facet=cross(dFdx(p),dFdy(p));
  facet/=max(length(facet),1e-10);
  N=normalize(mix(N,facet,.65-.43*pane));
  float nv=clamp(dot(N,v),0.,1.);
  vec3 r=reflect(-v,N);
  float f=dielectricF(nv,1.51);
  float resolution=float(textureSize(environment,0).x);
  float lastMip=log2(resolution);
  vec3 diffuse=incident(toTrack*N,lastMip-1.);
  vec3 base=tint;
  float micro=rough;
  if(carbon>.5){
   float weave=twill(local.xz);
   base*=1.+weave;
   micro+=.07*weave;
  }
  // Coordinates on rotating assemblies are measured before wheel motion.
  if(tyre+rotor+rim>.5){
   float radius=length(partPoint.xy);
   float grainSize=texture2D(grain,partPoint.xy*.0018).r-.5;
   if(rotor>.5){
    float resolved=1.-smoothstep(.5,3.,fwidth(radius));
    micro+=.097*cos(radius*2.2)*resolved;
    base*=.69+.22*smoothstep(80.,101.,radius);
   }
   if(tyre>.5){
    if(partPoint.z>108.&&radius>236.&&radius<288.){
     vec2 uv=vec2(.5-atan(partPoint.y,partPoint.x)/6.2831853,(radius-236.)/52.);
     float stamp=texture2D(sidewall,uv).r;
     float bevel=stamp-texture2D(sidewall,uv+vec2(.001,.022)).r;
     base*=1.+.27*stamp+.8*bevel;
     micro-=.09*stamp;
    }
    micro+=grainSize*.17;
    base*=(1.+grainSize*.36)*(.65+.35*smoothstep(218.,250.,radius));
   }
   if(rim>.5)base*=.78+.22*smoothstep(48.,97.,radius);
  }
  if(label>.5){
   vec4 decal=texture2D(ink,st);
   if(decal.a<.45)discard;
   base*=pow(decal.rgb,vec3(2.2));
  }
  float ao=smoothstep(.04,.57,local.y);
  float exposure=(.42+.58*ao)*contactShade(local);
  vec3 bounce=vec3(.058,.079,.12)*(.6+.4*N.y);
  vec3 ambient=exposure*(bounce+min(diffuse,vec3(.42))*.64);
  vec3 direct=vec3(0.),spec=vec3(0.),lit=vec3(0.);
  SilverPaint paint;
  if(coat>.5){
   paint=coolSilver(grain,local,transpose(localFrame),N,base);
   float wetSill=wet*(1.-smoothstep(.2,.73,local.y));
   paint.roughness=mix(paint.roughness,.074,wetSill);
   paint.colour*=1.-.24*wetSill;
   vec3 clearRay=parallax(reflect(-v,paint.clearN),p);
   float clearLod=log2(max(1.,.52*resolution*paint.roughness*paint.roughness));
   float broadLod=log2(max(1.,.48*resolution*alloyRough*alloyRough));
   // Match the probe's scenery exposure to the brighter analytical lamps.
   // Preserve detail in trees and snow but limit duplicated fixture energy.
   vec3 radiance=incident(clearRay,clearLod);
   vec3 sharp=2.95*radiance/(1.+.38*radiance);
   vec3 broad=1.95*broadReflection(clearRay,broadLod);
   float occluder=bodyReflection(local,localFrame*r);
   sharp=mix(sharp,vec3(.043,.047,.051),occluder);
   broad*=1.-.25*occluder;
   // At glancing angles aluminium platelets darken under the clear coat.
   // Preserve the grazing reflection and its sharp silhouette separately.
   paint.colour*=.82+.24*sqrt(nv);
   paint.flake=clamp(paint.flake+.08*(1.-nv),0.,1.);
   lit=exposure*silverEnvironment(paint,v,
     1.38*bounce+min(diffuse,vec3(.6)),broad+bounce*.52,sharp);
  }else{
   float lod=log2(max(1.,.42*resolution*micro*micro));
   vec3 env=incident(micro<.5?parallax(r,p):toTrack*r,lod);
   vec3 conductor=mix(base,vec3(1.),pow(1.-nv,5.));
   spec=(1.68*env+metal*.46*ambient)*mix(vec3(f),conductor,metal)*(1.-.55*micro);
   if(pane>.5){
    // Air/glass boundaries on both sides. The tinted pane also adds
    // a small diffuse component to the image of the cabin.
    spec=(env*2.8+bounce*.41)*(2.*f/(1.+f));
   }
  }
  for(int i=0;i<9;i++){
   if(lampPower[i]<=0.)break;
   vec3 d=lights[i]-p;
   float d2=max(dot(d,d),1.);
   if(d2>1296.)continue;
   vec3 l=d*inversesqrt(d2);
   vec3 flux=streetTint(streetAxes[i])*streetFlux(d,lampPower[i],streetAxes[i]);
   if(i==shadowIndex)flux*=visibility(p,N,l);
   direct+=flux*max(0.,dot(N,l));
   if(coat>.5)lit+=flux*3.14159265*silverLamp(paint,N,v,l,d2);
   else if(dot(N,l)>0.){
    vec3 h=normalize(v+l);
    float vh=clamp(dot(v,h),0.,1.);
    vec3 conductor=mix(base,vec3(1.),pow(1.-vh,5.));
    vec3 fresnel=mix(vec3(dielectricF(vh,1.51)),conductor,metal);
    float lobe=microfacetLobe(nv,dot(N,l),clamp(dot(N,h),0.,1.),d2,max(.13,micro));
    spec+=flux*fresnel*lobe;
   }
  }
  if(coat<.5){
   lit=base*(ambient+direct)*(1.-metal)*(1.-f)+spec;
   if(tyre+rotor+rim>.5)lit*=.44+.56*smoothstep(.02,.36,local.y);
  }
  if(coat>.5||label>.5)lit+=base*panelSignals(p,N,v);
  float filmDepth=local.x<0.?lensDepth.x:lensDepth.y;
  float passLight=exp(-filmDepth);
  if(coat>.5&&local.z< -1.53){
   vec3 q=vec3(abs(local.x),local.y,local.z);
   vec3 dl=q-vec3(.616,.648,-1.91),df=q-vec3(.455,.282,-1.945);
   vec3 pool=vec3(1.,.86,.68)*(.088*hidPower.x+.063*mainPower)/(1.+76.*dot(dl,dl));
   pool+=vec3(1.,.57,.22)*fogPower*.13/(1.+112.*dot(df,df));
   lit+=base*passLight*pool*smoothstep(1.53,1.81,-local.z);
  }
  if(local.z>2.32&&local.y<.53&&abs(local.x)<.42){
   vec3 under=vec3(abs(local.x)-.146,.527-local.y,2.433-local.z);
   float downward=smoothstep(.0,.046,under.y);
   lit+=base*vec3(1.,.87,.68)*(.006*downward/(.009+dot(under,under)));
  }
  float alpha=opacity;
  if(pane>.5){
   float edge=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
   float seal=1.-smoothstep(.006,.026,edge);
   // Ceramic border dots taper towards the clear part of the glass.
   float dots=1.-smoothstep(.17,.32,length(fract(st*vec2(117.,55.))-.5));
   seal=max(seal,dots*(1.-smoothstep(.021,.046,edge))*(1.-smoothstep(.002,.011,fwidth(edge))));
   float thickness=.0046/max(.16,nv);
   spec*=exp(-vec3(5.,1.,2.)*thickness);
   alpha=mix(opacity+(1.-opacity)*2.*f/(1.+f),.96,seal);
   lit=(base*ambient+spec/max(alpha,.1))*(1.-.82*seal);
   alpha=min(1.,alpha+.9*thickness);
  }
  if(opticalCover>.5){
   // Blend in the scene's sqrt-radiance buffer. Use the clear plastic's
   // grazing reflection for both covers without obscuring unlit reflectors.
   float reflection=dielectricF(nv,1.58);
   alpha=opacity+(1.-opacity)*reflection;
   vec3 secondary=incident(parallax(reflect(-v,normalize(N+.024*(v-nv*N))),p),1.);
   lit=(spec+(.32*secondary+vec3(.018,.026,.037))*reflection)/max(alpha,.08);
   float rimDistance=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
   alpha=mix(alpha,.58,1.-smoothstep(.0,.019,rimDistance));
  }
  if(paneId>.5){
   // Matching windshield UVs include the same margin as the external blades.
   vec2 atlasUV=paneId<1.5 ? vec2(st.x*1564.,650.*(1.-clamp((st.y-.016)/.94,0.,1.)))
                         : vec2((paneId>2.5?800.:0.)+790.*st.x,658.+452.*(1.-st.y));
   vec2 filmUV=clamp(atlasUV,vec2(1.),vec2(1599.,1119.))/vec2(1600.,1120.);
   if(paneId>3.5)filmUV=paneId<4.5?st:vec2(.5+.5*st.x,st.y);
   vec3 film=texture2D(windowFilm,filmUV).rgb;
   float water=clamp(.65*film.g+.32*film.b,0.,1.);
   lit=mix(lit,2.*spec+ambient,water);
   lit=mix(lit,vec3(.85,.91,1.)*(ambient+direct),film.r);
   alpha=mix(alpha,1.,max(film.r,water*.35));
  }
  bool frontLens=opticalCover>.5&&local.z< -1.3;
  if(frontLens){
   bool fogLens=local.y<.46;
   float coverage=1.-exp(-filmDepth*(fogLens?1.32:1.));
   vec2 q=local.xy*vec2(.31,.22);
   float fleck=.6*texture2D(grain,q).r+.4*texture2D(grain,q*.17).r;
   float layer=coverage*smoothstep(.08,.84,fleck+.23*coverage);
   vec3 diffusion=fogLens?vec3(1.,.55,.18)*fogPower:vec3(1.,.9,.75)*(.64*hidPower.x+.56*mainPower);
   lit+=layer*(vec3(.46,.51,.55)*(ambient+direct)+.42*diffusion);
   alpha=mix(alpha,1.,layer*.6);
  }
  float linerDepth=local.z<.24?(local.x<0.?arches.x:arches.y):(local.x<0.?arches.z:arches.w);
  if(!frontLens&&(coat+pane+opticalCover+liner)>.5 && (deposits.x+deposits.y+linerDepth>0.||wet>0.)){
   vec2 q=vec2(local.x+.73*local.z,local.y+.17*local.z);
   float grains=texture2D(grain,q*.38).r;
   float lumps=texture2D(grain,q*.029).r;
   float fleck=.47*grains+.53*lumps;
   float low=1.-smoothstep(.15,.83,local.y+.32*(fleck-.5));
   float trailing=local.z<1.515?local.z+1.11:local.z-1.515;
   float spray=smoothstep(.22,.48,trailing)*(1.-smoothstep(.54,1.58,trailing));
   spray*=smoothstep(.62,.81,abs(local.x))*(1.-smoothstep(.33,.9,local.y-.21*trailing));
   float mask=clamp(.48*low+spray+.84*liner+.42*opticalCover,0.,1.);
   float muck=deposits.y*mask*(.46+.54*grains);
   float salt=1.-smoothstep(.0,.062,abs(local.y-.17-.34*mask*deposits.y-.16*(lumps-.5)));
   vec3 residue=mix(vec3(.123,.101,.092),vec3(.47,.46,.43),salt*(1.-wet));
   lit=mix(lit,residue*(ambient+direct),muck);
   alpha=mix(alpha,1.,muck*.82);
   float layer=deposits.x*smoothstep(.22,.91,(localFrame*N).y)*(.45+.55*coat);
   layer+=deposits.x*(.47*low+.61*spray+.23*opticalCover+liner);
   layer+=.54*deposits.x*(1.-contactShade(local));
   // Follow the wheel opening and the trailing lower edge of the sill.
   float axle=local.z<.24?-1.11:1.515;
   float radius=length(vec2(local.z-axle,local.y-.32165));
   float arch=1.-smoothstep(.028,.12,abs(radius-.387)+.084*(lumps-.5));
   float flank=smoothstep(.62,.81,abs(local.x));
   layer+=linerDepth*max(liner,flank*arch+.58*spray)*(.71+.68*lumps);
   if(paneId>.5)layer=0.;
   if(local.z<-.83&&local.y>.71&&coat>.5){
    vec2 sampleAt=vec2(.5+local.x/grid.x,(-local.z*1.17-grid.z)/grid.y);
    layer=texture2D(bonnet,sampleAt).r*1.8;
   }
   float snow=smoothstep(.36,.64,layer+.69*(fleck-.5));
   vec3 ice=(ambient+direct)*vec3(.84,.9,1.)*(.74+.44*grains);
   lit=mix(lit,ice,snow);
   alpha=mix(alpha,1.,snow);
  }
  if(label>.5&&local.z>2.&&local.y>.56){
   vec2 pitch=1./vec2(textureSize(ink,0));
   float edge=texture2D(ink,st-1.6*pitch).a-texture2D(ink,st+1.6*pitch).a;
   lit+=base*(.035+.18*max(0.,edge))+.28*incident(parallax(r,p),1.)*(1.-.6*abs(edge));
  }
  vec3 emission=glow;
  if(projector+bowl>.5)emission*=passLight;
  if(auxiliary>.5)emission*=exp(-1.32*filmDepth);
  if(projector>.5){
   float radius=st.y;
   float axial=pow(clamp(-(localFrame*v).z,0.,1.),22.);
   vec3 eyeRay=localFrame*v;
   vec2 pupil=radius*vec2(cos(st.x*6.2831853),sin(st.x*6.2831853));
   vec2 offset=pupil-.43*eyeRay.xy*vec2(sign(local.x),1.);
   float focus=exp(-dot(offset,offset)*5.1);
   float fringe=exp(-pow(abs(radius-.819)*17.,2.));
   float edge=1.-smoothstep(.77,1.,radius);
   emission*=edge*(.075+.13*fringe+focus*(1.15+2.35*axial))*(.28+.72*nv);
   lit+=vec3(.12,.19,.28)*smoothstep(.76,.97,radius)*nv;
  }
  if(bowl>.5){
   vec3 axis=transpose(localFrame)*vec3(0.,0.,-1.);
   float tilt=pow(clamp(dot(N,normalize(v+axis)),0.,1.),12.);
   float glint=pow(abs(2.*st.x-1.),3.);
   emission*=.102+tilt*(.41+.74*glint)+.21*exp(-st.y*st.y*12.);
   lit+=vec3(.11,.12,.14)*tilt*(.25+glint);
  }
  if(reflector>1.5){
   float bulb=local.z>0.?.29:.66;
   emission*=.43+.4*nv+.8*exp(-pow(abs(st.x-bulb)*6.,2.));
  }else if(reflector>.5){
   // Polar mesh coordinates keep the focus and prism rings centred as
   // the individual optical axes rotate around the rear quarter.
   float radial=st.y;
   float fade=1.-smoothstep(.025,.19,fwidth(radial));
   float ribs=.14*cos(radial*56.549)+.11*cos(st.x*201.062);
   float facet=cos(113.097*st.x+4.*(localFrame*v).x);
   float hotspot=exp(-9.*radial*radial)+.061*fade*(1.+.68*facet)*sin(3.14159*radial);
   emission*=max(.11,.29+.3*nv+fade*ribs+hotspot*4.8);
   lit+=vec3(.043,.011,.008)*smoothstep(.71,.99,radial);
  }
  vec3 fill=(.36+.64*max(0.,N.y))*vec3(.039,.063,.109);
  lit+=fill*(tint+vec3(.028))*(1.-pane);
  gl_FragColor=vec4(sqrt(clamp(lit+emission,0.,12.)),alpha);
 }`,C=`
 varying vec3 p,n,local,partPoint;
 varying vec2 st;
 uniform mat3 localFrame;
 uniform vec4 compression;
 uniform float tyre;
 void main(){
  p=(modelMatrix*vec4(position,1.)).xyz;
  // Account for nonuniformly scaled lens domes and mirror housings.
  n=transpose(mat3(viewMatrix))*normalMatrix*normal;
  if(tyre>.5){
   vec3 hub=localFrame*modelMatrix[3].xyz;
   vec3 delta=localFrame*p-hub;
   float load=hub.z<0.?(hub.x<0.?compression.x:compression.y):(hub.x<0.?compression.z:compression.w);
   float contact=load*(1.-smoothstep(.0,.054,.322+delta.y));
   float lift=max(0.,-.322-delta.y);
   p+=transpose(localFrame)*vec3(sign(hub.x)*.003*contact*sign(position.z),
       lift-contact*max(0.,.322+delta.y),0.);
  }
  local=localFrame*p;
  st=uv;partPoint=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`;i.traverse(l=>{if(l.layers.set(4),!l.isMesh)return;const a=l.material;a.transparent||l.layers.enable(5);const t=l.userData.pane||0,n=t||a;if(!f.has(n)){const g=new T.Vector3;d.set(a,g),f.set(n,new T.ShaderMaterial({vertexShader:C,fragmentShader:q,side:T.DoubleSide,transparent:a.transparent,depthWrite:a.depthWrite,forceSinglePass:!0,uniforms:{...b,windowFilm:{value:t<4?liquid:t===4?glassSnow.rear.texture:glassSnow.sides[t-5].texture},paneId:{value:t},liner:{value:+(a===e.liner)},tint:{value:a.color},rough:{value:a.roughness},metal:{value:a.metalness},coat:{value:+(a===e.silver)},opacity:{value:a.opacity},pane:{value:+(a===e.glass)},glow:{value:g},ink:{value:a.map||noise},label:{value:+!!a.map},carbon:{value:+(a===e.carbon)},tyre:{value:+(a===e.tyre)},rotor:{value:+(a===e.steel)},rim:{value:+(a===e.rim)},auxiliary:{value:+(a===e.fog)},opticalCover:{value:+(a===e.headCover||a===e.tailCover||a===e.fogCover)},projector:{value:+(a===e.low)},bowl:{value:+(a===e.main)},reflector:{value:a===e.indicator?2:+(a===e.rear||a===e.stopLamp||a===e.backup)}}}))}l.material=f.get(n)});const R=createOuterMirrorViews(e,m),V=buildTailpipeMist(i);function s(l,a,t,n){d.get(l).set(a,t,n)}e.prepare=(l,a=!1)=>{i.quaternion.copy(bodyRotation),i.updateMatrix(),b.localFrame.value.setFromMatrix4(i.matrix).multiplyScalar(1e3).transpose(),e.poseWheels(l);for(let o=0;o<4;o++)D.setComponent(o,clamp((wheels[o].normal||0)/4250,0,1));e.poseBlades(),e.poseDriver(),V(),b.wet.value=panelWeather.wet,b.deposits.value.set(panelWeather.snow,panelWeather.dirt);for(let o=0;o<4;o++)L.setComponent(o,min(1,archSnow.depth[o]/12));if(N!==bonnetSnow.revision){N=bonnetSnow.revision;const o=bonnetSnow.depth,w=c.image.data;for(let p=0;p<w.length;p++)w[p]=min(255,o[p]*22);c.needsUpdate=!0}let t=0,n=0,g=0,U=-1;for(let o=0;o<lamps.length;o++){const w=lamps[o],p=lampPower[o]*max(0,1-w.length()/21);p>t&&(U=o,t=p,n=-w.x*.135,g=-w.z*.135)}uniforms.carShadow.value.set(n,g,t,max(.08,1-airTime*1.6));const{x:h,y,z:A}=signalUniforms.signalState.value,S=beamUniforms.mainBeam.value,k=beamUniforms.fogBeam.value,{x:M,y:P}=beamUniforms.hid.value;s(e.fog,4.1*k,2.12*k,.64*k),s(e.low,(5.1-P)*M,(3.94+.5*P)*M,(2.7+2.6*P)*M),s(e.main,6.8*S,5.3*S,3.7*S),s(e.indicator,4.6*y,4.6*y*T.MathUtils.lerp(.14,.265,T.MathUtils.smoothstep(y,.04,.9)),.035*y),s(e.rear,1.15,.011,.003),s(e.stopLamp,.46+3.19*h,.004+.027*h,.001+.008*h),s(e.centreBrake,3*h,.026*h,.007*h);const F=A*1.9;s(e.backup,F,.92*F,.76*F),x.update(U,a),m.update(a),R()}}
