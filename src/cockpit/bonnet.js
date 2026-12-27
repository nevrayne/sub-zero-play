function buildBonnet(){const f=T.MathUtils.lerp,x=T.MathUtils.smoothstep,l=[],L=[],g=[];function m(e,t,o,n){const r=g.length;for(let a=0;a<=t;a++)for(let i=0;i<=e;i++){const[v,h,b]=n(i/e,a/t);if(l.push(258+v,h,-b),g.push(o),i&&a){const s=r+a*(e+1)+i,d=s-e-2,P=s-e-1,B=s-1;(l[3*P]-l[3*d])*(l[3*B+2]-l[3*d+2])>(l[3*B]-l[3*d])*(l[3*P+2]-l[3*d+2])?L.push(d,B,s,d,s,P):L.push(d,P,s,d,s,B)}}}const M=e=>1170-82*(e/775)**2,z=e=>2220-102*(e/750)**2,y=e=>774-81*((e-1120)/1100)**2;function c(e,t){const o=abs(e),n=(t-1170)/1050,r=458-127*n,a=7*Math.exp(-(((o-r)/44)**2))*x(n,.04,.45),i=25*n*n+175*n**5,v=15*(o/760)**2+10*x(o,r,730),h=9*x(t,1280,1610)*(1-x(t,1790,2020))*(1-x(o,210,357));return-111-6*n-i-v+a+h}function w(e,t){const o=2*e-1,n=310-76*t-42*t**4-9*(1-t)**12,r=1552+339*t-(17+21*t)*o*o+11*(1-t)**9*o**10-24*t**4*o**4;return[n*o,r]}const q=64,A=36;function F(e,t){return[e,c(e,t),t]}for(const e of[-1,1]){const t=n=>w(e<0?0:1,n),o=(n,r)=>{const[a,i]=t(r);return f(a,e*y(i),n)};m(32,A,0,(n,r)=>F(o(n,r),t(r)[1]));for(let n of[0,1]){const[r,a]=t(n),i=n?z:M;m(32,30,0,(v,h)=>{const b=f(r,e*y(i(730)),v),s=f(a,i(b),h);return F(f(r,e*y(s),v),s)})}m(14,86,3,(n,r)=>{const a=f(1060,2140,r),i=y(a)+n*99;return[e*i,c(i,a)+5*sin(n*Math.PI)-88*n**4,a]}),m(2,86,1,(n,r)=>{const a=f(1060,2140,r),i=y(a)+4*n-2;return[e*i,c(i,a)+1,a]})}for(let e of[0,1])m(q,30,0,(t,o)=>{const[n,r]=w(t,e);return F(n,f(r,e?z(n):M(n),o))});m(q,A,2,(e,t)=>{const[o,n]=w(e,t);return[o,c(o,n)-8-17*sin(Math.PI*t),n]});function C(e,t){const o=[[1.012,-1.4],[1,1.3],[.978,2],[.953,.6],[.949,-28]];function n(r,a){const[i,v]=t(r),[h,b]=o[Math.round(a)],s=i*h,d=1720+(v-1720)*h;return[s,c(s,d)+b,d]}m(e,3,3,(r,a)=>n(r,3*a)),m(e,1,1,(r,a)=>n(r,3+a))}for(let e of[0,1])C(q,t=>w(t,e)),C(A,t=>w(e,t));m(80,8,1,(e,t)=>{const o=(2*e-1)*773,n=M(o);return[o,f(-145,c(o,n)-3,t),f(1050,n,t)]});for(const e of[-283,283])m(16,6,1,(o,n)=>{const r=cos(n*Math.PI/2);return[e+8*r*cos(o*tau),c(e,1330)-2+9*sin(n*Math.PI/2),1330+12*r*sin(o*tau)]});const p=new T.BufferGeometry;p.setAttribute("position",new T.Float32BufferAttribute(l,3)),p.setAttribute("finish",new T.Float32BufferAttribute(g,1)),p.setIndex(L),p.computeVertexNormals();const E=p.attributes.normal;for(let e=0;e<g.length;e++)if(g[e]===0){const t=l[3*e]-258,o=-l[3*e+2];E.setXYZ(e,c(t-1,o)-c(t+1,o),2,c(t,o+1)-c(t,o-1))}p.normalizeNormals();const D=createBonnetSnow(p,258,c,z,M,y),I=new T.Matrix4,k=new T.Matrix4,S=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{bodyTint:{value:evoPaint.linear},landscape:{value:null},roadToClip:{value:I},toBody:{value:new T.Matrix3},lights:{value:lamps},grainMap:{value:noise},snowMap:uniforms.bankNormal,skyMap:uniforms.skyMap,heading:uniforms.driver,storm:beamUniforms.snowDensity,lampPower:uniforms.lampPower,streetAxes:beamUniforms.streetAxes,heat:{value:0}},vertexShader:`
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
   }`}),j=new T.Scene,u=new T.PerspectiveCamera;j.add(new T.Mesh(p,S),outerWings);const R=new T.Mesh(p,new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:!1}));R.layers.set(1),eye.layers.enable(1),interior.add(R);function N(){D.sync(),S.uniforms.heat.value=D.warmth,S.uniforms.landscape.value=cabinLighting.exterior,k.identity(),typeof bodyRotation<"u"&&k.makeRotationFromQuaternion(bodyRotation),S.uniforms.toBody.value.setFromMatrix4(k).transpose(),I.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(k),u.position.copy(eye.position),u.quaternion.copy(eye.quaternion),u.aspect=eye.aspect,u.fov=eye.fov,u.near=camera.near*1e3,u.far=camera.far*1e3,u.updateProjectionMatrix(),offsetProjection(u),renderer.setRenderTarget(outside),renderer.render(j,u)}return{renderBonnet:N,bonnetSnow:D,bonnetDepth:R}}
