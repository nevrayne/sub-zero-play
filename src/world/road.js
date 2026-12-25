const winterSkyGLSL=`
 vec3 nightSky(vec3 panorama,float storm){
  return mix(panorama*vec3(.53,.386,.30),vec3(.084,.092,.11),.84*storm);
 }`;function winterSky(){const t=surface(4096,1024),o=rng(287674);t.fillStyle=gradient(t,0,520,"#060a12","#0e1726","#1b2b40","#405368"),t.fillRect(0,0,4096,1024);for(let c=0;c<2400;c++){const m=20+o()*410;disk(t,o()*4096,m,.2+o()**4*.85,"rgba(225,235,245,"+(.1+.35*o())*(1-m/520)+")")}t.globalCompositeOperation="lighter",glow(t,2940,365,156,"#97acc33b"),glow(t,2940,365,34,"#d7e3ed75"),disk(t,2940,365,4,"#f5f7fb"),t.globalCompositeOperation="source-over";for(let c=0;c<3;c++){t.fillStyle=["#243956","#172941","#0e1c31"][c];for(let m=0;m<4096;m++){const d=tau*m/4096,w=430+30*c+23*sin(7*d+c)+9*sin(22*d)+4*sin(65*d+c);t.fillRect(m,w-o()*(c===2?13:3),1,610)}}t.fillStyle=gradient(t,458,90,"#1b2b4200","#142238","#0a1120"),t.fillRect(0,458,4096,566);const i=tex(t);i.wrapS=T.RepeatWrapping;const a=new T.Mesh(new T.SphereGeometry(1,64,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:!1,depthTest:!1,uniforms:{map:{value:i},snowDensity:beamUniforms.snowDensity},vertexShader:`varying vec2 v;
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
return mix(color,nightFog,smoothstep(0.,88.-24.*snowDensity,d)*.98)+direct*incident;}`,snowX=20,flank=[...Array.from({length:30},(e,t)=>(t+1)*.18),5.55,5.75,5.95,6.15,6.35,6.6,6.85,7.1,7.4,7.7,8,8.5,10,12,16,24,29,33,44,180].map(e=>Math.round(e*snowX)/snowX),rows=674,profile=[...flank.map(e=>-e).reverse(),0,...flank],N=profile.length;let ground=new T.PlaneGeometry(1,1,N-1,rows-1),attr=ground.attributes.position;ground.setAttribute("lateral",new T.Float32BufferAttribute(Array.from({length:N*rows},(e,t)=>profile[t%N]),1));const canopyShade=new T.BufferAttribute(new Float32Array(N*rows),1);ground.setAttribute("canopyShade",canopyShade);const snowCover=new T.BufferAttribute(new Float32Array(N*rows),1);ground.setAttribute("cover",snowCover);function shadeBank(e,t,o,i=1){const a=2*o,c=1/(o*o);for(let m=0;m<N;m++){const d=profile[m]-t;if(abs(d)>=o)continue;const w=min(rows-1,Math.floor(e+a));for(let n=max(0,Math.ceil(e-a));n<=w;n++){const h=(n-e)*.5,s=max(0,1-(d*d+h*h)*c),r=n*N+m;canopyShade.array[r]=max(canopyShade.array[r],i*s*s)}}}function mesh(e,t){let o=new T.Mesh(e,t);return scene.add(o),o.frustumCulled=!1,o}const horizonBlend={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor},forecourtGLSL=`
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
float packGrain=n(p*vec2(14.,1.7)+vec2(a,b)*.24);
float snowpack=.46+.082*a+.07*b+.074*c+.12*f+.09*scud+.075*packGrain;
snowpack+=.105*powder-.042*groove-.105*cut-.115*ice;
vec3 base=mix(vec3(.85,.91,.98),vec3(.94,.97,1.),powder)*snowpack;
vec3 normal=normalize(snowGradient);
vec2 bankUV=p*.293+vec2(f,a)*.018,trackUV=p*vec2(.31,.21);
vec2 emboss=mix(texture2D(trackNormal,trackUV).xy,texture2D(bankNormal,bankUV).xy,max(edge,powder*.76))*2.-1.;
float nearField=1.-smoothstep(6.,22.,length(pos));
float grains=.5;
if(nearField>0.){
 vec2 small=p*mat2(1.11,.63,-.63,1.11)+emboss*.012;
 vec3 fine=texture2D(bankNormal,small).xyz;
 emboss+=(fine.xy-.5)*nearField*(.96-.61*cut);
 grains=mix(.5,n(p*284.),nearField);
}
float ao=mix(texture2D(trackAO,trackUV).r,texture2D(bankAO,bankUV).r,max(edge,powder*.76));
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
float ripples=n(vec2(lat*1.6,s*12.+a*1.7));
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
if(wet>.01){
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
gl_FragColor=vec4(col,1.-horizon);}`}),coarseMesh=mesh(ground,groundMat),dummy=new T.Object3D,batches=[];function batch(e,t,o=128){const i=new T.InstancedBufferAttribute(new Float32Array(o),1);e.setAttribute("visibility",i.setUsage(T.DynamicDrawUsage));let a=new T.InstancedMesh(e,t,o);return a.frustumCulled=!1,scene.add(a),batches.push(a),a.renderOrder=1,(c,m,d,w,n,h,s=1,r=0,b=0)=>{i.setX(a.count,c),dummy.position.set(m,d,w),dummy.scale.set(n,h,s),dummy.rotation.set(0,b,r,"YXZ"),dummy.updateMatrix(),a.setMatrixAt(a.count++,dummy.matrix)}}const roadsideVert=`attribute float visibility;varying float power;varying vec2 v;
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
}`}));function freshSnow(e,t){const o=winterAt(e),i=driftDepth(e,t,o),a=abs(t)-bankStart-bankSetback(o,t);if(a<-.16)return i;let c=Math.sign(t),m=smoothSnow((a+.1*sin(e*1.6)+.06*sin(e*3.4+c))/1.85);t-=c*vergeShift;let d=.045*sin(3*e+t*2)+.052*sin(e*2.7-t*4)+.036*sin(t*9+e*5)+.1*sin(e*.7+t*3),w=.82+.17*sin(e*.51+c+phase)+.12*sin(e*.92+t)+.085*sin(e*1.58+c*2),n=min(1,max(0,(a-1.78)*.22));return max(i,m*(w+d+n*(.96+.64*sin(e*.13+t*.43)+.58*sin(e*.23+t*.22))))}const roadsideRows=new Array(128);function objects(e,t){const o=e/3&127;let i=roadsideRows[o];if(!i||i.s!==e||i.seed!==seed||i.phase!==phase){const a=[];generateRoadside(e,(c,m,d,w,n)=>a.push({type:c,x:m,z:d,h:w,j:n})),i=roadsideRows[o]={s:e,seed,phase,items:a}}for(const a of i.items)t(a.type,a.x,a.z,a.h,a.j,a)}function generateRoadside(e,t){const o=rng(seed+Math.imul(e,789221)),i=winterAt(e),{woods:a,meadow:c,white:m}=i,d=signPlan(winterBlock(e)),w=d.boards.get(e),n=d.clear.get(e);w&&t("sign",w.x,w.s,2.7,w.kind);const h=n?(l,S,...v)=>{S*n<0&&t(l,S,...v)}:t,s=Math.round((e-firstLamp)/lampSpacing),r=e-firstLamp-s*lampSpacing,b=hasStreetLight(i),y=a>=.65&&e%12===0,x=y?heading(e+9)-heading(e-9):0;for(let l of[-1,1]){if(l>0&&i.bay)continue;b&&r===0&&l===(s%2===0?1:-1)&&t("lamp",l*lampX,e),e%24===0&&a<.65&&!m&&h("marker",l*markerX,e),y&&(e%36===0||l*x<-.078)&&h("marker",l*markerX,e,1.42);const S=.5+.3*sin(e*.029+l*2+phase)+.2*sin(e*.071+l),v=l>0?i.right:i.left,f=max(c,i.field,smoothSnow(-v/12),min(1,max(0,i.openness+.48*(S-.5)))),p=i.height*(1.09-.22*S),u=l*(treeLine+5*o()+f*8),g=(7+13*o())*p;o()>.33+.3*sin(e*.035+phase)+f&&(!b||abs(r)>3)&&h("pine",u,e,g,Math.floor(o()*8)),a>.01&&o()<a*.89*(1-f)&&h("pine",l*(treeLine+1.35*o()+2*(1-a)),e,(18+o()*10)*p,Math.floor(o()*8));for(let k=0;k<4;k++){const z=9+6*sin(phase+e*.028)**2+o()*22,A=vergeShift+z*(1-a*.68)+a*(3+k)+f*30;k>0&&f>.28*k||h("pine",l*A,e+o()*3,(10+18*o())*p,Math.floor(o()*8))}}}const bodyRotation=new T.Quaternion,bodyAngles=new T.Euler;function renderRoad(e=1/60){beginFilm(),bodyRotation.setFromEuler(bodyAngles.set(chassisPitch,0,chassisRoll)),aimHeadlights(),aimSignals(),uniforms.forestShade.value=winterAt(distance).woods;let t=Math.floor(distance/3)*3,o=route(distance),i=cos(yaw),a=sin(yaw);const c=n=>route(distance+n)-o-offset,m=uniforms.driftLip.value;m.set(0,0,0,0);for(const n of winterBlock(distance).drifts){const h=n.at-distance;if(h<1||h>66||!n.full||n.height<.16)continue;const s=roadHeight(n.at)+terrain(n.at,0)+powderDepth(n.at,0)-chassisHeave;m.set(c(h)*i-h*a,s,h*i+c(h)*a,clamp((h-2)/4,0,1)*clamp((66-h)/12,0,1));break}const d=snowStart!==t;d&&scrollRoad(t),positionSnow(t,o,i,a),uniforms.travel.value=distance,uniforms.driver.value=yaw,treeCount=0,batches.forEach(n=>n.count=0),lamps.forEach(n=>n.set(999,0,999)),lampPower.fill(0),streetAxes.forEach(n=>n.set(0,0));let w=serviceArea.place(o,i,a);for(let n=t-96;n<t+261;n+=3)objects(n,(h,s,r,b,y,x={})=>{let l=r-distance,S=(x.centre??=route(r))-o-offset+s,v=S*i-l*a,f=-l*i-S*a,p=Math.sign(s);const u=(x.bed??=roadHeight(r))-chassisHeave;if(h==="pine"){if(l<240&&l>-87){if(x.width===void 0){const L=b>=18?1.55*winterAt(r).woods:0;x.width=min(b*(.35+.04*y),max(2.2,(abs(s)-laneWidth+L)*1.7)),x.base=freshSnow(r,s),x.slope=hillside(r,s)}const D=x.width,B=u+x.base+x.slope;signalBlocker(v,f,.1+.006*b,B+b);let R=Math.abs(r*.73+y*1.91+s*.37)%tau+yaw;if(placeTree(y,v,B-.2,f,D*.5,b,R,l<0?smoothSnow((-l-66)/21):smoothSnow((l-180)/60)),d&&abs(s)<18&&shadeBank((r-t+90)*2,s,min(3.4,1+D*.29)),abs(l)<70&&abs(s)<24){let L=function(X,P,M,q,U){const V=M<0?"lower":"upper",O=x[V]??={centre:route(r+M),bed:roadHeight(r+M),base:freshSnow(r+M,P),slope:hillside(r+M,P)},C=O.centre-o-offset+P;d&&shadeBank((r+M-t+90)*2,P,.52+q*.26),placeTree(X,C*i-(l+M)*a,O.bed-chassisHeave+O.base+O.slope-.14,-(l+M)*i-C*a,q*.37,q,U+yaw,smoothSnow((abs(l)-48)/22))};var _=L;y%3!==0&&abs(s)>treeLine+1&&L(y+3+Math.floor(r)&7,s-p*(.8+.45*abs(r*.23%1)),-.19-.1*sin(r),1.05+1.5*abs((y*.37+r*.11)%1),r*.41+y),(y===1||y===5)&&abs(s)>6.8&&r%2===0&&L(y+5&7,s+p*1.15,.42,.9+1.35*abs((r*.17+y*.29)%1),r*.57)}}return}const g=lampVisibility(l);if(!g)return;if(h==="sign"){roadSigns.place(y,g,v,u,f,r,p),signalBlocker(v,f,.044,u+2.42),d&&shadeBank(Math.round((r-t+90)*2),s,.38,.55);return}if(h==="marker"){const D=u+terrain(r,s);knockedMarkers.has(r+","+p)||signalBlocker(v,f,b?.035:.055,D+(b||.82)),d&&shadeBank((r-t+90)*2,s,.34,.56),knockedMarkers.has(r+","+p)?b?wand(g,v+p*b*.47,D+.05,f,.064,b,.064,-p*1.5):postWhite(g,v+p*.38,D+.05,f,.102,.82,.1,-p*1.5):b?(wand(g,v,u+b*.5,f,.067,b,.067),tape(g,v,u+.63,f,.075,.16,.075),tape(g,v,u+1.23,f,.075,.12,.075)):(postWhite(g,v,u+.41,f,.102,.82,.1),postCap(g,v,u+.69,f,.11,.21,.11),reflect(g,v,u+.71,f+.06,.078,.115,.01));return}d&&shadeBank((r-t+90)*2,s,.58,.75),pole(g,v,u+3.48,f,.135,6.96,.135),signalBlocker(v,f,.075,u+6.96);const k=yaw-heading(r),z=cos(k),A=-sin(k),F=v-p*2.39*z,G=f-p*2.39*A;metal(g,v-p*1.06*z,u+7.23,f-p*1.06*A,2.32,.095,.105,-p*.31,k),metal(g,v-p*.48*z,u+6.86,f-p*.48*A,1.38,.06,.06,-p*.78,k),metal(g,F,u+7.56,G,1.1,.19,.42,0,k),bulb(g,F,u+7.44,G,.97,.105,.38,0,k),aura(g*(.22+.56*snowAir.rate),F,u+7.39,G+.12,14,14),lampPower[w]=g,streetAxes[w].set(-p*z,-p*A),lamps[w++].set(F,u+7.3875,G)});d&&(canopyShade.needsUpdate=!0),updateSnowGrid(t,d);for(const n of batches)n.instanceMatrix.needsUpdate=!0,n.geometry.attributes.visibility.needsUpdate=!0;beamShadows.draw(),camera.fov=T.MathUtils.lerp(cfg.fov+min(8,speed*.2),introFov,windshield),camera.updateProjectionMatrix(),offsetProjection(camera),camera.position.copy(head).addScaledVector(introOffset,windshield).multiplyScalar(.001),camera.position.y+=1.39,camera.rotation.set(tilt-.066+.045*windshield,look+.106*windshield,roll,"YXZ"),camera.quaternion.premultiply(bodyRotation),snowfall(e),sprayStep(),skyDome.rotation.y=yaw,renderer.setRenderTarget(outside),renderer.render(scene,camera),inside(),finishFilm(e)}
