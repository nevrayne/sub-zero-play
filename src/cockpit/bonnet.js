function buildBonnet(){const p=T.MathUtils.lerp,x=T.MathUtils.smoothstep,l=[],P=[],w=[];function m(e,t,n,o){const r=w.length;for(let i=0;i<=t;i++)for(let a=0;a<=e;a++){const[v,y,b]=o(a/e,i/t);if(l.push(258+v,y,-b),w.push(n),a&&i){const s=r+i*(e+1)+a,d=s-e-2,S=s-e-1,B=s-1;(l[3*S]-l[3*d])*(l[3*B+2]-l[3*d+2])>(l[3*B]-l[3*d])*(l[3*S+2]-l[3*d+2])?P.push(d,B,s,d,s,S):P.push(d,S,s,d,s,B)}}}const M=e=>1170-82*(e/775)**2,z=e=>2220-102*(e/750)**2,h=e=>774-81*((e-1120)/1100)**2;function c(e,t){const n=abs(e),o=(t-1170)/1050,r=458-127*o,i=7*Math.exp(-(((n-r)/44)**2))*x(o,.04,.45),a=25*o*o+175*o**5,v=15*(n/760)**2+10*x(n,r,730),y=9*x(t,1280,1610)*(1-x(t,1790,2020))*(1-x(n,210,357));return-111-6*o-a-v+i+y}function g(e,t){const n=2*e-1,o=310-76*t-42*t**4-9*(1-t)**12,r=1552+339*t-(17+21*t)*n*n+11*(1-t)**9*n**10-24*t**4*n**4;return[o*n,r]}const L=64,A=36;function C(e,t){return[e,c(e,t),t]}for(const e of[-1,1]){const t=o=>g(e<0?0:1,o),n=(o,r)=>{const[i,a]=t(r);return p(i,e*h(a),o)};m(32,A,0,(o,r)=>C(n(o,r),t(r)[1]));for(let o of[0,1]){const[r,i]=t(o),a=o?z:M;m(32,30,0,(v,y)=>{const b=p(r,e*h(a(730)),v),s=p(i,a(b),y);return C(p(r,e*h(s),v),s)})}m(14,86,3,(o,r)=>{const i=p(1060,2140,r),a=h(i)+o*99;return[e*a,c(a,i)+5*sin(o*Math.PI)-88*o**4,i]}),m(2,86,1,(o,r)=>{const i=p(1060,2140,r),a=h(i)+4*o-2;return[e*a,c(a,i)+1,i]})}for(let e of[0,1])m(L,30,0,(t,n)=>{const[o,r]=g(t,e);return C(o,p(r,e?z(o):M(o),n))});m(L,A,2,(e,t)=>{const[n,o]=g(e,t);return[n,c(n,o)-8-17*sin(Math.PI*t),o]});function D(e,t){const n=[[1.012,-1.4],[1,1.3],[.978,2],[.953,.6],[.949,-28]];function o(r,i){const[a,v]=t(r),[y,b]=n[Math.round(i)],s=a*y,d=1720+(v-1720)*y;return[s,c(s,d)+b,d]}m(e,3,3,(r,i)=>o(r,3*i)),m(e,1,1,(r,i)=>o(r,3+i))}for(let e of[0,1])D(L,t=>g(t,e)),D(A,t=>g(e,t));m(80,8,1,(e,t)=>{const n=(2*e-1)*773,o=M(n);return[n,p(-145,c(n,o)-3,t),p(1050,o,t)]});for(const e of[-283,283])m(16,6,1,(n,o)=>{const r=cos(o*Math.PI/2);return[e+8*r*cos(n*tau),c(e,1330)-2+9*sin(o*Math.PI/2),1330+12*r*sin(n*tau)]});const f=new T.BufferGeometry;f.setAttribute("position",new T.Float32BufferAttribute(l,3)),f.setAttribute("finish",new T.Float32BufferAttribute(w,1)),f.setIndex(P),f.computeVertexNormals();const E=f.attributes.normal;for(let e=0;e<w.length;e++)if(w[e]===0){const t=l[3*e]-258,n=-l[3*e+2];E.setXYZ(e,c(t-1,n)-c(t+1,n),2,c(t,n+1)-c(t,n-1))}f.normalizeNormals();const F=createBonnetSnow(f,258,c,z,M,h),R=new T.Matrix4,k=new T.Matrix4,q=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{bodyTint:{value:new T.Color(evoBodyColor)},landscape:{value:null},roadToClip:{value:R},toBody:{value:new T.Matrix3},lights:{value:lamps},grainMap:{value:noise},snowMap:uniforms.bankNormal,skyMap:uniforms.skyMap,heading:uniforms.driver,storm:beamUniforms.snowDensity,lampPower:uniforms.lampPower,streetAxes:beamUniforms.streetAxes},vertexShader:`
   attribute float finish,snowDepth;
   attribute vec2 snowSlope;
   centroid varying float kind,cover;
   centroid varying vec3 p,n;
   centroid varying vec2 slope;
   void main(){
    p=position;n=normal;kind=finish;cover=snowDepth;slope=snowSlope;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:exteriorOptics+silverPaintGLSL+streetGLSL+`
   centroid varying float kind,cover;
   centroid varying vec3 p,n;
   centroid varying vec2 slope;
   uniform sampler2D landscape,grainMap,snowMap;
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
    vec3 normal=normalize(n)*(n.y<0.?-1.:1.);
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
    vec3 spec=vec3(0.),wash=vec3(0.);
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
     float crust=smoothstep(.04,2.1,cover+(.86*fleck+.51*(fine-.5))*smoothstep(.04,.5,cover));
     vec2 bump=slope+grains*.54;
     vec3 up=normalize(normal+vec3(bump.x,0.,bump.y));
     float scatter=.68+.38*up.y-.24*up.x+.21*up.z+.29*fleck+.24*(fine-.5);
     vec3 snow=vec3(.155,.19,.246)*scatter+.38*wash+.13*env;
     enamel=mix(enamel,snow,crust);
    }
    gl_FragColor=vec4(enamel,1.);
   }`}),I=new T.Scene,u=new T.PerspectiveCamera;I.add(new T.Mesh(f,q),outerWings);const j=new T.Mesh(f,new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:!1}));j.layers.set(1),eye.layers.enable(1),interior.add(j);function N(){F.sync(),q.uniforms.landscape.value=cabinLighting.exterior,k.identity(),typeof bodyRotation<"u"&&k.makeRotationFromQuaternion(bodyRotation),q.uniforms.toBody.value.setFromMatrix4(k).transpose(),R.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(k),u.position.copy(eye.position),u.quaternion.copy(eye.quaternion),u.aspect=eye.aspect,u.fov=eye.fov,u.near=camera.near*1e3,u.far=camera.far*1e3,u.updateProjectionMatrix(),offsetProjection(u),renderer.setRenderTarget(outside),renderer.render(I,u)}return{renderBonnet:N,bonnetSnow:F}}
