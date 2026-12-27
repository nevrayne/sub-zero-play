const winterAir=(()=>{const a=filmBuffer();lens.uniforms.airMap={value:a.texture};const r=pass(headlightsGLSL+`
 uniform sampler2D roadZ,windMap;
 uniform mat3 viewAxes;
 uniform vec2 tangent,worldOrigin,headingXZ;
 uniform vec3 gusts;
 uniform vec4 poleLight;
 uniform vec3 fixtureAxis;
 uniform float steps;
 float field(vec2 p){return textureLod(windMap,p/512.,0.).r;}
 void main(){
  float endZ=min(52.,42./(420.-419.9*texture2D(roadZ,v).r));
  vec3 ray=viewAxes*vec3((2.*v-1.)*tangent,-1.);
  if(endZ<1.6||ray.y>.53){gl_FragColor=vec4(0.);return;}
  vec3 sum=vec3(0.);
  float transmission=1.;
  float segment=(endZ-1.6)/steps;
  // Tangent ground plane in vehicle coordinates. For a visible road surface
  // follow the endpoint too, so streams hug the road on changes of grade.
  float fall=ray.y+ray.z*beamTilt.x-ray.x*beamTilt.y;
  float floorY=1.39+fall*endZ;
  float terrain=clamp(floorY,-.45,.45)*(1.-smoothstep(.48,1.3,abs(floorY)));
  mat2 world=mat2(headingXZ.x,-headingXZ.y,-headingXZ.y,-headingXZ.x);
  for(int i=0;i<9;i++){
   if(float(i)>=steps)break;
   float z=1.6+(float(i)+.5)*segment;
   vec3 p=vec3(0.,1.39,0.)+ray*z;
   float h=max(0.,1.39+fall*z-terrain*z/endZ);
   vec2 xz=world*p.xz+worldOrigin;
   float cloud=field(xz*.15+vec2(.13*gusts.x+h*.36,h*.22));
   float density=(.00046+.0038*snowDensity)*(.36+1.4*cloud);
   float lift=0.;
   if(h<.98){
    // Wind transports ribbons across the road. Opposite curls at the two
    // shoulders of the car accelerate with speed and shed down its sides.
    vec2 eddy=vec2(abs(p.x)-1.56,p.z+2.25);
    float swirl=gusts.z*exp(-.56*dot(eddy,eddy))*(1.+.5*sin(5.*gusts.y+2.*p.z));
    vec2 drift=xz+vec2(gusts.x,.23*gusts.y)+vec2(sign(p.x)*eddy.y,-eddy.x)*swirl;
    float fold=field(drift*vec2(.72,1.7)+h*1.3);
    float streak=field(drift*vec2(1.05,5.3)+vec2(fold,h*3.1+fold*1.65));
    float layer=.07+.39*fold*fold+.36*swirl;
    lift=(1.-smoothstep(.02,layer,h))*smoothstep(.28,.86,streak+.17*fold);
    density+=lift*(.012+.097*snowDensity+.09*swirl);
   }
   vec3 beam=h<3.4?headlampLight(p)*crestShadow(p):vec3(0.);
   vec3 dl=p-poleLight.xyz;
   float shaft=max(.0,-dl.y);
   float cone=shaft*shaft/(1.+shaft*shaft+1.6*dot(dl.xz,dl.xz));
   vec3 lamp=streetTint(fixtureAxis)*poleLight.w*(16.+54.*cone)/(8.+dot(dl,dl));
   float ribbon=smoothstep(.32,.85,cloud)*(.22+.78*snowDensity);
   density+=ribbon*(.0042*cone*poleLight.w+.0025*beam.g);
   float scatter=clamp(segment*density,0.,.42);
   vec3 sky=nightFog*(.84+.32*cloud);
   sum+=transmission*scatter*(sky+beam*(.85+.36*lift)+lamp);
   transmission*=1.-scatter;
  }
  gl_FragColor=vec4(sum,1.-transmission);
 }`,{roadZ:outside.depthTexture,windMap:noise,viewAxes:new T.Matrix3,tangent:new T.Vector2,worldOrigin:new T.Vector2,headingXZ:new T.Vector2,gusts:new T.Vector3,poleLight:new T.Vector4,fixtureAxis:new T.Vector3,steps:5}),e=r.u;Object.assign(e,beamUniforms);function m(){const s=cfg.preset,n=Math.max(1,Math.min([224,416,640][s],Math.ceil(outside.width/[5,3,2][s]),Math.ceil(camera.aspect*[144,256,384][s])));a.setSize(n,Math.max(1,Math.round(n/camera.aspect))),e.steps.value=[3,6,9][s],e.viewAxes.value.setFromMatrix4(camera.matrixWorld);const l=Math.tan(camera.fov*Math.PI/360)/camera.zoom;e.tangent.value.set(camera.aspect*l,l),e.headingXZ.value.set(cos(yaw),sin(yaw));const d=vehicleOrigin();e.worldOrigin.value.set(d.x,d.z),e.gusts.value.set(snowWind,weatherTime,Math.min(1,speed/19));const c=e.poleLight.value;c.set(0,0,0,0);let f=56;for(let t=0;t<lamps.length;t++){const o=lamps[t],i=abs(o.z+10);i<f&&lampPower[t]>0&&(e.fixtureAxis.value.copy(streetAxes[t]),f=i,c.set(o.x,o.y,o.z,lampPower[t]*(1-smoothSnow((i-34)/22))))}r.draw(a)}return{draw:m,buffer:a}})();
