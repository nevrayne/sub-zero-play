function buildBonnet(){const S=T.MathUtils.lerp,p=T.MathUtils.smoothstep,o=[],w=[],f=[];function g(t,n,e,i){const a=f.length;for(let s=0;s<=n;s++)for(let v=0;v<=t;v++){const[A,R,C]=i(v/t,s/n);if(o.push(338+A,R,-C),f.push(e),v&&s){const m=a+s*(t+1)+v,d=m-t-2,y=m-t-1,h=m-1;(o[3*y]-o[3*d])*(o[3*h+2]-o[3*d+2])>(o[3*h]-o[3*d])*(o[3*y+2]-o[3*d+2])?w.push(d,h,m,d,m,y):w.push(d,y,m,d,m,h)}}}const M=()=>1170,x=()=>2306,B=()=>748;function c(t,n){const e=abs(t),i=T.MathUtils.clamp((n-1379)/927,0,1),a=361-38*i,s=p(e,a,a+39);return-138+3*p(n,1379,1535)-72*i*i-65*i**12-5*(e/674)**2-(6+13*i)*s-(30-24*i)*p(e,a+39,674)-7*p(e,664,674)+5*p(e,676,709)-11*p(e,710,748)}g(96,48,0,(t,n)=>{const e=S(M(),x(),n),i=(2*t-1)*B(e);return[i,c(i,e),e]});for(const t of[-1,1]){g(2,20,1,(n,e)=>{const i=t*(674+n*4),a=S(1379,x(),e);return[i,c(i,a)+1,a]});for(let n=0;n<15;n++)g(1,3,1,(e,i)=>{const a=t*(39+n*22+e*8),s=1404+106*i;return[a,c(a,s)+2,s]})}const l=new T.BufferGeometry;l.setAttribute("position",new T.Float32BufferAttribute(o,3)),l.setAttribute("finish",new T.Float32BufferAttribute(f,1)),l.setIndex(w),l.computeVertexNormals();const F=l.attributes.normal;for(let t=0;t<f.length;t++)if(f[t]===0){const n=o[3*t]-338,e=-o[3*t+2];F.setXYZ(t,c(n-1,e)-c(n+1,e),2,c(n,e+1)-c(n,e-1))}l.normalizeNormals();const z=createBonnetSnow(l,338,c,x,M,B),L=new T.Matrix4,u=new T.Matrix4,b=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{bodyTint:{value:bodyPaint.linear},landscape:{value:null},roadToClip:{value:L},toBody:{value:new T.Matrix3},lights:{value:lamps},grainMap:{value:noise},skyMap:uniforms.skyMap,heading:uniforms.driver,storm:beamUniforms.snowDensity,lampPower:uniforms.lampPower,streetAxes:beamUniforms.streetAxes},vertexShader:`
   attribute float finish;
   attribute vec2 snowSlope;
   attribute vec4 panelFilm;
   centroid varying vec4 phases;
   centroid varying float kind;
   centroid varying vec3 p,n;
   centroid varying vec2 slope;
   void main(){
    p=position;n=normal;kind=finish;slope=snowSlope;phases=panelFilm;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:exteriorOptics+bodyPaintGLSL+streetGLSL+`
   centroid varying vec4 phases;
   centroid varying float kind;
   centroid varying vec3 p,n;
   centroid varying vec2 slope;
   uniform sampler2D landscape,grainMap;
   ${snowGrainGLSL}
   uniform vec3 bodyTint;
   uniform mat4 roadToClip;
   uniform mat3 toBody;
   uniform vec3 lights[9];
   uniform float heading,storm,lampPower[9];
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
     if(phases.z>0.)snowLight+=illuminance*clamp(.17+.86*dot(up,l),0.,1.);
    }
    vec3 diffuse=.65*reflectedSky(normal*toBody,heading,storm,.62)+vec3(.029,.039,.061);
    vec3 enamel=sqrt(silverEnvironment(paint,view,diffuse,broad,environment)
                     +direct);
    if(kind>.5&&kind<1.5)enamel=vec3(.028,.033,.042)+env*.115+.04*wash+.13*sqrt(spec);
    if(kind>1.5&&kind<2.5){
     float wire=lattice(p.xz);
     enamel=vec3(.045,.054,.068)+wire*(sky*.46+.11*wash);
    }
    float wet=smoothstep(.002,.047,phases.x);
    float ice=smoothstep(.008,.22,phases.y);
    enamel=mix(enamel,enamel*.67+env*.27+sqrt(spec)*.31,wet);
    enamel=mix(enamel,enamel*.61+vec3(.09,.116,.14)+sky*.28+sqrt(spec)*.22,ice);
    if(phases.z>0.){
     vec2 grains=snowFacet(grainMap,p.xz,phases.w);
     float crust=1.-exp(-phases.z*abs(normal.y)/max(.001,abs(dot(normal,view))));
     vec3 micro=normalize(up+vec3(grains.x,0.,grains.y));
     vec3 snowSky=.65*reflectedSky(micro*toBody,heading,storm,.62)+vec3(.029,.039,.061);
     vec3 snow=sqrt(.95*snowSky+.5*snowLight)*vec3(.89,.95,1.);
     enamel=mix(enamel,snow,crust);
    }
    gl_FragColor=vec4(enamel,1.);
   }`}),P=new T.Scene,r=new T.PerspectiveCamera;P.add(new T.Mesh(l,b),outerWings);const k=new T.Mesh(l,new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:!1}));k.layers.set(1),eye.layers.enable(1),interior.add(k);function q(){z.sync(),b.uniforms.landscape.value=cabinLighting.exterior,u.identity(),typeof bodyRotation<"u"&&u.makeRotationFromQuaternion(bodyRotation),b.uniforms.toBody.value.setFromMatrix4(u).transpose(),L.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(u),r.position.copy(eye.position),r.quaternion.copy(eye.quaternion),r.aspect=eye.aspect,r.fov=eye.fov,r.zoom=eye.zoom,r.near=camera.near*1e3,r.far=camera.far*1e3,r.updateProjectionMatrix(),offsetProjection(r),renderer.setRenderTarget(outside),renderer.render(P,r)}return{renderBonnet:q,bonnetSnow:z,bonnetDepth:k}}
