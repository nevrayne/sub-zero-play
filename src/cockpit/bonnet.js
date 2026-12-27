function buildBonnet(){const S=T.MathUtils.lerp,f=T.MathUtils.smoothstep,i=[],x=[],v=[];function g(t,o,e,n){const a=v.length;for(let s=0;s<=o;s++)for(let p=0;p<=t;p++){const[F,D,R]=n(p/t,s/o);if(i.push(338+F,D,-R),v.push(e),p&&s){const m=a+s*(t+1)+p,d=m-t-2,h=m-t-1,w=m-1;(i[3*h]-i[3*d])*(i[3*w+2]-i[3*d+2])>(i[3*w]-i[3*d])*(i[3*h+2]-i[3*d+2])?x.push(d,w,m,d,m,h):x.push(d,h,m,d,m,w)}}}const z=()=>1170,b=()=>2306,B=()=>748;function c(t,o){const e=abs(t),n=T.MathUtils.clamp((o-1379)/927,0,1),a=361-38*n,s=f(e,a,a+39);return-138+3*f(o,1379,1535)-72*n*n-65*n**12-5*(e/674)**2-(6+13*n)*s-(30-24*n)*f(e,a+39,674)-7*f(e,664,674)+5*f(e,676,709)-11*f(e,710,748)}g(96,48,0,(t,o)=>{const e=S(z(),b(),o),n=(2*t-1)*B(e);return[n,c(n,e),e]});for(const t of[-1,1]){g(2,20,1,(o,e)=>{const n=t*(674+o*4),a=S(1379,b(),e);return[n,c(n,a)+1,a]});for(let o=0;o<15;o++)g(1,3,1,(e,n)=>{const a=t*(46+o*22+e*8),s=1404+106*n;return[a,c(a,s)+2,s]})}const l=new T.BufferGeometry;l.setAttribute("position",new T.Float32BufferAttribute(i,3)),l.setAttribute("finish",new T.Float32BufferAttribute(v,1)),l.setIndex(x),l.computeVertexNormals();const q=l.attributes.normal;for(let t=0;t<v.length;t++)if(v[t]===0){const o=i[3*t]-338,e=-i[3*t+2];q.setXYZ(t,c(o-1,e)-c(o+1,e),2,c(o,e+1)-c(o,e-1))}l.normalizeNormals();const M=createBonnetSnow(l,338,c,b,z,B),L=new T.Matrix4,u=new T.Matrix4,y=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{bodyTint:{value:bodyPaint.linear},landscape:{value:null},roadToClip:{value:L},toBody:{value:new T.Matrix3},lights:{value:lamps},grainMap:{value:noise},snowMap:uniforms.bankNormal,skyMap:uniforms.skyMap,heading:uniforms.driver,storm:beamUniforms.snowDensity,lampPower:uniforms.lampPower,streetAxes:beamUniforms.streetAxes,heat:{value:0}},vertexShader:`
   attribute float finish,snowDepth;
   attribute vec2 snowSlope;
   centroid varying float kind,cover;
   centroid varying vec3 p,n;
   centroid varying vec2 slope;
   void main(){
    p=position;n=normal;kind=finish;cover=snowDepth;slope=snowSlope;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:exteriorOptics+bodyPaintGLSL+streetGLSL+`
   centroid varying float kind,cover;
   centroid varying vec3 p,n;
   centroid varying vec2 slope;
   uniform sampler2D landscape,grainMap,snowMap;
   uniform vec3 bodyTint;
   uniform mat4 roadToClip;
   uniform mat3 toBody;
   uniform vec3 lights[9];
   uniform float heading,storm,lampPower[9],heat;
   float lattice(vec2 xy){
    vec2 cell=vec2(xy.x/14.+xy.y/8.,xy.x/14.-xy.y/8.);
    vec2 width=max(fwidth(cell),vec2(.001));
    vec2 wire=1.-smoothstep(vec2(.05),.05+width,abs(fract(cell+.5)-.5));
    return mix(max(wire.x,wire.y),.24,smoothstep(.35,1.,max(width.x,width.y)));
   }
   void main(){
    vec3 facet=cross(dFdx(p),dFdy(p));
    vec3 normal=normalize(normalize(n)*(n.y<0.?-1.:1.)+.58*facet/max(length(facet),.00001));
    vec3 view=normalize(cameraPosition-p);
    SilverPaint paint=coolSilver(grainMap,p*.001,mat3(1.),normal,bodyTint);
    vec3 ray=reflect(-view,paint.clearN);
    float fleck=texture2D(grainMap,p.xz/1300.).r-.5;
    // Sample the environment before painting the metal. Fade off-camera
    // directions into skylight instead of stretching edge texels.
    vec4 clip=roadToClip*vec4(ray,0.);
    vec2 uv=clip.xy/max(.01,clip.w)*.5+.5;
    vec2 edge=min(uv,1.-uv);
    float valid=smoothstep(.0,.09,min(edge.x,edge.y))*step(.01,clip.w);
    vec3 skyEnergy=reflectedSky(ray*toBody,heading,storm,paint.roughness);
    float scale=.52*float(textureSize(landscape,0).y);
    float lod=log2(max(1.,scale*paint.roughness*paint.roughness));
    vec3 environment=mix(skyEnergy,textureLod(landscape,uv,lod).rgb,valid);
    float wide=log2(max(1.,scale*alloyRough*alloyRough));
    vec3 broad=mix(reflectedSky(ray*toBody,heading,storm,alloyRough),
                   textureLod(landscape,uv,wide).rgb,valid);
    vec3 env=sqrt(environment),sky=sqrt(skyEnergy);
    // An enamel base under a neutral clear coat, with the lamp strip
    // reflected analytically even when the light itself is above the frame.
    vec3 origin=(p-vec3(0.,0.,73.))*.001;
    vec3 direct=vec3(0.);
    vec3 spec=vec3(0.),wash=vec3(0.),snowLight=vec3(0.);
    vec3 up=normalize(normal+vec3(slope.x,0.,slope.y));
    for(int i=0;i<9;i++){
     if(lampPower[i]<=0.)break;
     vec3 world=lights[i]-vec3(0.,1.39,0.)-origin*toBody;
     vec3 delta=toBody*world;
     float d2=max(dot(delta,delta),1.);
     vec3 l=delta*inversesqrt(d2);
     vec3 illuminance=streetTint(streetAxes[i])*streetFlux(world,lampPower[i],streetAxes[i]);
     direct+=illuminance*.65*silverLamp(paint,normal,view,l,d2);
     spec+=illuminance*fixtureSpecular(normal,view,l,.18,1.5,d2);
     wash+=illuminance*max(0.,dot(normal,l));
     if(cover>.04)snowLight+=illuminance*clamp(.17+.86*dot(up,l),0.,1.);
    }
    vec3 diffuse=.65*reflectedSky(normal*toBody,heading,storm,.62)+vec3(.029,.039,.061);
    vec3 enamel=sqrt(silverEnvironment(paint,view,diffuse,broad,environment)
                     +direct);
    if(kind>.5&&kind<1.5)enamel=vec3(.028,.033,.042)+env*.115+.04*wash+.13*sqrt(spec);
    if(kind>1.5&&kind<2.5){
     float wire=lattice(p.xz);
     enamel=vec3(.045,.054,.068)+wire*(sky*.46+.11*wash);
    }
    if(cover>.04){
     vec2 grains=textureLod(snowMap,p.xz/360.,2.).xy*2.-1.;
     float fine=textureLod(grainMap,p.xz/510.,1.).r;
     float drift=textureLod(grainMap,p.xz/9940.+grains*.0008,0.).r-.5;
     float mm=max(0.,cover*(1.+.65*drift+.51*fleck+.32*(fine-.5)));
     float crust=1.-exp(-1.32*mm);
     vec3 facet=normalize(up+vec3(grains.x,0.,grains.y)*.42);
     float scatter=.82+.26*facet.y-.23*facet.x+.21*facet.z+.32*fleck+.31*(fine-.5)+.19*drift;
     vec3 snow=sqrt(.95*diffuse+.5*snowLight)*vec3(.89,.95,1.)*scatter;
     // Melting grains leave a dark, reflective meniscus on the paint.
     float wet=heat*(1.-smoothstep(.2,2.,mm))*smoothstep(.04,.25,cover);
     enamel=mix(enamel,enamel*.76+env*.21+sqrt(spec)*.26,wet);
     enamel=mix(enamel,snow,crust);
    }
    gl_FragColor=vec4(enamel,1.);
   }`}),P=new T.Scene,r=new T.PerspectiveCamera;P.add(new T.Mesh(l,y),outerWings);const k=new T.Mesh(l,new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:!1}));k.layers.set(1),eye.layers.enable(1),interior.add(k);function A(){M.sync(),y.uniforms.heat.value=M.warmth,y.uniforms.landscape.value=cabinLighting.exterior,u.identity(),typeof bodyRotation<"u"&&u.makeRotationFromQuaternion(bodyRotation),y.uniforms.toBody.value.setFromMatrix4(u).transpose(),L.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(u),r.position.copy(eye.position),r.quaternion.copy(eye.quaternion),r.aspect=eye.aspect,r.fov=eye.fov,r.zoom=eye.zoom,r.near=camera.near*1e3,r.far=camera.far*1e3,r.updateProjectionMatrix(),offsetProjection(r),renderer.setRenderTarget(outside),renderer.render(P,r)}return{renderBonnet:A,bonnetSnow:M,bonnetDepth:k}}
