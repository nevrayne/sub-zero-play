function buildBonnet(){const m=T.MathUtils.lerp,g=T.MathUtils.smoothstep,c=[],B=[],x=[];function u(e,t,o,n){const r=x.length;for(let i=0;i<=t;i++)for(let a=0;a<=e;a++){const[v,y,b]=n(a/e,i/t);if(c.push(258+v,y,-b),x.push(o),a&&i){const s=r+i*(e+1)+a,d=s-e-2,S=s-e-1,P=s-1;(c[3*S]-c[3*d])*(c[3*P+2]-c[3*d+2])>(c[3*P]-c[3*d])*(c[3*S+2]-c[3*d+2])?B.push(d,P,s,d,s,S):B.push(d,S,s,d,s,P)}}}const M=e=>1170-82*(e/775)**2,z=e=>2220-102*(e/750)**2,h=e=>774-81*((e-1120)/1100)**2;function l(e,t){const o=abs(e),n=(t-1170)/1050,r=458-127*n,i=7*Math.exp(-(((o-r)/44)**2))*g(n,.04,.45),a=25*n*n+175*n**5,v=15*(o/760)**2+10*g(o,r,730),y=9*g(t,1280,1610)*(1-g(t,1790,2020))*(1-g(o,210,357));return-111-6*n-a-v+i+y}function w(e,t){const o=2*e-1,n=310-76*t-42*t**4-9*(1-t)**12,r=1552+339*t-(17+21*t)*o*o+11*(1-t)**9*o**10-24*t**4*o**4;return[n*o,r]}const C=64,L=36;function q(e,t){return[e,l(e,t),t]}for(const e of[-1,1]){const t=n=>w(e<0?0:1,n),o=(n,r)=>{const[i,a]=t(r);return m(i,e*h(a),n)};u(32,L,0,(n,r)=>q(o(n,r),t(r)[1]));for(let n of[0,1]){const[r,i]=t(n),a=n?z:M;u(32,30,0,(v,y)=>{const b=m(r,e*h(a(730)),v),s=m(i,a(b),y);return q(m(r,e*h(s),v),s)})}u(14,86,3,(n,r)=>{const i=m(1060,2140,r),a=h(i)+n*99;return[e*a,l(a,i)+5*sin(n*Math.PI)-88*n**4,i]}),u(2,86,1,(n,r)=>{const i=m(1060,2140,r),a=h(i)+4*n-2;return[e*a,l(a,i)+1,i]})}for(let e of[0,1])u(C,30,0,(t,o)=>{const[n,r]=w(t,e);return q(n,m(r,e?z(n):M(n),o))});u(C,L,2,(e,t)=>{const[o,n]=w(e,t);return[o,l(o,n)-8-17*sin(Math.PI*t),n]});function R(e,t){const o=[[1.012,-1.4],[1,1.3],[.978,2],[.953,.6],[.949,-28]];function n(r,i){const[a,v]=t(r),[y,b]=o[Math.round(i)],s=a*y,d=1720+(v-1720)*y;return[s,l(s,d)+b,d]}u(e,3,3,(r,i)=>n(r,3*i)),u(e,1,1,(r,i)=>n(r,3+i))}for(let e of[0,1])R(C,t=>w(t,e)),R(L,t=>w(e,t));u(80,8,1,(e,t)=>{const o=(2*e-1)*773,n=M(o);return[o,m(-145,l(o,n)-3,t),m(1050,n,t)]});for(const e of[-283,283])u(16,6,1,(o,n)=>{const r=cos(n*Math.PI/2);return[e+8*r*cos(o*tau),l(e,1330)-2+9*sin(n*Math.PI/2),1330+12*r*sin(o*tau)]});const f=new T.BufferGeometry;f.setAttribute("position",new T.Float32BufferAttribute(c,3)),f.setAttribute("finish",new T.Float32BufferAttribute(x,1)),f.setIndex(B),f.computeVertexNormals();const E=f.attributes.normal;for(let e=0;e<x.length;e++)if(x[e]===0){const t=c[3*e]-258,o=-c[3*e+2];E.setXYZ(e,l(t-1,o)-l(t+1,o),2,l(t,o+1)-l(t,o-1))}f.normalizeNormals();const F=createBonnetSnow(f,258,l,z,M,h),I=new T.Matrix4,k=new T.Matrix4,D=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{bodyTint:{value:new T.Color(evoBodyColor)},landscape:{value:null},roadToClip:{value:I},toBody:{value:new T.Matrix3},lights:{value:lamps},grainMap:{value:noise},snowMap:uniforms.bankNormal,skyMap:uniforms.skyMap,heading:uniforms.driver,storm:beamUniforms.snowDensity,lampPower:uniforms.lampPower},vertexShader:`
   attribute float finish,snowDepth;
   attribute vec2 snowSlope;
   centroid varying float kind,cover;
   centroid varying vec3 p,n;
   centroid varying vec2 slope;
   void main(){
    p=position;n=normal;kind=finish;cover=snowDepth;slope=snowSlope;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:exteriorOptics+silverPaintGLSL+`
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
    float spec=0.,wash=0.;
    for(int i=0;i<9;i++){
     if(lampPower[i]<=0.)continue;
     vec3 delta=toBody*(lights[i]+vec3(0.,1.04-1.39,0.))-origin;
     float d2=max(dot(delta,delta),1.);
     vec3 l=delta*inversesqrt(d2);
     float illuminance=lampPower[i]*114./d2;
     direct+=illuminance*.65*silverLamp(paint,normal,view,l,d2);
     spec+=illuminance*fixtureSpecular(normal,view,l,.18,1.5,d2);
     wash+=illuminance*max(0.,dot(normal,l));
    }
    vec3 sun=vec3(1.,.61,.31);
    vec3 diffuse=.65*reflectedSky(normal*toBody,heading,storm,.62)+vec3(.029,.039,.061);
    vec3 enamel=sqrt(silverEnvironment(paint,view,diffuse,broad,environment)
                     +vec3(1.,.497,.22)*direct);
    if(kind>.5&&kind<1.5)enamel=vec3(.028,.033,.042)+env*.115+sun*(.04*wash+.13*sqrt(spec));
    if(kind>1.5&&kind<2.5){
     float wire=lattice(p.xz);
     enamel=vec3(.045,.054,.068)+wire*(sky*.46+sun*.11*wash);
    }
    if(cover>.04){
     vec2 grains=textureLod(snowMap,p.xz/360.,2.).xy*2.-1.;
     float fine=textureLod(grainMap,p.xz/510.,1.).r;
     float crust=smoothstep(.04,2.1,cover+(.86*fleck+.51*(fine-.5))*smoothstep(.04,.5,cover));
     vec2 bump=slope+grains*.54;
     vec3 up=normalize(normal+vec3(bump.x,0.,bump.y));
     float scatter=.68+.38*up.y-.24*up.x+.21*up.z+.29*fleck+.24*(fine-.5);
     vec3 snow=vec3(.155,.19,.246)*scatter+sun*.38*wash+.13*env;
     enamel=mix(enamel,snow,crust);
    }
    gl_FragColor=vec4(enamel,1.);
   }`}),j=new T.Scene,p=new T.PerspectiveCamera;j.add(new T.Mesh(f,D),outerWings);const A=new T.Mesh(f,new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:!1}));A.layers.set(1),eye.layers.enable(1),interior.add(A);function N(){F.sync(),D.uniforms.landscape.value=cabinLighting.exterior,k.identity(),typeof bodyRotation<"u"&&k.makeRotationFromQuaternion(bodyRotation),D.uniforms.toBody.value.setFromMatrix4(k).transpose(),I.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(k),p.position.copy(eye.position),p.quaternion.copy(eye.quaternion),p.aspect=eye.aspect,p.fov=eye.fov,p.near=camera.near*1e3,p.far=camera.far*1e3,p.updateProjectionMatrix(),offsetProjection(p),renderer.setRenderTarget(outside),renderer.render(j,p)}return{renderBonnet:N,bonnetSnow:F}}
