const winterSkyGLSL=`
 vec3 nightSky(vec3 panorama,float storm){
  return mix(panorama*vec3(.53,.386,.30),vec3(.084,.092,.11),.84*storm);
 }`;function winterSky(){const t=surface(4096,1024),o=rng(287674);t.fillStyle=gradient(t,0,520,"#060a12","#0e1726","#1b2b40","#405368"),t.fillRect(0,0,4096,1024);for(let s=0;s<2400;s++){const h=20+o()*410;disk(t,o()*4096,h,.2+o()**4*.85,"rgba(225,235,245,"+(.1+.35*o())*(1-h/520)+")")}t.globalCompositeOperation="lighter",glow(t,2940,365,156,"#97acc33b"),glow(t,2940,365,34,"#d7e3ed75"),disk(t,2940,365,4,"#f5f7fb"),t.globalCompositeOperation="source-over";for(let s=0;s<3;s++){t.fillStyle=["#243956","#172941","#0e1c31"][s];for(let h=0;h<4096;h++){const d=tau*h/4096,g=430+30*s+23*sin(7*d+s)+9*sin(22*d)+4*sin(65*d+s);t.fillRect(h,g-o()*(s===2?13:3),1,610)}}t.fillStyle=gradient(t,458,90,"#1b2b4200","#142238","#0a1120"),t.fillRect(0,458,4096,566);const i=tex(t);i.wrapS=T.RepeatWrapping;const r=new T.Mesh(new T.SphereGeometry(1,64,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:!1,depthTest:!1,uniforms:{map:{value:i},snowDensity:beamUniforms.snowDensity},vertexShader:`varying vec2 v;
  void main(){
   v=vec2(uv.x,2.*uv.y-.5);
   gl_Position=(projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.)).xyww;
  }`,fragmentShader:winterSkyGLSL+`varying vec2 v;uniform sampler2D map;uniform float snowDensity;
  void main(){
   vec3 sky=texture2D(map,v).rgb;
   gl_FragColor=vec4(nightSky(sky,snowDensity),1.);
  }`}));return r.renderOrder=-10,r.frustumCulled=!1,scene.add(r),r}const skyDome=winterSky(),exteriorOptics=winterSkyGLSL+`
 float dielectricF(float cosine,float index){
  float c=clamp(cosine,0.,1.),k=sqrt(index*index-1.+c*c);
  float s=(c-k)/(c+k),p=(index*index*c-k)/(index*index*c+k);
  return .5*(s*s+p*p);
 }
 // GGX with height-correlated Smith masking, including the incident
 // cosine. Approximate the finite emitter by its projected angular size.
 float fixtureSpecular(vec3 n,vec3 v,vec3 l,float rough,float index,float d2){
  float nv=dot(n,v),nl=dot(n,l);
  if(nv<=0.||nl<=0.)return 0.;
  vec3 h=normalize(v+l);
  float nh=clamp(dot(n,h),0.,1.);
  float a2=rough*rough*rough*rough+.03/max(1.,d2);
  float den=1.-nh*nh*(1.-a2);
  float D=a2/(3.14159265*den*den);
  float V=.5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
  return D*V*nl*dielectricF(dot(v,h),index);
 }
 // Same azimuth, elevation and snowfall as the visible winter sky dome.
 uniform sampler2D skyMap;
 vec3 reflectedSky(vec3 ray,float heading,float storm,float rough){
  vec2 uv=vec2((atan(ray.z,-ray.x)-heading)/6.2831853,
    .5+.63661977*asin(clamp(ray.y,-1.,1.)));
  float level=log2(max(1.,652.*rough*rough));
  vec3 c=nightSky(textureLod(skyMap,uv,level).rgb,storm);
  return c*c;
 }`,grain=surface(512,512);let data=grain.createImageData(512,512);for(let e=0;e<data.data.length;e+=4)data.data[e]=random()*255,data.data[e+3]=255;grain.putImageData(data,0,0);const noise=tex(grain);noise.wrapS=noise.wrapT=T.RepeatWrapping,noise.anisotropy=4;const lamps=Array.from({length:9},()=>new T.Vector3(999,0,999)),uniforms={...beamUniforms,bankNormal:{value:scan("Snow014","NormalGL")},trackNormal:{value:scan("Snow006","NormalGL")},trackAO:{value:scan("Snow006","AmbientOcclusion")},bankAO:{value:scan("Snow014","AmbientOcclusion")},lights:{value:lamps},grain:{value:noise},surfaceMap:{value:surfaceTexture},travel:{value:0},driver:{value:0}};function lampVisibility(e){return 1-(e<0?smoothSnow((-e-66)/21):smoothSnow((e-130)/108))}const lampPower=new Float32Array(lamps.length),streetAxes=beamUniforms.streetAxes.value;uniforms.lampPower={value:lampPower},uniforms.skyMap=skyDome.material.uniforms.map,uniforms.forestShade={value:0},uniforms.carShadow={value:new T.Vector4},uniforms.driftLip={value:new T.Vector4};const lighting=headlightsGLSL+`uniform vec3 lights[9];uniform float lampPower[9],forestShade;varying vec3 pos;
uniform vec4 driftLip;
float groundBeamShadow(){
float visibility=crestShadow(pos);
// The crest intercepts both beams. Test the height of the ray where
// it crosses the lip, preserving ambient light in the shadow behind it.
if(driftLip.z>1.92&&-pos.z>driftLip.z){
 float t=(driftLip.z-1.92)/(-pos.z-1.92);
 float ray=mix(.64,pos.y,t);
 float across=abs(pos.x*t-driftLip.x);
 float block=smoothstep(-.075,.09,driftLip.y-ray)*(1.-smoothstep(${laneWidth-.7},${laneWidth+.55},across));
 visibility*=1.-.91*block*driftLip.w;
}
return visibility;
}
vec3 finish(vec3 color,float groove,vec3 incident){
float d=abs(pos.z),x=abs(pos.x);
vec3 direct=color*.735+vec3(.028,.037,.057)*groove*pow(max(.0,1.-x*.18),3.);
color*=vec3(.063,.068,.084)*(1.-.41*forestShade);
return mix(color,nightFog,smoothstep(0.,88.-24.*snowDensity,d)*.98)+direct*incident;}`,snowX=20,flank=[...Array.from({length:30},(e,t)=>(t+1)*.18),5.55,5.75,5.95,6.15,6.35,6.6,6.85,7.1,7.4,7.7,8,8.5,10,12,16,24,29,33,44,180].map(e=>Math.round(e*snowX)/snowX),rows=674,profile=[...flank.map(e=>-e).reverse(),0,...flank],N=profile.length;let ground=new T.PlaneGeometry(1,1,N-1,rows-1),attr=ground.attributes.position;ground.setAttribute("lateral",new T.Float32BufferAttribute(Array.from({length:N*rows},(e,t)=>profile[t%N]),1));const canopyShade=new T.BufferAttribute(new Float32Array(N*rows),1);ground.setAttribute("canopyShade",canopyShade);const snowCover=new T.BufferAttribute(new Float32Array(N*rows),1);ground.setAttribute("cover",snowCover);function shadeBank(e,t,o,i=1){const r=2*o,s=1/(o*o);for(let h=0;h<N;h++){const d=profile[h]-t;if(abs(d)>=o)continue;const g=min(rows-1,Math.floor(e+r));for(let a=max(0,Math.ceil(e-r));a<=g;a++){const l=(a-e)*.5,c=max(0,1-(d*d+l*l)*s),n=a*N+h;canopyShade.array[n]=max(canopyShade.array[n],i*c*c)}}}function mesh(e,t){let o=new T.Mesh(e,t);return scene.add(o),o.frustumCulled=!1,o}const horizonBlend={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor},forecourtGLSL=`
uniform vec4 stationOrigin;
uniform vec2 stationAxes;
uniform vec3 stationTint;
vec3 forecourt(vec3 col,vec3 p,vec3 normal,vec3 viewDir,vec3 beam,float lat,float grain,float streak,float frost,float cut){
 if(stationOrigin.w<=0.||lat<2.)return col;
 vec2 a=stationAxes;
 mat2 local=mat2(a.x,a.y,-a.y,a.x);
 vec2 q=local*(p.xz-stationOrigin.xz);
 float side=abs(q.x-13.);
 float span=abs(q.y);
 float pad=smoothstep(${laneWidth+.6},${laneWidth+2.6},lat+grain*.42)*(1.-smoothstep(17.,23.,span+grain))*
  (1.-smoothstep(21.,24.,q.x+grain));
 if(pad<=0.)return col;
 vec2 bay=vec2(abs(side-3.65),abs(span-4.7));
 float contact=length(max(vec2(0.),bay-vec2(.79,2.4)));
 vec2 tower=vec2(16.65,14.9)-q;
 float shadow=smoothstep(0.,.86,contact)*smoothstep(0.,.75,length(tower)-.93);
 vec2 bricks=q*vec2(2.5,5.);
 bricks.x+=.5*mod(floor(bricks.y),2.);
 vec2 grid=abs(fract(bricks)-.5);
 float joint=smoothstep(.43,.5,max(grid.x,grid.y))*(1.-smoothstep(8.,25.,length(p)));
 float light=1.-smoothstep(.62,1.35,length(vec2(side*.096,span*.077)));
 float rut=abs(abs(side-6.55)-.81);
 float slush=smoothstep(.46,.93,.35*grain+.36*frost+.22*streak+.17*(1.-light))*(1.-cut);
 slush*=.33+.67*smoothstep(.06,.3,rut);
 vec3 albedo=mix(vec3(.24,.25,.26)*(.76+.33*grain+.11*streak-.22*joint),vec3(.7,.74,.79),slush);
 // Worn bay outlines and through arrows on the three clear aisles.
 vec2 edge=bay-vec2(1.02,2.7);
 float border=abs(length(max(edge,0.))+min(max(edge.x,edge.y),0.)-.13);
 float arrowX=min(side,abs(side-6.3)),arrowZ=abs(span-12.);
 float shaft=max(arrowX-.095,arrowZ-.94);
 float head=max(abs(arrowX+.68*(q.y-sign(q.y)*12.+.88))-.12,arrowX-.56);
 float paint=1.-smoothstep(.015,.085,min(border-.03,min(shaft,head)));
 albedo=mix(albedo,vec3(.84,.83,.76),paint*(1.-slush)*smoothstep(.12,.77,grain+.25*frost));
 vec3 surface=albedo*(vec3(.16,.18,.23)+vec3(.75,.82,.92)*light+.62*beam);
 float film=(.26+.54*streak)*(.42+.58*grain)*(1.-slush)*(1.-.72*joint);
 vec3 energy=surface*surface;
 if(film>.025){
  vec3 n=normalize(normal+vec3((streak-.5)*.043,0.,(grain-.5)*.037));
  vec3 ray=reflect(-viewDir,n);
  vec2 rayXZ=local*ray.xz;
  float height=p.y-stationOrigin.y;
  vec3 image=vec3(0.);
  if(ray.y>.01){
   // The underside carries three rows of four finite luminaires.
   float t=(4.71-height)/ray.y;
   vec2 hit=q+t*rayXZ;
   vec2 source=vec2(clamp(round((hit.x-13.)/6.1),-1.,1.)*6.1+13.,
    sign(hit.y)*(abs(hit.y)>4.9?7.3:2.5));
   vec2 d=max(abs(hit-source)-vec2(.215,.23),vec2(0.));
   float blur=.12+max(0.,t)*mix(.063,.022,film);
   float aperture=exp(-dot(d,d)/(blur*blur))*.42/(.42+blur*blur);
   image+=vec3(1.7,1.94,2.24)*aperture*(1.-smoothstep(25.,57.,t))*step(0.,t);
  }
  if(abs(rayXZ.y)>.01){
   float signPlane=14.9+.27*sign(q.y-14.9);
   float t=(signPlane-q.y)/rayXZ.y;
   vec2 hit=vec2(q.x+t*rayXZ.x,height+t*ray.y);
   float blur=.17+max(0.,t)*.046;
   float frame=1.-smoothstep(.88,.92+blur,abs(hit.x-16.65));
   float panel=smoothstep(.56-blur,.56,hit.y)*(1.-smoothstep(7.5,7.5+blur,hit.y));
   float face=smoothstep(3.9,5.1,hit.y);
   image+=stationTint*stationTint*frame*panel*mix(.19,.82,face)*step(0.,t)*(1.-smoothstep(14.,42.,t));
  }
  float fresnel=film*dielectricF(dot(n,viewDir),1.333);
  energy=mix(energy,image,fresnel);
 }
 return mix(col,sqrt(energy)*(.24+.76*shadow),pad*stationOrigin.w);
}`,groundMat=new T.ShaderMaterial({...horizonBlend,uniforms,side:T.DoubleSide,vertexShader:`attribute float lateral,canopyShade,cover;attribute vec4 snowMark;
attribute float settled;
// A thin bank triangle may cover only one MSAA sample. Interpolating at
// the pixel centre can extrapolate shade past 2 and negate lamp energy.
centroid varying float depthSnow,freshLayer;
centroid varying vec3 snowGradient;
centroid varying float lat,treeShade;varying vec3 pos;centroid varying vec4 mark;
void main(){
 lat=lateral;treeShade=canopyShade;mark=snowMark;
 snowGradient=mat3(modelMatrix)*normal;
 depthSnow=max(0.,cover+mark.x);
 freshLayer=settled;
 pos=(modelMatrix*vec4(position+vec3(0.,mark.x+settled,0.),1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,fragmentShader:exteriorOptics+`
#define SIGNAL_GROUND
`+lighting+forecourtGLSL+`
centroid varying float treeShade,depthSnow,freshLayer;
uniform vec4 carShadow;
centroid varying vec3 snowGradient;
centroid varying vec4 mark;
uniform float driver;uniform sampler2D bankNormal,trackNormal,trackAO,bankAO,surfaceMap;uniform sampler2D grain;uniform float travel;centroid varying float lat;
float n(vec2 p){return texture2D(grain,p/512.).r;}
void main(){
float ahead=-pos.z*cos(driver)-pos.x*sin(driver);
float x=abs(lat),s=travel+ahead;vec2 p=vec2(lat,s);
vec4 surf=texture2D(surfaceMap,vec2(.5+lat/${2*surfaceSpan},s/${surfacePeriod}.));
float cut=mark.y;
float a=n(p*1.6),b=n(p*9.),c=n(p*95.),f=n(p*.4),l=n(p*vec2(55.,1.2));
float buried=smoothstep(.008,.075,depthSnow+.012*(a-.5))*(1.-cut);
const float lane=${laneWidth.toFixed(2)};
float edge=max(buried,smoothstep(lane+.08,lane+.86,x+.27*a+.09*b));
// Old traffic changes the grain and sheen of the bonded snow. Only
// the displaced grid carries a sharp tyre print. Fresh spindrift hides both.
float veil=${looseDepth(1)}*surf.g*surf.g+freshLayer;
float scud=n(vec2(lat*3.1+s*.73,s*1.35-lat*.62)+vec2(f,a)*.57);
float powder=max(buried,smoothstep(.001,.036,veil*(.43+.75*scud+.39*b))*(1.-cut));
// A few millimetres scatter light and break up the shine long before
// the deeper powder completely buries old traffic paths.
float dust=smoothstep(.0002,.006,freshLayer*(.36+.84*scud+.45*b))*(1.-cut);
powder=max(powder,.82*dust);
float groove=surf.b*(1.-powder)*(.55+.45*scud);
float ice=surf.r*(1.-buried)*(1.-.55*smoothstep(0.,.024,veil*(1.-.82*cut)));
#ifdef SZ_MOBILE
// Preserve the longitudinal polish in the wheel paths. Fade detail
// according to its projected footprint before dropping distant samples.
float detail=1.-smoothstep(14.+7.*signalState.w,30.+9.*signalState.w,abs(pos.z));
float packGrain=mix(.5*(a+l),b,.35);
#else
float packGrain=n(p*vec2(14.,1.7)+vec2(a,b)*.24);
#endif
float snowpack=.46+.082*a+.07*b+.074*c+.12*f+.09*scud+.075*packGrain;
snowpack+=.105*powder-.042*groove-.105*cut-.115*ice;
vec3 base=mix(vec3(.85,.91,.98),vec3(.94,.97,1.),powder)*snowpack;
vec3 normal=normalize(snowGradient);
vec2 bankUV=p*.293+vec2(f,a)*.018,trackUV=p*vec2(.31,.21);
#ifdef SZ_MOBILE
vec2 emboss=vec2(0.);
if(detail>0.){
 vec2 track=texture2D(trackNormal,trackUV).xy;
 vec2 bank=texture2D(bankNormal,bankUV).xy;
 emboss=(mix(track,bank,max(edge,powder*.76))*2.-1.)*detail;
}
#else
vec2 emboss=mix(texture2D(trackNormal,trackUV).xy,texture2D(bankNormal,bankUV).xy,max(edge,powder*.76))*2.-1.;
#endif
float nearField=1.-smoothstep(6.,22.,length(pos));
float grains=.5;
if(nearField>0.){
 vec2 small=p*mat2(1.11,.63,-.63,1.11)+emboss*.012;
 vec3 fine=texture2D(bankNormal,small).xyz;
 emboss+=(fine.xy-.5)*nearField*(.96-.61*cut);
 grains=mix(.5,n(p*284.),nearField);
}
#ifdef SZ_MOBILE
float ao=.9;
if(detail>0.){
 float track=texture2D(trackAO,trackUV).r;
 float bank=signalState.w>.5?texture2D(bankAO,bankUV).r:.9;
 ao=mix(ao,mix(track,bank,max(edge,powder*.76)),detail);
}
#else
float ao=mix(texture2D(trackAO,trackUV).r,texture2D(bankAO,bankUV).r,max(edge,powder*.76));
#endif
float slope=normal.y,face=normal.z;
// Keep the scanned relief fixed to the snow as the car turns. Project it
// onto the slope so even steep banks keep a soft, continuous highlight.
vec2 bump=mat2(cos(driver),-sin(driver),sin(driver),cos(driver))*vec2(emboss.x,-emboss.y);
vec3 relief=vec3(bump.x,0.,bump.y);
float reliefScale=mix(.43,1.05,max(edge,powder))*(1.-.52*ice-.23*cut);
normal=normalize(normal+(relief-normal*dot(relief,normal))*reliefScale);
float white=(.54+.12*a+.09*b+.08*c+.14*f)*(.64+.36*abs(slope));
vec3 albedo=mix(base,white*vec3(.91,.97,1.),edge);
vec3 viewDir=normalize(cameraPosition-pos);
float wet=clamp(ice*(.95+.24*b)+(.12*groove+.085*cut)*packGrain,0.,1.)*(1.-edge)*(1.-powder);
// Powder disrupts a coherent reflection. Traffic polishes exposed glaze
// unevenly, so the highlight fragments over the same ruts as the tyres.
float glaze=wet*smoothstep(.22,.84,.42*groove+.38*packGrain+.35*l+.18*cut);
float rough=clamp(mix(.59,.225,wet)+.08*(1.-l)-.126*glaze,.115,.68);
vec3 micro=normalize(mix(normalize(snowGradient),normal,rough*.38));
micro=normalize(micro+vec3(cos(driver),0.,-sin(driver))*((l-.5)*.045*glaze));
vec3 lampReflection;
float beamShadow=groundBeamShadow();
vec3 incident=headlampLight(pos,micro,viewDir,wet,rough,lampReflection)*beamShadow;
vec3 towardLamps=normalize(vec3(0.,.648,-1.91)*signalFrame-pos);
float incidence=clamp((max(0.,dot(normalize(snowGradient),towardLamps))+.02)/
 (max(.02,towardLamps.y)+.02),.12,1.8);
incident*=sqrt(incidence);
vec3 col=finish(albedo,groove,incident);
// Cold skylight on rounded drifts, compressed walls and the broken lip.
float hollow=smoothstep(.018,.31,-mark.x);
float ridge=smoothstep(.001,.036,mark.x);
float sky=max(.0,dot(normal,vec3(-.44,.83,-.34)));
col+=albedo*vec3(.026,.031,.041)*sky*(1.-.58*hollow)*(1.-.4*forestShade);
// Headlights catch the slope facing the driver and leave the lee side dark.
float forwardLight=(1.-smoothstep(-6.,-1.,pos.z))*smoothstep(.66,.93,slope);
float crest=smoothstep(.085,.24,depthSnow)*(1.-smoothstep(lane-.5,lane+.5,x))*forwardLight;
float lee=1.-smoothstep(-.13,.025,face);
#ifdef SZ_MOBILE
float ripples=crest>0.?n(vec2(lat*1.6,s*12.+a*1.7)):.5;
#else
float ripples=n(vec2(lat*1.6,s*12.+a*1.7));
#endif
col*=1.+forwardLight*buried*clamp(2.4*face,-.51,.44);
col*=1.+crest*(.21*(ripples-.5)+.1*b-.54*lee);
col*=mix(vec3(1.),vec3(.59,.72,.87),crest*lee);
col*=clamp((.49+.58*ao)*(1.-.36*normal.z-.19*normal.x),.49,1.32);
col*=1.+.21*ridge-.21*hollow+.35*(grains-.5)+.19*(c-.5);
if(cut>.001){
 // Sipes and staggered blocks in tyre coordinates, filtered at distance.
 float u=mark.z;
 float phase=mark.w*10.8-.49*abs(u)+.13*sign(u)+.07*(c-.5);
 float aa=max(.02,fwidth(phase));
 float blocks=1.-smoothstep(.061,.061+aa,abs(fract(phase)-.5));
 float ribs=1.-smoothstep(.021,.021+max(.012,fwidth(u)),abs(abs(u)-.42));
 float printMask=mix(.22,max(blocks,ribs),1.-smoothstep(.12,.53,aa));
 col*=1.-cut*(.16-.24*printMask);
 col+=vec3(.023,.031,.044)*cut*printMask*(.45+c);
}
float pockets=wet*(1.-glaze)*smoothstep(.48,.91,a*.65+b*.35);
col*=vec3(1.)-glaze*vec3(.21,.175,.14)+pockets*vec3(.05,.085,.12);
#ifdef SZ_MOBILE
if(wet>.01&&length(pos)<65.){
#else
if(wet>.01){
#endif
 float fresnel=dielectricF(dot(viewDir,micro),1.31);
 vec3 reflected=reflectedSky(reflect(-viewDir,micro),driver,snowDensity,rough);
 reflected*=1.-.72*forestShade;
 float gloss=wet*wet*fresnel*(1.-rough)*(1.-smoothstep(32.,65.,length(pos)));
 col=sqrt(mix(col*col,reflected,gloss));
}
float crystals=smoothstep(.76,.98,max(c,grains))*b*b*smoothstep(.075,.52,col.b)*(.35+abs(dot(normal,viewDir)));
// Facets fade into the diffuse lobe as their footprint drops below a pixel.
float facet=smoothstep(.76,.98,dot(normal,viewDir)*.46+.76*grains);
col+=vec3(.42,.52,.62)*crystals*(1.-.65*cut)*(1.-wet)*(.61+nearField*facet*1.9);
col=sqrt(col*col+.4*lampReflection*beamShadow*beamShadow);
col*=1.-edge*.22*smoothstep(4.5,7.,x);
float shadeFraction=clamp(treeShade*edge,0.,1.);
col*=1.-shadeFraction*.56*(1.-smoothstep(38.,80.,abs(pos.z)));
vec3 street=vec3(0.);
for(int i=0;i<9;i++){
 if(lampPower[i]<=0.)break;
 vec3 lamp=lights[i],delta=lamp-pos;
 float power=streetFlux(delta,lampPower[i],streetAxes[i]);
 if(power<=0.)continue;
 float d2=max(1.,dot(delta,delta));
 vec3 ldir=delta*inversesqrt(d2);
 float diffuse=max(0.,dot(normal,ldir))*(.84+.16*ao)*(1.-.49*shadeFraction);
 float spec=wet>.01?wet*fixtureSpecular(micro,viewDir,ldir,rough,1.31,d2):0.;
 float visibility=abs(pos.z)<12.?signalVisibility(lamp,-delta):1.;
 // Broad snow bounce reaches banks even on the unlit side of a ridge.
 float bounce=.095*(1.-.74*wet)*ao*(1.-.65*shadeFraction)*(1.-.65*normal.y);
 street+=streetTint(streetAxes[i])*power*(albedo*albedo*(visibility*diffuse+bounce)+visibility*2.1*spec);
}
col=sqrt(col*col+street*(1.-smoothstep(145.,230.,length(pos))));
col=forecourt(col,pos,normalize(snowGradient),viewDir,incident,lat,b,l,a,cut);
// The same displaced mesh and reflectance are visible in every mirror.
if(abs(pos.z)<15.&&abs(pos.x)<13.){
 float scatter=(.84+.43*max(edge,powder))*(1.-.38*groove-.29*cut)*(1.-.23*wet);
 vec3 diffuse=albedo*albedo*scatter*(.59+.41*ao);
 vec3 flux=signals(pos,micro,viewDir,wet,rough,diffuse);
 flux+=foregroundFlux(pos,micro,viewDir,wet,rough,diffuse);
 col=sqrt(col*col+flux);
}
// Contact patch on the actual road surface, including its displacement.
if(carShadow.w>0. && abs(pos.z)<5. && abs(pos.x)<4.){
 vec2 q=pos.xz-vec2(0.,.205);
 vec2 corner=max(abs(q)-vec2(.65,1.81),vec2(0.));
 float occlusion=1.-smoothstep(.07,.61,length(corner));
 vec2 tyre=vec2(abs(pos.x)-.758,abs(q.y)-1.3125);
 float contact=1.-smoothstep(.045,.29,length(tyre));
 vec2 projected=q-carShadow.xy;
 float castDistance=length(max(abs(projected)-vec2(.78,2.),vec2(0.)));
 float shade=max(contact*.85,occlusion*.76);
 shade=max(shade,carShadow.z*.68*(1.-smoothstep(.12,.72,castDistance)));
 col*=1.-carShadow.w*shade;
}
float horizon=max(smoothstep(190.,240.,length(pos.xz)),smoothstep(66.,89.,-ahead));
gl_FragColor=vec4(col,1.-horizon);}`}),mirrorSurface=touchDisplay?new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms,vertexShader:groundMat.vertexShader,fragmentShader:exteriorOptics+`
#define SIGNAL_GROUND
`+lighting+forecourtGLSL+`
 centroid varying float lat,treeShade,depthSnow,freshLayer;
 centroid varying vec4 mark;
 centroid varying vec3 snowGradient;
 uniform sampler2D surfaceMap;
 uniform float driver,travel;
 void main(){
  float ahead=-pos.z*cos(driver)-pos.x*sin(driver);
  vec3 mask=texture2D(surfaceMap,vec2(.5+lat/${2*surfaceSpan},(travel+ahead)/${surfacePeriod}.)).rgb;
  float edge=smoothstep(${laneWidth+.08},${laneWidth+.86},abs(lat));
  float powder=max(edge,smoothstep(.002,.065,depthSnow+freshLayer+.04*mask.g))*(1.-mark.y);
  float groove=mask.b*(1.-powder),ice=mask.r*(1.-powder);
  float shade=1.-.41*clamp(treeShade*edge,0.,1.);
  vec3 albedo=vec3(.86,.92,.99)*(.685+.077*powder-.07*groove-.17*mark.y-.13*ice)*shade;
  vec3 n=normalize(snowGradient),v=normalize(cameraPosition-pos);
  vec3 energy=vec3(0.);
  for(int i=0;i<9;i++){
   if(lampPower[i]<=0.)break;
   vec3 d=lights[i]-pos;
   float flux=streetFlux(d,lampPower[i],streetAxes[i]);
   if(flux>0.)energy+=streetTint(streetAxes[i])*flux*max(.06,dot(n,normalize(d)));
  }
  vec3 col=finish(albedo,groove,vec3(0.));
  vec3 lit=albedo*albedo*energy;
  if(abs(pos.z)<15.&&abs(pos.x)<13.)lit+=signals(pos,n,v,0.,.6,albedo*albedo);
  col=sqrt(col*col+lit);
  col=forecourt(col,pos,n,v,vec3(0.),lat,.5,.5,.5,mark.y);
  gl_FragColor=vec4(col,1.-smoothstep(66.,89.,-ahead));
 }`}):null,coarseMesh=mesh(ground,groundMat),dummy=new T.Object3D,batches=[];function batch(e,t,o=128){const i=new T.InstancedBufferAttribute(new Float32Array(o),1);e.setAttribute("visibility",i.setUsage(T.DynamicDrawUsage));let r=new T.InstancedMesh(e,t,o);return r.frustumCulled=!1,scene.add(r),batches.push(r),r.renderOrder=1,(s,h,d,g,a,l,c=1,n=0,w=0)=>{i.setX(r.count,s),dummy.position.set(h,d,g),dummy.scale.set(a,l,c),dummy.rotation.set(0,w,n,"YXZ"),dummy.updateMatrix(),r.setMatrixAt(r.count++,dummy.matrix)}}const roadsideVert=`attribute float visibility;varying float power;varying vec2 v;
void main(){
 power=visibility;v=uv-.5;
 gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
}`;function solid(e,t=new T.BoxGeometry){return batch(t,new T.ShaderMaterial({...horizonBlend,uniforms:{tint:{value:new T.Color(e).convertLinearToSRGB()}},vertexShader:roadsideVert,fragmentShader:`uniform vec3 tint;varying float power;
  void main(){gl_FragColor=vec4(tint,power);}`}))}const pole=solid(855568,new T.CylinderGeometry(.65,1,1,10)),metal=solid(2238522),bulb=batch(new T.BoxGeometry,new T.ShaderMaterial({...horizonBlend,vertexShader:`attribute float visibility;varying float power,underside;varying vec2 v;
 void main(){
  power=visibility;v=uv;underside=max(0.,-normal.y);
  gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
 }`,fragmentShader:`varying float power,underside;varying vec2 v;
 void main(){
  vec2 edge=min(v,1.-v);
  float band=smoothstep(.03,.095,min(edge.x,edge.y)+.5*fwidth(edge.y));
  float ribs=mix(.88+.12*cos(v.y*60.),1.,smoothstep(.045,.15,fwidth(v.y)));
  vec3 emitter=vec3(2.24,1.66,1.12)*ribs;
  gl_FragColor=vec4(mix(vec3(.15,.16,.18),emitter,underside*band),power);
 }`}));function markerMaterial(e,t){return batch(new T.BoxGeometry,new T.ShaderMaterial({...horizonBlend,uniforms:{...beamUniforms,lights:uniforms.lights,lampPower:uniforms.lampPower,tint:{value:new T.Color(e).convertLinearToSRGB()},gain:{value:t}},vertexShader:headlightsGLSL+`
   uniform vec3 lights[9],tint;
   uniform float lampPower[9],gain;
   attribute float visibility;
   varying vec4 lit;
   void main(){
    vec3 p=instanceMatrix[3].xyz;
    vec3 beam=headlampLight(p)*crestShadow(p)+.68*signalAir(p);
    vec3 light=vec3(.042,.062,.1)+min(vec3(gain>3.?2.6:1.25),gain*beam);
    for(int i=0;i<9;i++){
     if(lampPower[i]<=0.)break;
     light=sqrt(light*light+.66*streetTint(streetAxes[i])*streetFlux(lights[i]-p,lampPower[i],streetAxes[i]));
    }
    lit=vec4(tint*light,visibility);
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:"varying vec4 lit;void main(){gl_FragColor=lit;}"}))}const reflect=markerMaterial(16738358,3.8),postWhite=markerMaterial(9936814,1.2),postCap=markerMaterial(2238522,1),wand=markerMaterial(14371109,1.6),tape=markerMaterial(16772548,6),glowMaterial={transparent:!0,depthWrite:!1,blending:T.AdditiveBlending,vertexShader:roadsideVert},aura=batch(new T.PlaneGeometry,new T.ShaderMaterial({...glowMaterial,fragmentShader:`
varying float power;varying vec2 v;
void main(){
 float r=length(v);
 float a=pow(max(0.,1.-2.*r),4.)*.52+exp(-r*22.)*.88+exp(-length(v*vec2(10.,220.)))*.38;
 gl_FragColor=vec4(1.24,.816,.397,a*.86*power);
}`}));function freshSnow(e,t){const o=winterAt(e),i=driftDepth(e,t,o),r=abs(t)-bankStart-bankSetback(o,t);if(r<-.16)return i;let s=Math.sign(t),h=smoothSnow((r+.1*sin(e*1.6)+.06*sin(e*3.4+s))/1.85);t-=s*vergeShift;let d=.045*sin(3*e+t*2)+.052*sin(e*2.7-t*4)+.036*sin(t*9+e*5)+.1*sin(e*.7+t*3),g=.82+.17*sin(e*.51+s+phase)+.12*sin(e*.92+t)+.085*sin(e*1.58+s*2),a=min(1,max(0,(r-1.78)*.22));return max(i,h*(g+d+a*(.96+.64*sin(e*.13+t*.43)+.58*sin(e*.23+t*.22))))}const roadsideRows=new Array(128);function objects(e,t){const o=e/3&127;let i=roadsideRows[o];if(!i||i.s!==e||i.seed!==seed||i.phase!==phase){const r=[];generateRoadside(e,(s,h,d,g,a)=>r.push({type:s,x:h,z:d,h:g,j:a})),i=roadsideRows[o]={s:e,seed,phase,items:r}}for(const r of i.items)t(r.type,r.x,r.z,r.h,r.j,r)}function generateRoadside(e,t){const o=rng(seed+Math.imul(e,789221)),i=winterAt(e),{woods:r,meadow:s,white:h}=i,d=signPlan(winterBlock(e)),g=d.boards.get(e),a=d.clear.get(e);g&&t("sign",g.x,g.s,2.7,g.kind);const l=a?(b,f,...p)=>{f*a<0&&t(b,f,...p)}:t,c=Math.round((e-firstLamp)/lampSpacing),n=e-firstLamp-c*lampSpacing,w=hasStreetLight(i),x=r>=.65&&e%12===0,y=x?heading(e+9)-heading(e-9):0;for(let b of[-1,1]){if(b>0&&i.bay)continue;w&&n===0&&b===(c%2===0?1:-1)&&t("lamp",b*lampX,e),e%24===0&&r<.65&&!h&&l("marker",b*markerX,e),x&&(e%36===0||b*y<-.078)&&l("marker",b*markerX,e,1.42);const f=.5+.3*sin(e*.029+b*2+phase)+.2*sin(e*.071+b),p=b>0?i.right:i.left,m=max(s,i.field,smoothSnow(-p/12),min(1,max(0,i.openness+.48*(f-.5)))),v=i.height*(1.09-.22*f),u=b*(treeLine+5*o()+m*8),S=(7+13*o())*v;o()>.33+.3*sin(e*.035+phase)+m&&(!w||abs(n)>3)&&l("pine",u,e,S,Math.floor(o()*8)),r>.01&&o()<r*.89*(1-m)&&l("pine",b*(treeLine+1.35*o()+2*(1-r)),e,(18+o()*10)*v,Math.floor(o()*8));for(let k=0;k<4;k++){const z=9+6*sin(phase+e*.028)**2+o()*22,A=vergeShift+z*(1-r*.68)+r*(3+k)+m*30;k>0&&m>.28*k||l("pine",b*A,e+o()*3,(10+18*o())*v,Math.floor(o()*8))}}}const roadsideWindow={items:[],start:1/0};function collectRoadside(e,t,o,i,r,s){roadsideWindow.items.push(s||{type:e,x:t,z:o,h:i,j:r})}function visibleRoadside(e){const t=roadsideWindow;if(t.start!==e||t.seed!==seed||t.phase!==phase||t.source!==objects){t.items.length=0;for(let o=e-96;o<e+261;o+=3)objects(o,collectRoadside);t.start=e,t.seed=seed,t.phase=phase,t.source=objects}return t.items}function smallFir(e,t,o,i,r,s){return{variant:t,q:o,ds:i,h:r,angle:s,centre:route(e+i),bed:roadHeight(e+i),base:freshSnow(e+i,o),slope:hillside(e+i,o)}}const bodyRotation=new T.Quaternion,bodyAngles=new T.Euler;function renderRoad(e=1/60){beginFilm(),bodyRotation.setFromEuler(bodyAngles.set(chassisPitch,0,chassisRoll)),aimHeadlights(),aimSignals(),uniforms.forestShade.value=winterAt(distance).woods;let t=Math.floor(distance/3)*3,o=route(distance),i=cos(yaw),r=sin(yaw);const s=a=>route(distance+a)-o-offset,h=uniforms.driftLip.value;h.set(0,0,0,0);for(const a of winterBlock(distance).drifts){const l=a.at-distance;if(l<1||l>66||!a.full||a.height<.16)continue;const c=roadHeight(a.at)+terrain(a.at,0)+powderDepth(a.at,0)-chassisHeave;h.set(s(l)*i-l*r,c,l*i+s(l)*r,clamp((l-2)/4,0,1)*clamp((66-l)/12,0,1));break}const d=snowStart!==t;d&&scrollRoad(t),positionSnow(t,o,i,r),uniforms.travel.value=distance,uniforms.driver.value=yaw,beginForest(i,r);for(const a of batches)a.count=0;for(const a of lamps)a.set(999,0,999);lampPower.fill(0);for(const a of streetAxes)a.set(0,0);let g=serviceArea.place(o,i,r);for(const a of visibleRoadside(t)){const{type:l,x:c,z:n,h:w,j:x}=a;let y=n-distance,b=(a.centre??=route(n))-o-offset+c,f=b*i-y*r,p=-y*i-b*r,m=Math.sign(c);const v=(a.bed??=roadHeight(n))-chassisHeave;if(l==="pine"){if(y<240&&y>-87){if(a.width===void 0){const M=w>=18?1.55*winterAt(n).woods:0;a.width=min(w*(.35+.04*x),max(2.2,(abs(c)-laneWidth+M)*1.7)),a.base=freshSnow(n,c),a.slope=hillside(n,c),a.angle=abs(n*.73+x*1.91+c*.37)%tau}const D=a.width,L=v+a.base+a.slope;if(signalBlocker(f,p,.1+.006*w,L+w),placeTree(x,f,L-.2,p,D*.5,w,a.angle+yaw,y<0?smoothSnow((-y-66)/21):smoothSnow((y-180)/60)),d&&abs(c)<18&&shadeBank((n-t+90)*2,c,min(3.4,1+D*.29)),abs(y)<70&&abs(c)<24){a.firs||(a.firs=[],x%3!==0&&abs(c)>treeLine+1&&a.firs.push(smallFir(n,x+3+Math.floor(n)&7,c-m*(.8+.45*abs(n*.23%1)),-.19-.1*sin(n),1.05+1.5*abs((x*.37+n*.11)%1),n*.41+x)),(x===1||x===5)&&abs(c)>6.8&&n%2===0&&a.firs.push(smallFir(n,x+5&7,c+m*1.15,.42,.9+1.35*abs((n*.17+x*.29)%1),n*.57)));for(const M of a.firs){const{variant:B,q:P,ds:G,h:O,angle:U}=M,q=M.centre-o-offset+P;d&&shadeBank((n+G-t+90)*2,P,.52+O*.26),placeTree(B,q*i-(y+G)*r,M.bed-chassisHeave+M.base+M.slope-.14,-(y+G)*i-q*r,O*.37,O,U+yaw,smoothSnow((abs(y)-48)/22))}}}continue}const u=lampVisibility(y);if(!u)continue;if(l==="sign"){roadSigns.place(x,u,f,v,p,n,m),signalBlocker(f,p,.044,v+2.42),d&&shadeBank(Math.round((n-t+90)*2),c,.38,.55);continue}if(l==="marker"){const D=v+terrain(n,c),L=knockedMarkers.has(a.markerKey??=n+","+m);L||signalBlocker(f,p,w?.035:.055,D+(w||.82)),d&&shadeBank((n-t+90)*2,c,.34,.56),L?w?wand(u,f+m*w*.47,D+.05,p,.064,w,.064,-m*1.5):postWhite(u,f+m*.38,D+.05,p,.102,.82,.1,-m*1.5):w?(wand(u,f,v+w*.5,p,.067,w,.067),tape(u,f,v+.63,p,.075,.16,.075),tape(u,f,v+1.23,p,.075,.12,.075)):(postWhite(u,f,v+.41,p,.102,.82,.1),postCap(u,f,v+.69,p,.11,.21,.11),reflect(u,f,v+.71,p+.06,.078,.115,.01));continue}d&&shadeBank((n-t+90)*2,c,.58,.75),pole(u,f,v+3.48,p,.135,6.96,.135),signalBlocker(f,p,.075,v+6.96);const S=yaw-heading(n),k=cos(S),z=-sin(S),A=f-m*2.39*k,F=p-m*2.39*z;metal(u,f-m*1.06*k,v+7.23,p-m*1.06*z,2.32,.095,.105,-m*.31,S),metal(u,f-m*.48*k,v+6.86,p-m*.48*z,1.38,.06,.06,-m*.78,S),metal(u,A,v+7.56,F,1.1,.19,.42,0,S),bulb(u,A,v+7.44,F,.97,.105,.38,0,S),aura(u*(.22+.56*snowAir.rate),A,v+7.39,F+.12,14,14),lampPower[g]=u,streetAxes[g].set(-m*k,-m*z),lamps[g++].set(A,v+7.3875,F)}d&&(canopyShade.needsUpdate=!0),updateSnowGrid(t,d);for(const a of batches){if(!a.count)continue;const l=a.geometry.attributes.visibility;l.clearUpdateRanges(),l.addUpdateRange(0,a.count),l.needsUpdate=!0,a.instanceMatrix.clearUpdateRanges(),a.instanceMatrix.addUpdateRange(0,a.count*16),a.instanceMatrix.needsUpdate=!0}beamShadows.draw(),camera.fov=T.MathUtils.lerp(cfg.fov+min(8,speed*.2),introFov,windshield),camera.updateProjectionMatrix(),offsetProjection(camera),camera.position.copy(head).addScaledVector(introOffset,windshield).multiplyScalar(.001),camera.position.y+=1.39,camera.rotation.set(tilt-.066+.045*windshield,look+.106*windshield,roll,"YXZ"),camera.quaternion.premultiply(bodyRotation),snowfall(e),sprayStep(),skyDome.rotation.y=yaw,renderer.setRenderTarget(outside),renderer.render(scene,camera),inside(),finishFilm(e)}
