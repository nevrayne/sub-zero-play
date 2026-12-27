function buildBonnet(){const z=T.MathUtils.lerp,M=T.MathUtils.smoothstep,n=[],x=[],f=[];function g(e,t,o,i){const d=f.length;for(let l=0;l<=t;l++)for(let p=0;p<=e;p++){const[F,D,R]=i(p/e,l/t);if(n.push(338+F,D,-R),f.push(o),p&&l){const m=d+l*(e+1)+p,c=m-e-2,y=m-e-1,h=m-1;(n[3*y]-n[3*c])*(n[3*h+2]-n[3*c+2])>(n[3*h]-n[3*c])*(n[3*y+2]-n[3*c+2])?x.push(c,h,m,c,m,y):x.push(c,y,m,c,m,h)}}}const B=()=>1170,L=()=>2234,P=()=>728;function s(e,t){const o=abs(e),i=T.MathUtils.clamp((t-1170)/1064,0,1);return-141-57*i-75*i*i-34*i**9-6*o/728-13*M(o,353,380)-8*M(o,632,728)}g(96,48,0,(e,t)=>{const o=(2*e-1)*728,i=z(1170,2234,t);return[o,s(o,i),i]});for(const e of[-1,1]){g(2,20,1,(t,o)=>{const i=e*(655+t*5),d=1170+1064*o;return[i,s(i,d)+1,d]});for(let t=0;t<20;t++)g(1,3,1,(o,i)=>{const d=e*(81+t*17+o*9),l=1260+114*i;return[d,s(d,l)+2,l]})}const r=new T.BufferGeometry;r.setAttribute("position",new T.Float32BufferAttribute(n,3)),r.setAttribute("finish",new T.Float32BufferAttribute(f,1)),r.setIndex(x),r.computeVertexNormals();const q=r.attributes.normal;for(let e=0;e<f.length;e++)if(f[e]===0){const t=n[3*e]-338,o=-n[3*e+2];q.setXYZ(e,s(t-1,o)-s(t+1,o),2,s(t,o+1)-s(t,o-1))}r.normalizeNormals();const w=createBonnetSnow(r,338,s,L,B,P),k=new T.Matrix4,v=new T.Matrix4,u=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{bodyTint:{value:bodyPaint.linear},landscape:{value:null},roadToClip:{value:k},toBody:{value:new T.Matrix3},lights:{value:lamps},grainMap:{value:noise},snowMap:uniforms.bankNormal,skyMap:uniforms.skyMap,heading:uniforms.driver,storm:beamUniforms.snowDensity,lampPower:uniforms.lampPower,streetAxes:beamUniforms.streetAxes,heat:{value:0}},vertexShader:`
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
   }`}),S=new T.Scene,a=new T.PerspectiveCamera;S.add(new T.Mesh(r,u),outerWings);const b=new T.Mesh(r,new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:!1}));b.layers.set(1),eye.layers.enable(1),interior.add(b);function A(){w.sync(),u.uniforms.heat.value=w.warmth,u.uniforms.landscape.value=cabinLighting.exterior,v.identity(),typeof bodyRotation<"u"&&v.makeRotationFromQuaternion(bodyRotation),u.uniforms.toBody.value.setFromMatrix4(v).transpose(),k.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(v),a.position.copy(eye.position),a.quaternion.copy(eye.quaternion),a.aspect=eye.aspect,a.fov=eye.fov,a.zoom=eye.zoom,a.near=camera.near*1e3,a.far=camera.far*1e3,a.updateProjectionMatrix(),offsetProjection(a),renderer.setRenderTarget(outside),renderer.render(S,a)}return{renderBonnet:A,bonnetSnow:w,bonnetDepth:b}}
