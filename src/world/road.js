const winterSkyGLSL=`
 vec3 nightSky(vec3 panorama,float storm){
  return mix(panorama*vec3(.64,.69,.76)+vec3(.038,.061,.1),vec3(.175,.239,.317),.84*storm);
 }`,skySnow={value:0};function winterSky(){const t=surface(4096,1024),o=rng(287674);t.fillStyle=gradient(t,0,520,"#050a1a","#0e1726","#213550","#565f7a"),t.fillRect(0,0,4096,1024);for(let i=0;i<2400;i++){const n=20+o()*410;disk(t,o()*4096,n,.2+o()**4*.85,"rgba(225,235,245,"+(.1+.35*o())*(1-n/520)+")")}t.globalCompositeOperation="lighter",glow(t,2940,365,156,"#97acc33b"),glow(t,2940,365,34,"#d7e3ed75"),disk(t,2940,365,4.2,"#eff6ff"),t.globalCompositeOperation="source-over";for(let i=0;i<3;i++){t.fillStyle=["#243956","#172941","#0e1c31"][i];for(let n=0;n<4096;n++){const c=tau*n/4096,b=430+30*i+23*sin(7*c+i)+9*sin(22*c)+4*sin(65*c+i);t.fillRect(n,b-o()*(i===2?13:3),1,610)}}t.fillStyle=gradient(t,458,90,"#1b2b4200","#142238","#0a1120"),t.fillRect(0,458,4096,566);const r=tex(t);r.wrapS=T.RepeatWrapping;const a=new T.Mesh(new T.SphereGeometry(1,64,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:!1,depthTest:!1,uniforms:{map:{value:r},snowDensity:skySnow},vertexShader:`varying vec2 v;
  void main(){
   v=vec2(uv.x,2.*uv.y-.5);
   gl_Position=(projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.)).xyww;
  }`,fragmentShader:winterSkyGLSL+`varying vec2 v;uniform sampler2D map;uniform float snowDensity;
  void main(){
   vec3 sky=texture2D(map,v).rgb;
   gl_FragColor=vec4(nightSky(sky,snowDensity),1.);
  }`}));return a.renderOrder=-10,a.frustumCulled=!1,scene.add(a),a}const skyDome=winterSky(),exteriorOptics=winterSkyGLSL+`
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
 }`,noise=(()=>{const r=new Uint8Array(1048576);for(let i=511;i>=0;i--)for(let n=0;n<512;n++){const c=i*2048+n*4;r[c]=Math.round(random()*255),r[c+3]=255}for(let i=0;i<512;i++)for(let n=0;n<512;n++){const c=i*2048+n*4,b=r[i*2048+(n+1&511)*4]-r[i*2048+(n-1&511)*4],v=r[(i+1&511)*2048+n*4]-r[(i-1&511)*2048+n*4];r[c+1]=256+b>>1,r[c+2]=256+v>>1}const a=new T.DataTexture(r,512,512);return a.wrapS=a.wrapT=T.RepeatWrapping,a.anisotropy=4,a.generateMipmaps=!0,a.magFilter=T.LinearFilter,a.minFilter=T.LinearMipmapLinearFilter,a.needsUpdate=!0,a})(),lamps=Array.from({length:9},()=>new T.Vector3(999,0,999)),uniforms={...beamUniforms,bankNormal:{value:scan("Snow014","NormalGL")},trackNormal:{value:scan("Snow006","NormalGL")},trackAO:{value:scan("Snow006","AmbientOcclusion")},bankAO:{value:scan("Snow014","AmbientOcclusion")},lights:{value:lamps},grain:{value:noise},surfaceMap:{value:surfaceTexture},travel:{value:0},driver:{value:0}};function lampVisibility(e){return 1-(e<0?smoothSnow((-e-66)/21):smoothSnow((e-130)/108))}const lampPower=new Float32Array(lamps.length),streetAxes=beamUniforms.streetAxes.value;uniforms.lampPower={value:lampPower},uniforms.skyMap=skyDome.material.uniforms.map,uniforms.windowOffset={value:0};const lunarAzimuth=(.75-2940/4096)*tau,lunarAltitude=(.5-365/1024)*Math.PI/2;uniforms.moonDirection={value:new T.Vector3},uniforms.forestShade={value:0},uniforms.carShadow={value:new T.Vector4},uniforms.driftLip={value:new T.Vector4};const lastIceView=new T.Matrix4,iceTurn=new T.Matrix4;let iceYaw=0;uniforms.iceSky={value:null},uniforms.iceView={value:new T.Matrix4},uniforms.iceStrength={value:0};const lighting=headlightsGLSL+`uniform vec3 lights[9];uniform float lampPower[9],forestShade;varying vec3 pos;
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
color*=vec3(.152,.198,.257)*(1.-.26*forestShade);
return mix(color,nightFog,smoothstep(0.,88.-24.*snowDensity,d)*.98)+direct*incident;}`,snowX=20,flank=[...Array.from({length:30},(e,t)=>(t+1)*.18),5.55,5.75,5.95,6.15,6.35,6.6,6.85,7.1,7.4,7.7,8,8.5,10,12,16,24,29,33,44,55,68,180].map(e=>Math.round(e*snowX)/snowX),rows=674,profile=[...flank.map(e=>-e).reverse(),0,...flank],N=profile.length;let ground=new T.PlaneGeometry(1,1,N-1,rows-1),attr=ground.attributes.position;ground.setAttribute("lateral",new T.Float32BufferAttribute(Array.from({length:N*rows},(e,t)=>profile[t%N]),1));const canopyShade=new T.BufferAttribute(new Float32Array(N*rows),1);ground.setAttribute("canopyShade",canopyShade);const snowCover=new T.BufferAttribute(new Float32Array(N*rows),1);ground.setAttribute("cover",snowCover);function shadeBank(e,t,o,r=1){const a=2*o,i=1/(o*o);for(let n=0;n<N;n++){const c=profile[n]-t;if(abs(c)>=o)continue;const b=min(rows-1,Math.floor(e+a));for(let v=max(0,Math.ceil(e-a));v<=b;v++){const s=(v-e)*.5,u=max(0,1-(c*c+s*s)*i),f=v*N+n;canopyShade.array[f]=max(canopyShade.array[f],r*u*u)}}}function mesh(e,t){let o=new T.Mesh(e,t);return scene.add(o),o.frustumCulled=!1,o}const horizonBlend={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor},forecourtGLSL=`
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
}`,sectionFrames=new Float32Array(2048*4),sectionMap=new T.DataTexture(sectionFrames,2048,1,T.RGBAFormat,T.FloatType);uniforms.sections={value:sectionMap};const sectionGLSL=`
 uniform highp sampler2D sections;
 attribute float sectionIndex;
 vec4 sectionFrame(){return texelFetch(sections,ivec2(int(sectionIndex),0),0);}
 vec3 bendRoad(vec4 frame,vec3 p){
  return vec3(frame.x+frame.z*p.x,p.y,frame.y+frame.w*p.x);
 }
`,groundMat=new T.ShaderMaterial({...horizonBlend,uniforms,side:T.DoubleSide,vertexShader:sectionGLSL+`attribute float lateral,canopyShade,cover;attribute vec4 snowMark;
attribute float settled,tyrePolish;
uniform float travel;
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
 // Snow thrown from alternating plough passes. Fade before the tyre
 // grid and leave cleared aprons and footings at their original height.
 float berm=smoothstep(5.36,5.92,abs(lat))*(1.-smoothstep(6.23,7.63,abs(lat)))*smoothstep(.08,.38,cover);
 float station=travel-position.z;
 float windrow=berm*(.074+.046*sin(station*1.17+lat)+.03*sin(station*3.86+lat*5.4)
                      +.035*sin(station*.47-lat*9.));
 depthSnow+=windrow;
 pos=(modelMatrix*vec4(bendRoad(frame,position+vec3(0.,mark.x+settled+windrow,0.)),1.)).xyz;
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
uniform sampler2D iceSky;uniform mat4 iceView;uniform float iceStrength;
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
// Two generations of traffic drift independently across the compacted base.
 // Keep the traction map intact. Thin edges broaden to a pixel in the distance.
 float offset=x-lane*.5;
 float wave=s*.123+sign(lat)*1.71;
 float wander=.159*sin(wave)+.09*sin(s*.059+.7*sign(lat));
 float printA=abs(abs(offset-wander)-.75)+.057*(b-.5)+.043*(l-.5);
 float printB=abs(abs(offset+.29*sin(s*.092+1.4*sign(lat))-.15*sin(s*.044))-.837)+.075*(a-.5);
 float feather=min(.22,.4*fwidth(lat)+.019);
 float trackA=1.-smoothstep(.053,.169+feather+.06*f,printA);
 float trackB=1.-smoothstep(.041,.125+feather+.085*scud,printB);
 float eroded=smoothstep(.22,.72,.26*b+.34*a+.4*scud);
 float oldTracks=max(trackA*(.61+.39*eroded),trackB*(.29+.57*f));
 float exposed=(1.-powder)*(1.-edge)*(1.-cut);
 float groove=mix(path,mix(.32*path,1.,oldTracks),1.-smoothstep(37.,76.,abs(pos.z)))*exposed*(.64+.36*scud);
 float lip=exposed*(1.-smoothstep(.018,.11+feather,abs(printA-.218)))*eroded;
 float grit=smoothstep(.47,.81,.41*b+.33*l+.26*a);
 float churn=exposed*grit*max(.68*trackB,trackA);
 float slush=churn*(.38+.62*surf.g);
 // Salt exposes small pieces of aggregate where the base is already hard.
 float thaw=smoothstep(.42,.79,.51*f+.27*grit+.22*l);
 float asphalt=thaw*exposed*trackA*(1.-surf.r)*smoothstep(.48,.88,surf.b);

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
snowpack+=.16*powder-(.181+.156*(.5-l))*groove-.105*cut-.115*ice;
vec3 base=mix(vec3(.81,.89,.98),vec3(.95,.98,1.),powder)*snowpack;
base*=1.+.14*lip-.14*churn;
base=mix(base,vec3(.243,.217,.196)*(.65+.7*c),slush*.64);
base=mix(base,vec3(.107,.118,.128)*(.51+.96*c+.31*grit),.76*asphalt);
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
float plough=smoothstep(lane-.1,lane+.84,x)*(1.-smoothstep(lane+1.57,lane+3.3,x));
float clods=smoothstep(.43,.79,b+.29*(a-.5))*(lip+plough)*nearField;
bump+=roadAxes*(broken*(.5*churn+1.12*clods)+vec2(.24*sign(offset-wander)*sign(printA-.218)*lip,0.));
vec3 relief=vec3(bump.x,0.,bump.y);
float reliefScale=mix(.39,.92,max(edge,powder))*(1.-.52*ice-.23*cut);
normal=normalize(normal+(relief-normal*dot(relief,normal))*reliefScale);
float white=(.54+.12*a+.09*b+.08*c+.14*f)*(.64+.36*abs(slope));
vec3 albedo=mix(base,white*vec3(.91,.97,1.),edge);
vec3 viewDir=normalize(cameraPosition-pos);
float wet=clamp(ice*(.95+.24*b)+(.29*groove+.085*cut)*packGrain+.41*slush+.25*asphalt+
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
vec3 towardLamps=normalize(vec3(0.,dippedSeat.yz)*signalFrame-pos);
float incidence=clamp((max(0.,dot(bedNormal,towardLamps))+.02)/
 (max(.02,towardLamps.y)+.02),.12,1.8);
// Grazing beams reveal the broken crust. Compress self-shadowing on
// the back slope to retain diffuse fill from the surrounding snow.
float reliefLight=dot(normal-bedNormal,towardLamps);
float rake=clamp(reliefLight*(1.8+.85*unpacked-1.25*edge),-.4,.44)*(1.-wet);
incident*=sqrt(incidence)*(1.+rake);
albedo*=1.-.104*groove+.15*clods-.125*plough*smoothstep(.38,.86,a);
albedo*=mix(vec3(1.),vec3(.91,.853,.76),plough*grit);
vec3 col=finish(albedo,groove,incident);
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
// Approximate diffusion through loose snow with a broader wrap lobe than
// the surface normal. Thin lips transmit more blue light than packed tracks.
float loose=max(edge,powder)*(1.-.79*cut);
float thickness=clamp(.24+depthSnow*2.7+.42*hollow-.19*ridge,.05,1.);
float wrap=clamp(.52+.48*dot(normal,normalize(vec3(0.,.78,0.)-pos)),0.,1.);
float through=(1.-thickness)*(.55*ridge+.48*abs(face)+.32*(1.-ao));
vec3 diffuseSnow=incident*albedo*(.46+.33*wrap);
col=mix(col,diffuseSnow,.18*loose*min(1.,incident.g*2.));
col+=loose*through*(incident+vec3(.018,.034,.065)*sky)*vec3(.14,.25,.38);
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
 if(wet>.03&&iceStrength>0.){
 vec3 ray=reflect(-viewDir,micro);
 vec4 clip=iceView*vec4(ray,0.);
 vec2 uv=.5+.5*clip.xy/max(.01,clip.w);
 vec2 border=min(uv,1.-uv);
 float valid=smoothstep(.0,.085,min(border.x,border.y))*step(.01,clip.w);
 vec3 env=textureLod(iceSky,uv,rough*6.).rgb;
 reflected=mix(reflected,min(env,vec3(1.5625)),valid*iceStrength);
 }
 float gloss=wet*wet*fresnel*(1.-rough)*(1.-smoothstep(32.,65.,length(pos)));
 col=sqrt(mix(col*col,reflected,gloss));
}
// Sparse tilted facets return light only when the half vector crosses
// their lobe. Their orientation is fixed in road space, never in screen UV.
float crystals=nearField*smoothstep(.658,.927,grains)*(1.-.68*cut)*(1.-wet);
vec2 tilt=roadAxes*(facets.gb-.5);
vec3 crystal=normalize(vec3(tilt.x,.025,tilt.y)+.045*normal);
float align=abs(dot(crystal,normalize(viewDir+towardLamps)));
col+=incident*crystals*(.05+2.25*smoothstep(.895,.999,align));
col=sqrt(col*col+.4*lampReflection*beamShadow*beamShadow);
col*=1.-edge*.27*smoothstep(4.5,7.,x);
float shadeFraction=clamp(treeShade*edge,0.,1.);
col*=1.-shadeFraction*.68*(1.-smoothstep(38.,80.,abs(pos.z)));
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
 float bounce=.139*(1.-.74*wet)*ao*(1.-.65*shadeFraction)*(1.-.65*normal.y);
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
 vec2 q=pos.xz;
 vec2 corner=max(abs(q)-vec2(.65,1.81),vec2(0.));
 float occlusion=1.-smoothstep(.07,.61,length(corner));
 // VAZ-2107 hubs, in metres relative to the parked shell.
 vec2 tyre=abs(vec2(abs(pos.x)-(pos.z<0.?.6825:.6605),pos.z-(pos.z<0.?-1.46:.964)));
 tyre=max(tyre-vec2(.079,.038),vec2(0.));
 float contact=1.-smoothstep(.045,.29,length(tyre));
 vec2 projected=q-carShadow.xy;
 float castDistance=length(max(abs(projected)-vec2(.78,2.),vec2(0.)));
 float shade=max(contact*.98,occlusion*.68);
 shade=max(shade,carShadow.z*.68*(1.-smoothstep(.12,.72,castDistance)));
 col*=1.-carShadow.w*shade;
}
// Mesh rows advance in 3 m increments. Fade relative to the moving eye,
// ending before the final row even just before the next rebuild.
float remaining=ahead-windowOffset;
float horizon=max(smoothstep(190.,240.,length(pos.xz)),max(smoothstep(66.,89.,-remaining),smoothstep(202.,242.,remaining)));
horizon=max(horizon,smoothstep(42.,78.,abs(lat)));
if(horizon>=1.)discard;
col=mix(col,nightFog,.22*smoothstep(44.,175.,length(pos)));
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
  vec3 col=finish(albedo,groove,vec3(0.));
  vec3 lit=albedo*albedo*energy;
  if(abs(pos.z)<15.&&abs(pos.x)<13.)lit+=signals(pos,n,v,0.,.6,albedo*albedo);
  col=sqrt(col*col+lit);
  col=forecourt(col,pos,n,v,vec3(0.),lat,.5,.5,.5,mark.y);
  gl_FragColor=vec4(col,1.-smoothstep(66.,89.,-ahead));
 }`}):null,coarseMesh=mesh(ground,groundMat),dummy=new T.Object3D,batches=[];function batch(e,t,o=128){const r=new T.InstancedBufferAttribute(new Float32Array(o),1);e.setAttribute("visibility",r.setUsage(T.DynamicDrawUsage));let a=new T.InstancedMesh(e,t,o);return a.frustumCulled=!1,scene.add(a),batches.push(a),a.renderOrder=1,(i,n,c,b,v,s,u=1,f=0,l=0)=>{r.setX(a.count,i),dummy.position.set(n,c,b),dummy.scale.set(v,s,u),dummy.rotation.set(0,l,f,"YXZ"),dummy.updateMatrix(),a.setMatrixAt(a.count++,dummy.matrix)}}const roadsideVert=`attribute float visibility;varying float power;varying vec2 v;
void main(){
 power=visibility;v=uv-.5;
 gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
}`;function solid(e,t=new T.BoxGeometry){return batch(t,new T.ShaderMaterial({...horizonBlend,uniforms:{tint:{value:new T.Color(e).convertLinearToSRGB()}},vertexShader:roadsideVert,fragmentShader:`uniform vec3 tint;varying float power;
  void main(){gl_FragColor=vec4(tint,power);}`}))}const pole=solid(1119783,new T.CylinderGeometry(.65,1,1,12)),metal=solid(2238522),bulb=batch(new T.BoxGeometry,new T.ShaderMaterial({...horizonBlend,vertexShader:`attribute float visibility;varying float power,underside;varying vec2 v;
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
   }`,fragmentShader:"varying vec4 lit;void main(){gl_FragColor=lit;}"}))}const reflect=markerMaterial(16738350,5.6),postWhite=markerMaterial(9936814,1.2),postCap=markerMaterial(2238522,1),wand=markerMaterial(14371109,1.6),tape=markerMaterial(16772548,6),glowMaterial={transparent:!0,depthWrite:!1,blending:T.AdditiveBlending,vertexShader:roadsideVert},aura=batch(new T.PlaneGeometry,new T.ShaderMaterial({...glowMaterial,fragmentShader:`
varying float power;varying vec2 v;
void main(){
 float r=length(v);
 float a=pow(max(0.,1.-2.*r),4.)*.52+exp(-r*22.)*.88+exp(-length(v*vec2(10.,220.)))*.38;
 gl_FragColor=vec4(1.24,.816,.397,a*.86*power);
}`}));function freshSnow(e,t){const o=winterAt(e),r=driftDepth(e,t,o),a=abs(t)-bankStart-bankSetback(o,t);if(a<-.16)return r;let i=Math.sign(t),n=smoothSnow((a+.1*sin(e*1.6)+.06*sin(e*3.4+i))/1.85);t-=i*vergeShift;let c=.045*sin(3*e+t*2)+.052*sin(e*2.7-t*4)+.036*sin(t*9+e*5)+.1*sin(e*.7+t*3),b=.82+.17*sin(e*.51+i+phase)+.12*sin(e*.92+t)+.085*sin(e*1.58+i*2),v=min(1,max(0,(a-1.78)*.22));const s=max(0,i*o.aspect)*smoothSnow((a-2.95)/2.8),u=b+c+v*(.96+.64*sin(e*.13+t*.43)+.58*sin(e*.23+t*.22)),f=o.channel?1-.99*o.channel:t>0?1-.97*(o.porch||0):1;return max(r,f*n*u*(1-.88*s)*(1-smoothSnow((a-29)/32)))}const roadsideRows=new Array(128);function objects(e,t){const o=e/3&127;let r=roadsideRows[o];if(!r||r.s!==e||r.seed!==seed||r.phase!==phase){const a=[];generateRoadside(e,(i,n,c,b,v)=>a.push({type:i,x:n,z:c,h:b,j:v})),r=roadsideRows[o]={s:e,seed,phase,items:a}}for(const a of r.items)t(a.type,a.x,a.z,a.h,a.j,a)}function generateRoadside(e,t){const o=rng(seed+Math.imul(e,789221)),r=winterAt(e),{woods:a,meadow:i,white:n}=r,c=signPlan(winterBlock(e)),b=c.boards.get(e),v=c.clear.get(e);if(r.channel)return;b&&t("sign",b.x,b.s,2.7,b.kind);function s(g,S,F,k,m){if(!(v&&S*v>=0)){if(g==="pine"&&abs(S)>14){const d=roadPoint(F,S),p=landAt(d.x,d.z),h=featureGap(p,d.x,d.z);if(h<9||forestCover(d.x,d.z,p,h)+.26*r.woods<landRandom(Math.floor(d.x),Math.floor(d.z),46)*smoothSnow((abs(S)-14)/23))return}t(g,S,F,k,m)}}const u=Math.round((e-firstLamp)/lampSpacing),f=e-firstLamp-u*lampSpacing,l=hasStreetLight(r),x=a>=.65&&e%12===0,y=x?heading(e+9)-heading(e-9):0;for(let g of[-1,1]){if(g>0&&(r.bay||r.porch))continue;l&&f===0&&g===(u%2===0?1:-1)&&t("lamp",g*lampX,e),e%24===0&&a<.65&&!n&&s("marker",g*markerX,e),x&&(e%36===0||g*y<-.078)&&s("marker",g*markerX,e,1.42);const S=.5+.3*sin(e*.029+g*2+phase)+.2*sin(e*.071+g),F=g>0?r.right:r.left,k=max(i,r.field,r.aspect*g,r.clearing*(1-.64*a),smoothSnow(-F/12),min(1,max(0,r.openness+.48*(S-.5)))),m=r.height*(1.09-.22*S),d=g*(treeLine+5*o()+k*8),p=(7+13*o())*m;o()>.33+.3*sin(e*.035+phase)+k&&(!l||abs(f)>3)&&s("pine",d,e,p,Math.floor(o()*8)),a>.01&&o()<a*.89*(1-k)&&s("pine",g*(treeLine+1.35*o()+2*(1-a)),e,(18+o()*10)*m,Math.floor(o()*8));for(let h=0;h<4;h++){const w=9+6*sin(phase+e*.028)**2+o()*22,M=vergeShift+w*(1-a*.68)+a*(3+h)+k*30;h>0&&k>.28*h||s("pine",g*M,e+o()*3,(10+18*o())*m,Math.floor(o()*8))}}}const roadsideWindow={items:[],start:1/0};function collectRoadside(e,t,o,r,a,i){roadsideWindow.items.push(i||{type:e,x:t,z:o,h:r,j:a})}function visibleRoadside(e){const t=roadsideWindow;if(t.start!==e||t.seed!==seed||t.phase!==phase||t.source!==objects){t.items.length=0;for(let o=e-96;o<e+261;o+=3)objects(o,collectRoadside);t.start=e,t.seed=seed,t.phase=phase,t.source=objects}return t.items}function smallFir(e,t,o,r,a,i){return{variant:t,q:o,ds:r,h:a,angle:i,point:roadPoint(e+r,o),bed:roadHeight(e+r),base:freshSnow(e+r,o),slope:hillside(e+r,o)}}const bodyRotation=new T.Quaternion,bodyAngles=new T.Euler;function renderRoad(e=1/60,t){t||beginFilm(),bodyRotation.setFromEuler(bodyAngles.set(chassisPitch,0,chassisRoll)),aimHeadlights(),aimSignals(),uniforms.forestShade.value=winterAt(distance).woods;const o=Math.floor(distance/3)*3,r=vehicleOrigin(),a=cos(yaw),i=sin(yaw),n=uniforms.driftLip.value;n.set(0,0,0,0);for(const s of winterBlock(distance).drifts){const u=s.at-distance;if(u<1||u>66||!s.full||s.height<.16)continue;const f=roadHeight(s.at)+terrain(s.at,0)+powderDepth(s.at,0)-chassisHeave,l=roadPoint(s.at),x=l.x-r.x,y=l.z-r.z;n.set(x*a-y*i,f,y*a+x*i,clamp((u-2)/4,0,1)*clamp((66-u)/12,0,1));break}const c=snowStart!==o;c&&scrollRoad(o),positionSnow(o,r,a,i),uniforms.travel.value=o,uniforms.driver.value=yaw,uniforms.windowOffset.value=distance-o,beginForest(a,i);for(const s of batches)s.count=0;const b=lunarAzimuth-yaw;uniforms.moonDirection.value.set(sin(b)*cos(lunarAltitude),sin(lunarAltitude),-cos(b)*cos(lunarAltitude)),landscapeView(r,a,i),passView(r,a,i);for(const s of lamps)s.set(999,0,999);lampPower.fill(0);for(const s of streetAxes)s.set(0,0,0);let v=serviceArea.place(r,a,i);v=wayside.place(r,a,i,v),snowFences(o,r,a,i);for(const s of visibleRoadside(o)){const{type:u,x:f,z:l,h:x,j:y}=s,g=s.point??=roadPoint(l,f),S=g.x-r.x,F=g.z-r.z,k=l-distance,m=S*a-F*i,d=-F*a-S*i,p=Math.sign(f),h=(s.bed??=roadHeight(l))-chassisHeave;if(u==="pine"){if(k<240&&k>-87){if(s.width===void 0){const z=x>=18?1.55*winterAt(l).woods:0;s.width=min(x*(.35+.04*y),max(2.2,(abs(f)-laneWidth+z)*1.7)),s.base=freshSnow(l,f),s.slope=hillside(l,f),s.angle=abs(l*.73+y*1.91+f*.37)%tau}const D=s.width,A=h+s.base+s.slope;if(signalBlocker(m,d,.1+.006*x,A+x),placeTree(y,m,A-.2,d,D*.5,x,s.angle+yaw,k<0?smoothSnow((-k-66)/21):smoothSnow((k-180)/60)),c&&abs(f)<18&&shadeBank((l-o+90)*2,f,min(3.4,1+D*.29)),abs(k)<70&&abs(f)<24){s.firs||(s.firs=[],y%3!==0&&abs(f)>treeLine+1&&s.firs.push(smallFir(l,y+3+Math.floor(l)&7,f-p*(.8+.45*abs(l*.23%1)),-.19-.1*sin(l),1.05+1.5*abs((y*.37+l*.11)%1),l*.41+y)),(y===1||y===5)&&abs(f)>6.8&&l%2===0&&s.firs.push(smallFir(l,y+5&7,f+p*1.15,.42,.9+1.35*abs((l*.17+y*.29)%1),l*.57)));for(const z of s.firs){const{variant:C,q:_,ds:W,h:G,angle:X}=z,V=z.point.x-r.x,U=z.point.z-r.z,q=smoothSnow((abs(k)-48)/22);c&&shadeBank((l+W-o+90)*2,_,.52+G*.26,1-q),placeTree(C,V*a-U*i,z.bed-chassisHeave+z.base+z.slope-.14,-U*a-V*i,G*.37,G,X+yaw,q)}}}continue}const w=lampVisibility(k);if(!w)continue;if(u==="sign"){roadSigns.place(y,w,m,h,d,l,p),signalBlocker(m,d,.044,h+2.42),c&&shadeBank(Math.round((l-o+90)*2),f,.38,.55);continue}if(u==="marker"){const D=h+terrain(l,f),A=yaw-g.a,z=knockedMarkers.has(s.markerKey??=l+","+p);z||signalBlocker(m,d,x?.035:.055,D+(x||.82)),c&&shadeBank((l-o+90)*2,f,.34,.56),z?x?wand(w,m+p*x*.47,D+.05,d,.064,x,.064,-p*1.5):postWhite(w,m+p*.38,D+.05,d,.102,.82,.1,-p*1.5):x?(wand(w,m,h+x*.5,d,.067,x,.067),tape(w,m,h+.63,d,.075,.16,.075),tape(w,m,h+1.23,d,.075,.12,.075)):(postWhite(w,m,h+.41,d,.12,.88,.12,0,A),postCap(w,m,h+.69,d,.125,.225,.125,0,A),reflect(w,m+.06*sin(A),h+.71,d+.06*cos(A),.095,.145,.014,0,A));continue}c&&shadeBank((l-o+90)*2,f,.84,.9),pole(w,m,h+3.48,d,.148,6.96,.148),postCap(w,m,h+.49,d,.219,.98,.219),reflect(w,m,h+.91,d,.23,.14,.23),signalBlocker(m,d,.075,h+6.96);const M=yaw-g.a,L=cos(M),P=-sin(M),O=m-p*2.39*L,B=d-p*2.39*P,j=.5+.46*sin(l*12.177+p*4.5),R=1+.184*sin(l*1.57+p*7.82);metal(w,m-p*1.06*L,h+7.23,d-p*1.06*P,2.32,.095,.105,-p*.31,M),metal(w,m-p*.48*L,h+6.86,d-p*.48*P,1.38,.06,.06,-p*.78,M),metal(w,O,h+7.56,B,1.1,.19,.42,0,M),bulb(w,O,h+7.44,B,.97,.105,.38,0,M),aura(w*R*(.23+.62*snowAir.rate),O,h+7.39,B+.12,14,14),!(v>=lamps.length)&&(lampPower[v]=w*R,streetAxes[v].set(-p*L,-p*P,j),lamps[v++].set(O,h+7.3875,B))}c&&(canopyShade.needsUpdate=!0),updateSnowGrid(o,c);for(const s of batches){if(!s.count)continue;const u=s.geometry.attributes.visibility;u.clearUpdateRanges(),u.addUpdateRange(0,s.count),u.needsUpdate=!0,s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,s.count*16),s.instanceMatrix.needsUpdate=!0}if(beamShadows.draw(),t)return snowfall(e),sprayStep(),skyDome.rotation.y=yaw,t(e);camera.fov=T.MathUtils.lerp(cfg.fov+min(8,speed*.2),introFov,windshield),camera.updateProjectionMatrix(),offsetProjection(camera),camera.position.copy(head).addScaledVector(introOffset,windshield).multiplyScalar(.001),camera.position.y+=1.39,camera.rotation.set(tilt-.18+.114*windshield,look,roll,"YXZ"),camera.quaternion.premultiply(bodyRotation),snowfall(e),sprayStep(),skyDome.rotation.y=yaw,uniforms.iceView.value.multiplyMatrices(lastIceView,iceTurn.makeRotationY(iceYaw-yaw)),uniforms.iceStrength.value=historyValid?[.33,.58,.72][cfg.preset]:0,renderer.setRenderTarget(outside),renderer.render(scene,camera),uniforms.iceStrength.value=0,lastIceView.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),iceYaw=yaw,inside(),finishFilm(e)}
