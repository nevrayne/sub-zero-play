const personalBodyColor=1064502,bodyPaint=(()=>{const e=new T.Color(1064502),t=e.clone().convertLinearToSRGB();function a(o){e.setHex(o?1064502:14293798),t.copy(e).convertLinearToSRGB()}return{linear:e,reflected:t,select:a}})(),bodyPaintGLSL=`
 const float coatIOR=1.51;
 const float alloyRough=.365;
 const float flakeFraction=.56;
 // A broad metallic lobe in the colour layer sits below the smooth clear
 // film. Grain belongs to the panel, so neither the camera nor world motion
 // moves it. The mip chain averages flakes smaller than a screen pixel.
 struct SilverPaint{
  vec3 colour;
  vec3 clearN;
  float roughness;
  float flake;
 };
 SilverPaint coolSilver(sampler2D noiseMap,vec3 body,mat3 toWorld,vec3 normal,vec3 tint){
  vec2 uv=body.xz+body.y*vec2(.79,-.67);
  float fleck=texture2D(noiseMap,uv*2.7).r-.5;
  float ripple=texture2D(noiseMap,uv*.29).r-.5;
  vec3 micro=vec3(ripple,texture2D(noiseMap,uv*.29+.32).r-.5,
                           texture2D(noiseMap,uv*.29-.23).r-.5);
  // Very slight orange peel. Broaden the specular peak at silhouettes
  // and tight radii instead of letting subpixel glints pop in motion.
  vec3 cn=normalize(normal+toWorld*micro*.012);
  vec3 dx=dFdx(normal),dy=dFdy(normal);
  float variance=min(.016,.09*(dot(dx,dx)+dot(dy,dy)));
  float finish=pow(pow(.139+.022*ripple,4.)+variance,.25);
  return SilverPaint(tint,cn,finish,clamp(flakeFraction+.26*fleck,0.,1.));
 }
 // GGX and height-correlated Smith visibility including cos(theta_i).
 // Shared by aluminium flakes, brightwork and rubber with distinct F0.
 float microfacetLobe(float nv,float nl,float nh,float d2,float roughness){
  float a2=pow(roughness,4.)+.03/max(1.,d2);
  float den=1.-nh*nh*(1.-a2);
  float gv=nl*sqrt(nv*nv*(1.-a2)+a2);
  float gl=nv*sqrt(nl*nl*(1.-a2)+a2);
  return nl*a2/(6.2831853*den*den*max(gv+gl,1.e-5));
 }
 vec3 silverLamp(SilverPaint paint,vec3 n,vec3 v,vec3 l,float d2){
  float nl=dot(n,l),nv=dot(n,v);
  if(min(nl,nv)<=0.)return vec3(0.);
  vec3 h=normalize(v+l);
  float vh=clamp(dot(v,h),0.,1.);
  vec3 conductor=mix(paint.colour,vec3(1.),pow(1.-vh,5.));
  vec3 metallic=conductor*microfacetLobe(nv,nl,clamp(dot(n,h),0.,1.),d2,alloyRough);
  vec3 base=mix(paint.colour*(nl/3.14159265),metallic,paint.flake);
  // Transmit the incident and outgoing paths through the clear film.
  float trans=(1.-dielectricF(nl,coatIOR))*(1.-dielectricF(nv,coatIOR));
  float coatLight=fixtureSpecular(paint.clearN,v,l,paint.roughness,coatIOR,d2);
  return base*trans+vec3(coatLight);
 }
 vec3 silverEnvironment(SilverPaint paint,vec3 v,vec3 irradiance,vec3 broad,vec3 sharp){
  float nv=clamp(dot(paint.clearN,v),0.,1.);
  float f=dielectricF(nv,coatIOR);
  vec3 base=paint.colour*mix(irradiance,broad,paint.flake);
  // Approximate hemispherical entry loss, then the actual view Fresnel.
  return .91*(1.-f)*base+sharp*f;
 }
`;
