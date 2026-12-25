const winterSkyGLSL=`
 vec3 nightSky(vec3 panorama,float storm){
  return mix(panorama*vec3(.53,.386,.30),vec3(.084,.092,.11),.84*storm);
 }`;function winterSky(){const t=surface(4096,1024),o=rng(287674);t.fillStyle=gradient(t,0,520,"#060a12","#0e1726","#1b2b40","#405368"),t.fillRect(0,0,4096,1024);for(let s=0;s<2400;s++){const n=20+o()*410;disk(t,o()*4096,n,.2+o()**4*.85,"rgba(225,235,245,"+(.1+.35*o())*(1-n/520)+")")}t.globalCompositeOperation="lighter",glow(t,2940,365,156,"#97acc33b"),glow(t,2940,365,34,"#d7e3ed75"),disk(t,2940,365,4,"#f5f7fb"),t.globalCompositeOperation="source-over";for(let s=0;s<3;s++){t.fillStyle=["#243956","#172941","#0e1c31"][s];for(let n=0;n<4096;n++){const h=tau*n/4096,w=430+30*s+23*sin(7*h+s)+9*sin(22*h)+4*sin(65*h+s);t.fillRect(n,w-o()*(s===2?13:3),1,610)}}t.fillStyle=gradient(t,458,90,"#1b2b4200","#142238","#0a1120"),t.fillRect(0,458,4096,566);const r=tex(t);r.wrapS=T.RepeatWrapping;const a=new T.Mesh(new T.SphereGeometry(1,64,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:!1,depthTest:!1,uniforms:{...solar.u,map:{value:r},snowDensity:beamUniforms.snowDensity},vertexShader:`varying vec2 v;
  void main(){
   v=vec2(uv.x,2.*uv.y-.5);
   gl_Position=(projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.)).xyww;
  }`,fragmentShader:mobileGLSL+sunGLSL+winterSkyGLSL+daySkyGLSL+`
varying vec2 v;uniform sampler2D map;uniform float snowDensity;
  void main(){
   vec3 sky=texture2D(map,v).rgb;
   gl_FragColor=vec4(daySky(v,nightSky(sky,snowDensity)),1.);
  }`}));return a.renderOrder=-10,a.frustumCulled=!1,scene.add(a),a}const skyDome=winterSky(),exteriorOptics=sunGLSL+winterSkyGLSL+`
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
  if(solData.x>0.){
   vec3 tint=mix(solRim,solTop,1.-exp(-7.5*max(0.,ray.y)));
   float glint=pow(max(0.,dot(ray,solDir)),mix(460.,8.,rough));
   c=mix(c,tint+solKey*glint,solData.x);
  }
  return c*c;
 }`,noise=(()=>{const r=new Uint8Array(1048576);for(let s=511;s>=0;s--)for(let n=0;n<512;n++){const h=s*2048+n*4;r[h]=Math.round(random()*255),r[h+3]=255}for(let s=0;s<512;s++)for(let n=0;n<512;n++){const h=s*2048+n*4,w=r[s*2048+(n+1&511)*4]-r[s*2048+(n-1&511)*4],i=r[(s+1&511)*2048+n*4]-r[(s-1&511)*2048+n*4];r[h+1]=256+w>>1,r[h+2]=256+i>>1}const a=new T.DataTexture(r,512,512);return a.wrapS=a.wrapT=T.RepeatWrapping,a.anisotropy=4,a.generateMipmaps=!0,a.magFilter=T.LinearFilter,a.minFilter=T.LinearMipmapLinearFilter,a.needsUpdate=!0,a})();skyDome.material.uniforms.clouds={value:noise};const lamps=Array.from({length:9},()=>new T.Vector3(999,0,999)),uniforms={...beamUniforms,bankNormal:{value:scan("Snow014","NormalGL")},trackNormal:{value:scan("Snow006","NormalGL")},trackAO:{value:scan("Snow006","AmbientOcclusion")},bankAO:{value:scan("Snow014","AmbientOcclusion")},lights:{value:lamps},grain:{value:noise},surfaceMap:{value:surfaceTexture},travel:{value:0},driver:{value:0}};function lampVisibility(e){return 1-(e<0?smoothSnow((-e-66)/21):smoothSnow((e-130)/108))}const lampPower=new Float32Array(lamps.length),streetAxes=beamUniforms.streetAxes.value;uniforms.lampPower={value:lampPower},uniforms.skyMap=skyDome.material.uniforms.map,uniforms.windowOffset={value:0};const lunarAzimuth=(.75-2940/4096)*tau,lunarAltitude=(.5-365/1024)*Math.PI/2;uniforms.moonDirection={value:new T.Vector3},uniforms.forestShade={value:0},uniforms.carShadow={value:new T.Vector4},uniforms.driftLip={value:new T.Vector4};const lighting=headlightsGLSL+canopyGLSL+`uniform vec3 lights[9];uniform float lampPower[9],forestShade;varying vec3 pos;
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
return mix(color,nightFog,smoothstep(0.,88.-24.*snowDensity,d)*.98)+direct*incident;}`,snowX=20,flank=[...Array.from({length:30},(e,t)=>(t+1)*.18),5.55,5.75,5.95,6.15,6.35,6.6,6.85,7.1,7.4,7.7,8,8.5,10,12,16,24,29,33,44,55,68,180].map(e=>Math.round(e*snowX)/snowX),rows=674,profile=[...flank.map(e=>-e).reverse(),0,...flank],N=profile.length;let ground=new T.PlaneGeometry(1,1,N-1,rows-1),attr=ground.attributes.position;ground.setAttribute("lateral",new T.Float32BufferAttribute(Array.from({length:N*rows},(e,t)=>profile[t%N]),1));const canopyShade=new T.BufferAttribute(new Float32Array(N*rows),1);ground.setAttribute("canopyShade",canopyShade);const snowCover=new T.BufferAttribute(new Float32Array(N*rows),1);ground.setAttribute("cover",snowCover);function shadeBank(e,t,o,r=1){const a=2*o,s=1/(o*o);for(let n=0;n<N;n++){const h=profile[n]-t;if(abs(h)>=o)continue;const w=min(rows-1,Math.floor(e+a));for(let i=max(0,Math.ceil(e-a));i<=w;i++){const p=(i-e)*.5,c=max(0,1-(h*h+p*p)*s),l=i*N+n;canopyShade.array[l]=max(canopyShade.array[l],r*c*c)}}}function mesh(e,t){let o=new T.Mesh(e,t);return scene.add(o),o.frustumCulled=!1,o}const horizonBlend={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor},forecourtGLSL=`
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
 vec3 outdoor=albedo*(solFill+solKey*max(0.,dot(normal,solDir)));
 energy+=outdoor*outdoor*solData.x*(1.-.78*light);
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
}`,sectionFrames=new Float32Array(2048*4),sectionMap=new T.DataTexture(sectionFrames,2048,1,T.RGBAFormat,T.FloatType);uniforms.sections={value:sectionMap};const sectionGLSL=`
 uniform highp sampler2D sections;
 attribute float sectionIndex;
 vec4 sectionFrame(){return texelFetch(sections,ivec2(int(sectionIndex),0),0);}
 vec3 bendRoad(vec4 frame,vec3 p){
  return vec3(frame.x+frame.z*p.x,p.y,frame.y+frame.w*p.x);
 }
`,groundMat=new T.ShaderMaterial({...horizonBlend,uniforms,side:T.DoubleSide,vertexShader:sectionGLSL+`attribute float lateral,canopyShade,cover;attribute vec4 snowMark;
attribute float settled,tyrePolish;
centroid varying float burnish;
centroid varying vec3 roadFrame;
// A thin bank triangle may cover only one MSAA sample. Interpolating at
// the pixel centre can extrapolate shade past 2 and negate lamp energy.
centroid varying float depthSnow,freshLayer;
centroid varying vec3 snowGradient;
centroid varying float lat,treeShade;varying vec3 pos;centroid varying vec4 mark;
void main(){
 lat=lateral;treeShade=canopyShade;mark=snowMark;
 burnish=tyrePolish;
 vec4 frame=sectionFrame();
 vec3 axis=mat3(modelMatrix)*vec3(frame.z,0.,frame.w);
 roadFrame=vec3(axis.xz,-position.z);
 snowGradient=vec3(axis.x*normal.x-axis.z*normal.z,normal.y,axis.z*normal.x+axis.x*normal.z);
 depthSnow=max(0.,cover+mark.x);
 freshLayer=settled;
 pos=(modelMatrix*vec4(bendRoad(frame,position+vec3(0.,mark.x+settled,0.)),1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,fragmentShader:exteriorOptics+`
#define SIGNAL_GROUND
`+lighting+forecourtGLSL+`
centroid varying float treeShade,depthSnow,freshLayer,burnish;
uniform vec3 moonDirection;
uniform float windowOffset;
uniform vec4 carShadow;
centroid varying vec3 snowGradient;
centroid varying vec4 mark;
centroid varying vec3 roadFrame;
uniform float driver;uniform sampler2D bankNormal,trackNormal,trackAO,bankAO,surfaceMap;uniform sampler2D grain;uniform float travel;centroid varying float lat;
float n(vec2 p){return texture2D(grain,p/512.).r;}
void main(){
float ahead=roadFrame.z;
float x=abs(lat),s=travel+ahead;vec2 p=vec2(lat,s);
vec4 surf=texture2D(surfaceMap,vec2(.5+lat/${2*surfaceSpan},s/${surfacePeriod}.));
float cut=mark.y;
float a=n(p*1.6),f=n(p*.4),l=n(p*vec2(55.,1.2));
vec3 crust=texture2D(grain,(p*9.+vec2(f,a)*.57)/512.).rgb;
float b=crust.r,c=n(p*72.);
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
// Wind fills the older tracks unevenly. Break up both shoulders of
// the wheel paths, retaining the longitudinal polish at their centre.
float path=smoothstep(.04,.96,surf.b+.28*(l-.5)+.2*(b-.5));
float groove=path*(1.-powder)*(.64+.36*scud);
float ice=surf.r*(1.-buried)*(1.-.55*smoothstep(0.,.024,veil*(1.-.82*cut)));
#ifdef SZ_MOBILE
// Preserve the longitudinal polish in the wheel paths. Fade detail
// according to its projected footprint before dropping distant samples.
float detail=1.-smoothstep(14.+7.*signalState.w,30.+9.*signalState.w,abs(pos.z));
float packGrain=mix(.5*(a+l),b,.35);
#else
float packGrain=n(p*vec2(14.,1.7)+vec2(a,b)*.24);
#endif
float snowpack=.45+.056*a+.075*b+.05*c+.08*f+.12*scud+.096*packGrain;
snowpack+=.14*powder-(.148+.13*(.5-l))*groove-.105*cut-.115*ice;
vec3 base=mix(vec3(.81,.89,.98),vec3(.95,.98,1.),powder)*snowpack;
vec3 bedNormal=normalize(snowGradient);
vec3 normal=bedNormal;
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
vec3 facets=vec3(.5);
if(nearField>0.){
 vec2 small=p*mat2(1.11,.63,-.63,1.11)+emboss*.012;
 vec3 fine=texture2D(bankNormal,small).xyz;
 emboss+=(fine.xy-.5)*nearField*(.96-.61*cut);
 facets=texture2D(grain,(p*37.+vec2(a,b))/512.).rgb;
}
float grains=mix(.5,facets.r,nearField);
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
mat2 roadAxes=mat2(roadFrame.x,roadFrame.y,-roadFrame.y,roadFrame.x);
float unpacked=max(edge,powder)*(1.-cut);
vec2 broken=vec2(-1.,1.)*(crust.gb-.5);
vec2 bump=roadAxes*(vec2(emboss.x,-emboss.y)+broken*(.19+.44*unpacked));
vec3 relief=vec3(bump.x,0.,bump.y);
float reliefScale=mix(.43,1.05,max(edge,powder))*(1.-.52*ice-.23*cut);
normal=normalize(normal+(relief-normal*dot(relief,normal))*reliefScale);
float white=(.54+.12*a+.09*b+.08*c+.14*f)*(.64+.36*abs(slope));
vec3 albedo=mix(base,white*vec3(.91,.97,1.),edge);
vec3 viewDir=normalize(cameraPosition-pos);
float wet=clamp(ice*(.95+.24*b)+(.12*groove+.085*cut)*packGrain+
 .37*burnish*cut,0.,1.)*(1.-edge)*(1.-powder);
// Powder disrupts a coherent reflection. Traffic polishes exposed glaze
// unevenly, so the highlight fragments over the same ruts as the tyres.
float glaze=wet*smoothstep(.22,.84,.42*groove+.38*packGrain+.35*l+.18*cut);
float rough=clamp(mix(.59,.225,wet)+.08*(1.-l)-.126*glaze,.115,.68);
vec3 micro=normalize(mix(bedNormal,normal,rough*.38));
micro=normalize(micro+vec3(roadFrame.x,0.,roadFrame.y)*((l-.5)*.045*glaze));
vec3 lampReflection;
float beamShadow=groundBeamShadow();
vec3 incident=headlampLight(pos,micro,viewDir,wet,rough,lampReflection)*beamShadow;
vec3 towardLamps=normalize(vec3(0.,.648,-1.91)*signalFrame-pos);
float incidence=clamp((max(0.,dot(bedNormal,towardLamps))+.02)/
 (max(.02,towardLamps.y)+.02),.12,1.8);
// Grazing beams reveal the broken crust. Compress self-shadowing on
// the back slope to retain diffuse fill from the surrounding snow.
float reliefLight=dot(normal-bedNormal,towardLamps);
float rake=clamp(reliefLight*(1.8+.85*unpacked-1.25*edge),-.4,.44)*(1.-wet);
incident*=sqrt(incidence)*(1.+rake);
vec3 col=vec3(0.);
if(solData.x<1.)col=finish(albedo,groove,incident);
 if(solData.x>0.){
  float nDotL=max(0.,dot(normal,solDir));
  float sunlight=solarShade(pos+bedNormal*.21);
  if(solSoft==0.)sunlight*=1.-.55*forestShade;
  vec3 fill=solFill*(.79+.31*normal.y)*(1.-.23*forestShade);
  vec3 direct=solKey*sqrt(nDotL*2.7)*sunlight;
  if(solKey.r>0.){
   vec3 H=normalize(solDir+viewDir);
   direct+=solKey*sunlight*pow(max(0.,dot(H,normal)),84.)*(.105+.4*wet);
  }
  vec3 daylight=albedo*(fill+direct)*(.86+.21*ao);
  daylight*=1.-.12*groove-.15*wet;
  daylight+=incident*albedo*(.16+.53*solData.w);
  col=mix(col,daylight,solData.x);
 }
// Cold skylight on rounded drifts, compressed walls and the broken lip.
float hollow=smoothstep(.018,.31,-mark.x);
float ridge=smoothstep(.001,.036,mark.x);
float lunar=max(0.,dot(normal,moonDirection));
float sky=.68*max(0.,normal.y)+.67*lunar*(1.-.86*snowDensity);
col+=albedo*vec3(.026,.031,.041)*sky*(1.-.58*hollow)*(1.-.4*forestShade);
// Headlights catch the slope facing the driver and leave the lee side dark.
float forwardLight=(1.-smoothstep(-6.,-1.,pos.z))*smoothstep(.66,.93,slope);
float crest=smoothstep(.085,.24,depthSnow)*(1.-smoothstep(lane-.5,lane+.5,x))*forwardLight;
float lee=1.-smoothstep(-.13,.025,face);
// The plough exposes denser strata on steep faces. Bend the seams
// with the bank and bury them again under a fresh cap of powder.
float wallSnow=smoothstep(lane-.14,lane+.84,x)*smoothstep(.045,.36,depthSnow)
 *(1.-smoothstep(.64,.99,bedNormal.y))*(1.-smoothstep(15.,43.,length(pos)));
if(wallSnow>.001){
 float height=depthSnow+.103*(a-.5)+.19*(f-.5)+.031*(b-.5);
 float seam=n(vec2(s*.67+2.6*f,height*12.7+1.4*a));
 float chips=smoothstep(.31,.77,.46*seam+.29*b+.25*grains);
 float packedWall=wallSnow*(1.-.76*chips);
 col*=1.+wallSnow*(.17*(seam-.5)+.16*(grains-.5));
 col*=mix(vec3(1.),vec3(.74,.816,.907),packedWall);
 col+=wallSnow*chips*(.024+.067*incident)*vec3(.8,.92,1.);
}
#ifdef SZ_MOBILE
float ripples=crest>0.?n(vec2(lat*1.6,s*12.+a*1.7)):.5;
#else
float ripples=n(vec2(lat*1.6,s*12.+a*1.7));
#endif
col*=1.+forwardLight*buried*clamp(2.4*face,-.51,.44);
col*=1.+crest*(.21*(ripples-.5)+.1*b-.54*lee);
col*=mix(vec3(1.),vec3(.59,.72,.87),crest*lee);
col*=clamp((.49+.58*ao)*(.98+.12*lunar*(1.-snowDensity)),.49,1.32);
col*=1.+.23*ridge-.14*hollow+.35*(grains-.5)+.19*(c-.5);
if(cut>.001){
 // Compression darkens the floor, leaving a broken rim of loose snow.
 // Resolve the shoulders, two evacuation channels and staggered tread
 // blocks only while the pitch covers enough pixels in this view.
 float u=mark.z,a=abs(u),shoulder=smoothstep(.55,.79,a);
 float wear=smoothstep(.37,.84,burnish);
 float phase=mark.w*13.4-.54*a-.21*shoulder+.14*sign(u)+.12*(c-.5);
 float du=max(.01,fwidth(u)),aa=max(.015,fwidth(phase));
 float clarity=(1.-smoothstep(.18,.62,aa))*(1.-smoothstep(.09,.42,du))*(1.-wear);
 float tooth=fract(phase)-.5;
 float slot=1.-smoothstep(.065,.092+aa,abs(tooth));
 float rib=1.-smoothstep(.026,.06+du,abs(a-.46));
 float sipe=1.-smoothstep(.015,.033+aa,abs(abs(tooth)-.31));
 float crest=max(rib,slot)+.28*sipe;
 float bevel=tooth*(1.-smoothstep(.09,.19+aa,abs(tooth)));
 float grainBreak=.72+.48*b+.26*(grains-.5);
 float relief=(.36*(crest-.38)+1.85*bevel)*clarity*grainBreak;
 float wall=smoothstep(.52,.98,a)*(1.-smoothstep(.95,1.3,a));
 col*=1.+cut*(relief+.11*wall*(b+.35)-.09-.12*wear+.1*(l-.5));
 col+=vec3(.016,.029,.045)*cut*hollow*(1.-wear);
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
// Sparse tilted facets return light only when the half vector crosses
// their lobe. Their orientation is fixed in road space, never in screen UV.
float crystals=nearField*smoothstep(.73,.96,grains)*(1.-.65*cut)*(1.-wet);
vec2 tilt=roadAxes*(facets.gb-.5);
vec3 crystal=normalize(vec3(tilt.x,.025,tilt.y)+.045*normal);
float align=abs(dot(crystal,normalize(viewDir+towardLamps)));
col+=incident*crystals*(.18+1.6*smoothstep(.89,.995,align));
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
 if(crystals>0.)spec+=crystals*smoothstep(.92,.998,abs(dot(crystal,normalize(viewDir+ldir))));
 float visibility=abs(pos.z)<12.?signalVisibility(lamp,-delta):1.;
 // Broad snow bounce reaches banks even on the unlit side of a ridge.
 float bounce=.095*(1.-.74*wet)*ao*(1.-.65*shadeFraction)*(1.-.65*normal.y);
 street+=streetTint(streetAxes[i])*power*(albedo*albedo*(visibility*diffuse+bounce)+visibility*2.1*spec);
}
col=sqrt(col*col+street*(1.-smoothstep(145.,230.,length(pos))));
col=forecourt(col,pos,bedNormal,viewDir,incident,lat,b,l,a,cut);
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
// Mesh rows advance in 3 m increments. Fade relative to the moving eye,
// ending before the final row even just before the next rebuild.
float remaining=ahead-windowOffset;
float horizon=max(smoothstep(190.,240.,length(pos.xz)),max(smoothstep(66.,89.,-remaining),smoothstep(202.,242.,remaining)));
horizon=max(horizon,smoothstep(42.,78.,abs(lat)));
if(horizon>=1.)discard;
if(solData.x>0.){
 float foggy=1.-exp(-(.002+.006*solData.y+.019*snowDensity*snowDensity)*max(0.,length(pos)-9.));
 col=mix(col,solMist,solData.x*foggy);
}
 gl_FragColor=vec4(col,1.-horizon);}`}),mirrorSurface=touchDisplay?new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms,vertexShader:groundMat.vertexShader,fragmentShader:exteriorOptics+`
#define SIGNAL_GROUND
`+lighting+forecourtGLSL+`
 centroid varying float lat,treeShade,depthSnow,freshLayer,burnish;
 centroid varying vec4 mark;
 centroid varying vec3 snowGradient;
 uniform sampler2D surfaceMap;
 uniform float driver,travel;
 centroid varying vec3 roadFrame;
 void main(){
  float ahead=roadFrame.z;
  vec3 mask=texture2D(surfaceMap,vec2(.5+lat/${2*surfaceSpan},(travel+ahead)/${surfacePeriod}.)).rgb;
  float edge=smoothstep(${laneWidth+.08},${laneWidth+.86},abs(lat));
  float powder=max(edge,smoothstep(.002,.065,depthSnow+freshLayer+.04*mask.g))*(1.-mark.y);
  float groove=mask.b*(1.-powder),ice=mask.r*(1.-powder);
  float shade=1.-.41*clamp(treeShade*edge,0.,1.);
  float lip=smoothstep(.001,.024,mark.x);
  vec3 albedo=vec3(.86,.92,.99)*(.685+.077*powder-.07*groove-(.16+.1*burnish)*mark.y+.12*lip-.13*ice)*shade;
  vec3 n=normalize(snowGradient),v=normalize(cameraPosition-pos);
  vec3 energy=vec3(0.);
  for(int i=0;i<9;i++){
   if(lampPower[i]<=0.)break;
   vec3 d=lights[i]-pos;
   float flux=streetFlux(d,lampPower[i],streetAxes[i]);
   if(flux>0.)energy+=streetTint(streetAxes[i])*flux*max(.06,dot(n,normalize(d)));
  }
  vec3 col=mix(finish(albedo,groove,vec3(0.)),albedo*(solFill+solKey*max(0.,dot(n,solDir))),solData.x);
  vec3 lit=albedo*albedo*energy;
  if(abs(pos.z)<15.&&abs(pos.x)<13.)lit+=signals(pos,n,v,0.,.6,albedo*albedo);
  col=sqrt(col*col+lit);
  col=forecourt(col,pos,n,v,vec3(0.),lat,.5,.5,.5,mark.y);
  gl_FragColor=vec4(col,1.-smoothstep(66.,89.,-ahead));
 }`}):null,coarseMesh=mesh(ground,groundMat),dummy=new T.Object3D,batches=[];function batch(e,t,o=128){const r=new T.InstancedBufferAttribute(new Float32Array(o),1);e.setAttribute("visibility",r.setUsage(T.DynamicDrawUsage));let a=new T.InstancedMesh(e,t,o);return a.frustumCulled=!1,scene.add(a),batches.push(a),a.renderOrder=1,(s,n,h,w,i,p,c=1,l=0,g=0)=>{r.setX(a.count,s),dummy.position.set(n,h,w),dummy.scale.set(i,p,c),dummy.rotation.set(0,g,l,"YXZ"),dummy.updateMatrix(),a.setMatrixAt(a.count++,dummy.matrix)}}const roadsideVert=`attribute float visibility;varying float power;varying vec2 v;
void main(){
 power=visibility;v=uv-.5;
 gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
}`;function solid(e,t=new T.BoxGeometry){return batch(t,new T.ShaderMaterial({...horizonBlend,uniforms:{...solar.u,tint:{value:new T.Color(e).convertLinearToSRGB()}},vertexShader:roadsideVert,fragmentShader:sunGLSL+`uniform vec3 tint;varying float power;
  void main(){gl_FragColor=vec4(tint*(1.+solFill*solData.x*2.1),power);}`}))}const pole=solid(855568,new T.CylinderGeometry(.65,1,1,10)),metal=solid(2238522),bulb=batch(new T.BoxGeometry,new T.ShaderMaterial({...horizonBlend,uniforms:solar.u,vertexShader:`attribute float visibility;varying float power,underside;varying vec2 v;
 void main(){
  power=visibility;v=uv;underside=max(0.,-normal.y);
  gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
 }`,fragmentShader:sunGLSL+`varying float power,underside;varying vec2 v;
 void main(){
  vec2 edge=min(v,1.-v);
  float band=smoothstep(.03,.095,min(edge.x,edge.y)+.5*fwidth(edge.y));
  float ribs=mix(.88+.12*cos(v.y*60.),1.,smoothstep(.045,.15,fwidth(v.y)));
  vec3 emitter=vec3(2.24,1.66,1.12)*ribs;
  gl_FragColor=vec4(mix(vec3(.15,.16,.18),emitter,underside*band*solData.w),power);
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
    lit=vec4(tint*(light+solFill*solData.x),visibility);
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:"varying vec4 lit;void main(){gl_FragColor=lit;}"}))}const reflect=markerMaterial(16738358,3.8),postWhite=markerMaterial(9936814,1.2),postCap=markerMaterial(2238522,1),wand=markerMaterial(14371109,1.6),tape=markerMaterial(16772548,6),glowMaterial={transparent:!0,depthWrite:!1,blending:T.AdditiveBlending,vertexShader:roadsideVert},aura=batch(new T.PlaneGeometry,new T.ShaderMaterial({...glowMaterial,fragmentShader:`
varying float power;varying vec2 v;
void main(){
 float r=length(v);
 float a=pow(max(0.,1.-2.*r),4.)*.52+exp(-r*22.)*.88+exp(-length(v*vec2(10.,220.)))*.38;
 gl_FragColor=vec4(1.24,.816,.397,a*.86*power);
}`}));function freshSnow(e,t){const o=winterAt(e),r=driftDepth(e,t,o),a=abs(t)-bankStart-bankSetback(o,t);if(a<-.16)return r;let s=Math.sign(t),n=smoothSnow((a+.1*sin(e*1.6)+.06*sin(e*3.4+s))/1.85);t-=s*vergeShift;let h=.045*sin(3*e+t*2)+.052*sin(e*2.7-t*4)+.036*sin(t*9+e*5)+.1*sin(e*.7+t*3),w=.82+.17*sin(e*.51+s+phase)+.12*sin(e*.92+t)+.085*sin(e*1.58+s*2),i=min(1,max(0,(a-1.78)*.22));const p=max(0,s*o.aspect)*smoothSnow((a-2.95)/2.8),c=w+h+i*(.96+.64*sin(e*.13+t*.43)+.58*sin(e*.23+t*.22));return max(r,n*c*(1-.88*p)*(1-smoothSnow((a-29)/32)))}const roadsideRows=new Array(128);function objects(e,t){const o=e/3&127;let r=roadsideRows[o];if(!r||r.s!==e||r.seed!==seed||r.phase!==phase){const a=[];generateRoadside(e,(s,n,h,w,i)=>a.push({type:s,x:n,z:h,h:w,j:i})),r=roadsideRows[o]={s:e,seed,phase,items:a}}for(const a of r.items)t(a.type,a.x,a.z,a.h,a.j,a)}function generateRoadside(e,t){const o=rng(seed+Math.imul(e,789221)),r=winterAt(e),{woods:a,meadow:s,white:n}=r,h=signPlan(winterBlock(e)),w=h.boards.get(e),i=h.clear.get(e);w&&t("sign",w.x,w.s,2.7,w.kind);function p(b,k,y,f,v){if(!(i&&k*i>=0)){if(b==="pine"&&abs(k)>14){const d=roadPoint(y,k),u=landAt(d.x,d.z),m=featureGap(u,d.x,d.z);if(m<9||forestCover(d.x,d.z,u,m)+.26*r.woods<landRandom(Math.floor(d.x),Math.floor(d.z),46)*smoothSnow((abs(k)-14)/23))return}t(b,k,y,f,v)}}const c=Math.round((e-firstLamp)/lampSpacing),l=e-firstLamp-c*lampSpacing,g=hasStreetLight(r),x=a>=.65&&e%12===0,M=x?heading(e+9)-heading(e-9):0;for(let b of[-1,1]){if(b>0&&r.bay)continue;g&&l===0&&b===(c%2===0?1:-1)&&t("lamp",b*lampX,e),e%24===0&&a<.65&&!n&&p("marker",b*markerX,e),x&&(e%36===0||b*M<-.078)&&p("marker",b*markerX,e,1.42);const k=.5+.3*sin(e*.029+b*2+phase)+.2*sin(e*.071+b),y=b>0?r.right:r.left,f=max(s,r.field,r.aspect*b,r.clearing*(1-.64*a),smoothSnow(-y/12),min(1,max(0,r.openness+.48*(k-.5)))),v=r.height*(1.09-.22*k),d=b*(treeLine+5*o()+f*8),u=(7+13*o())*v;o()>.33+.3*sin(e*.035+phase)+f&&(!g||abs(l)>3)&&p("pine",d,e,u,Math.floor(o()*8)),a>.01&&o()<a*.89*(1-f)&&p("pine",b*(treeLine+1.35*o()+2*(1-a)),e,(18+o()*10)*v,Math.floor(o()*8));for(let m=0;m<4;m++){const z=9+6*sin(phase+e*.028)**2+o()*22,L=vergeShift+z*(1-a*.68)+a*(3+m)+f*30;m>0&&f>.28*m||p("pine",b*L,e+o()*3,(10+18*o())*v,Math.floor(o()*8))}}}const roadsideWindow={items:[],start:1/0};function collectRoadside(e,t,o,r,a,s){roadsideWindow.items.push(s||{type:e,x:t,z:o,h:r,j:a})}function visibleRoadside(e){const t=roadsideWindow;if(t.start!==e||t.seed!==seed||t.phase!==phase||t.source!==objects){t.items.length=0;for(let o=e-96;o<e+261;o+=3)objects(o,collectRoadside);t.start=e,t.seed=seed,t.phase=phase,t.source=objects}return t.items}function smallFir(e,t,o,r,a,s){return{variant:t,q:o,ds:r,h:a,angle:s,point:roadPoint(e+r,o),bed:roadHeight(e+r),base:freshSnow(e+r,o),slope:hillside(e+r,o)}}const bodyRotation=new T.Quaternion,bodyAngles=new T.Euler;function renderRoad(e=1/60){beginFilm(),bodyRotation.setFromEuler(bodyAngles.set(chassisPitch,0,chassisRoll)),aimHeadlights(),aimSignals(),uniforms.forestShade.value=winterAt(distance).woods;const t=Math.floor(distance/3)*3,o=vehicleOrigin(),r=cos(yaw),a=sin(yaw);solar.orient(r,a,beamUniforms.snowDensity.value);const s=uniforms.driftLip.value;s.set(0,0,0,0);for(const i of winterBlock(distance).drifts){const p=i.at-distance;if(p<1||p>66||!i.full||i.height<.16)continue;const c=roadHeight(i.at)+terrain(i.at,0)+powderDepth(i.at,0)-chassisHeave,l=roadPoint(i.at),g=l.x-o.x,x=l.z-o.z;s.set(g*r-x*a,c,x*r+g*a,clamp((p-2)/4,0,1)*clamp((66-p)/12,0,1));break}const n=snowStart!==t;n&&scrollRoad(t),positionSnow(t,o,r,a),uniforms.travel.value=t,uniforms.driver.value=yaw,uniforms.windowOffset.value=distance-t,beginForest(r,a);for(const i of batches)i.count=0;const h=lunarAzimuth-yaw;uniforms.moonDirection.value.set(sin(h)*cos(lunarAltitude),sin(lunarAltitude),-cos(h)*cos(lunarAltitude)),landscapeView(o,r,a),passView(o,r,a);for(const i of lamps)i.set(999,0,999);lampPower.fill(0);for(const i of streetAxes)i.set(0,0);let w=serviceArea.place(o,r,a);for(const i of visibleRoadside(t)){const{type:p,x:c,z:l,h:g,j:x}=i,M=i.point??=roadPoint(l,c),b=M.x-o.x,k=M.z-o.z,y=l-distance,f=b*r-k*a,v=-k*r-b*a,d=Math.sign(c),u=(i.bed??=roadHeight(l))-chassisHeave;if(p==="pine"){if(y<240&&y>-87){if(i.width===void 0){const S=g>=18?1.55*winterAt(l).woods:0;i.width=min(g*(.35+.04*x),max(2.2,(abs(c)-laneWidth+S)*1.7)),i.base=freshSnow(l,c),i.slope=hillside(l,c),i.angle=abs(l*.73+x*1.91+c*.37)%tau}const F=i.width,D=u+i.base+i.slope;if(signalBlocker(f,v,.1+.006*g,D+g),placeTree(x,f,D-.2,v,F*.5,g,i.angle+yaw,y<0?smoothSnow((-y-66)/21):smoothSnow((y-180)/60)),n&&abs(c)<18&&shadeBank((l-t+90)*2,c,min(3.4,1+F*.29)),abs(y)<70&&abs(c)<24){i.firs||(i.firs=[],x%3!==0&&abs(c)>treeLine+1&&i.firs.push(smallFir(l,x+3+Math.floor(l)&7,c-d*(.8+.45*abs(l*.23%1)),-.19-.1*sin(l),1.05+1.5*abs((x*.37+l*.11)%1),l*.41+x)),(x===1||x===5)&&abs(c)>6.8&&l%2===0&&i.firs.push(smallFir(l,x+5&7,c+d*1.15,.42,.9+1.35*abs((l*.17+x*.29)%1),l*.57)));for(const S of i.firs){const{variant:q,q:V,ds:C,h:O,angle:j}=S,B=S.point.x-o.x,R=S.point.z-o.z,U=smoothSnow((abs(y)-48)/22);n&&shadeBank((l+C-t+90)*2,V,.52+O*.26,1-U),placeTree(q,B*r-R*a,S.bed-chassisHeave+S.base+S.slope-.14,-R*r-B*a,O*.37,O,j+yaw,U)}}}continue}const m=lampVisibility(y);if(!m)continue;if(p==="sign"){roadSigns.place(x,m,f,u,v,l,d),signalBlocker(f,v,.044,u+2.42),n&&shadeBank(Math.round((l-t+90)*2),c,.38,.55);continue}if(p==="marker"){const F=u+terrain(l,c),D=yaw-M.a,S=knockedMarkers.has(i.markerKey??=l+","+d);S||signalBlocker(f,v,g?.035:.055,F+(g||.82)),n&&shadeBank((l-t+90)*2,c,.34,.56),S?g?wand(m,f+d*g*.47,F+.05,v,.064,g,.064,-d*1.5):postWhite(m,f+d*.38,F+.05,v,.102,.82,.1,-d*1.5):g?(wand(m,f,u+g*.5,v,.067,g,.067),tape(m,f,u+.63,v,.075,.16,.075),tape(m,f,u+1.23,v,.075,.12,.075)):(postWhite(m,f,u+.41,v,.102,.82,.1,0,D),postCap(m,f,u+.69,v,.11,.21,.11,0,D),reflect(m,f+.06*sin(D),u+.71,v+.06*cos(D),.078,.115,.01,0,D));continue}n&&shadeBank((l-t+90)*2,c,.58,.75),pole(m,f,u+3.48,v,.135,6.96,.135),signalBlocker(f,v,.075,u+6.96);const z=yaw-M.a,L=cos(z),A=-sin(z),G=f-d*2.39*L,P=v-d*2.39*A;metal(m,f-d*1.06*L,u+7.23,v-d*1.06*A,2.32,.095,.105,-d*.31,z),metal(m,f-d*.48*L,u+6.86,v-d*.48*A,1.38,.06,.06,-d*.78,z),metal(m,G,u+7.56,P,1.1,.19,.42,0,z),bulb(m,G,u+7.44,P,.97,.105,.38,0,z),solar.lamps>0&&aura(solar.lamps*m*(.22+.56*snowAir.rate),G,u+7.39,P+.12,14,14),lampPower[w]=m*solar.lamps,streetAxes[w].set(-d*L,-d*A),lamps[w++].set(G,u+7.3875,P)}n&&(canopyShade.needsUpdate=!0),updateSnowGrid(t,n);for(const i of batches){if(!i.count)continue;const p=i.geometry.attributes.visibility;p.clearUpdateRanges(),p.addUpdateRange(0,i.count),p.needsUpdate=!0,i.instanceMatrix.clearUpdateRanges(),i.instanceMatrix.addUpdateRange(0,i.count*16),i.instanceMatrix.needsUpdate=!0}beamShadows.draw(),camera.fov=T.MathUtils.lerp(cfg.fov+min(8,speed*.2),introFov,windshield),camera.updateProjectionMatrix(),offsetProjection(camera),camera.position.copy(head).addScaledVector(introOffset,windshield).multiplyScalar(.001),camera.position.y+=1.39,camera.rotation.set(tilt-.066+.045*windshield,look+.106*windshield,roll,"YXZ"),camera.quaternion.premultiply(bodyRotation),snowfall(e),sprayStep(),skyDome.rotation.y=yaw,renderer.setRenderTarget(outside),renderer.render(scene,camera),inside(),finishFilm(e)}
