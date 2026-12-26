const wayside=(()=>{const $=new T.BoxGeometry,E=new T.PlaneGeometry,t=new T.Vector3,P=new T.Color,w=surface(384,96);w.fillStyle="#622518",w.fillRect(0,0,384,96),w.font="900 72px sans-serif",w.fillStyle="#ffdc9b",w.textAlign="center",w.fillText("\u041A \u0410 \u0424 \u0415",192,74);const J=new T.CanvasTexture(w.canvas),C=new Map;let q;function K(i,p){const A=[],x=[],D=[],r=[],s=[],o=roadPoint(i),d=roadHeight(i),e=p?o.a:0,z=cos(e),k=sin(e);function c(u,S,g,n,b,B,M,m,v=0,f=0,h=0){const _=A.length/3,L=u.attributes,F=cos(f),H=sin(f),O=h-e,N=cos(O),R=sin(O);P.set(m).convertLinearToSRGB();for(let y=0;y<L.position.count;y++){t.fromBufferAttribute(L.position,y);const X=t.x*b*F-t.y*B*H,W=t.x*b*H+t.y*B*F;A.push(z*S-k*n+N*X+R*t.z*M,g+W,k*S+z*n-R*X+N*t.z*M),t.fromBufferAttribute(L.normal,y);const Y=t.x*F-t.y*H;s.push(N*Y+R*t.z,t.x*H+t.y*F,-R*Y+N*t.z),D.push(P.r,P.g,P.b,v),r.push(L.uv?.getX(y)??0,L.uv?.getY(y)??0)}for(const y of u.index.array)x.push(_+y)}const a=(...u)=>c($,...u),V=(u,S,g,n,b,B,M)=>c(E,u,S,g,n,b,1,16777215,M,0,B);if(p){a(0,-4.25,0,106,.16,62,10205130,-1);for(const g of[-1,1])for(let n=-30;n<=30;n+=2){const b=roadPoint(i+n,g*6.02),B=b.x-o.x,M=b.z-o.z,m=B*z-M*k,v=-B*k-M*z,f=roadHeight(i+n)-d,h=e-b.a;a(m,f+.51,v,.15,1.14,.16,6385015,0,0,h),a(m,f+.14,v,.32,.32,2.18,8684930,0,0,h);for(const _ of[.56,.89])a(m,f+_,v,.18,.16,2.14,10266548,0,0,h);a(m,f+1.05,v,.22,.11,2.14,14082281,0,0,h),(n+30)%6===0&&(a(m-g*.06,f+.78,v+.104,.15,.22,.052,16405275,2,0,h),a(m,f+1.19,v,.09,.19,.09,14082281,2,0,h)),n%12===0&&a(m,f-2.5,v,.86,5,1.3,5792625)}}else cafeModel(i,a,V,c);const l=new T.BufferGeometry;l.setIndex(x);for(const[u,S,g]of[["position",A,3],["paint",D,4],["normal",s,3],["uv",r,2]])l.setAttribute(u,new T.Float32BufferAttribute(S,g));const U=q??=new T.ShaderMaterial({...horizonBlend,uniforms:{...beamUniforms,fade:{value:0},label:{value:J},grain:{value:noise}},vertexShader:`
    attribute vec4 paint;
    varying vec4 pigment; varying vec3 world,n,local; varying vec2 tile;
    void main(){
     tile=uv; pigment=paint; local=position; world=(modelMatrix*vec4(position,1.)).xyz;
     n=mat3(modelMatrix)*normal;
     gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,fragmentShader:headlightsGLSL+`
    varying vec4 pigment; varying vec3 world,n,local; varying vec2 tile;
    uniform sampler2D label,grain;
    uniform float fade;
    ${cafeSurfaceGLSL}
    void main(){
     if(fade==0.)discard;
     vec3 V=normalize(cameraPosition-world);
     vec3 beam=headlampLight(world)*crestShadow(world);
     float grainy=texture2D(grain,(local.xz+local.y)*.083).r;
     vec3 tint=pigment.rgb;
     float kind=round(pigment.a);
     float diffuse=.18+.82*max(0.,dot(n,V));
     vec3 light=vec3(.078,.097,.14)*(.65+.4*n.y)+beam*diffuse;
     if(kind<-.5){
      float frost=texture2D(grain,local.xz*vec2(.008,.04)).r;
      tint=mix(vec3(.32,.44,.55),vec3(.89,.94,1.),smoothstep(.32,.62,frost));
      light+=vec3(.093,.132,.179);
     }
     vec4 result=vec4(tint*light*(.88+.23*grainy),1.);
     if(kind==2.)result.rgb+=tint*(vec3(.13)+min(11.*beam,1.7));
     else if(kind>0.||kind==0.&&local.x>9.)result=cafeSurface(tint,kind,beam,V,grainy);
     float haze=exp(-(.003+.01*snowDensity)*length(world));
     gl_FragColor=vec4(mix(vec3(.039,.055,.086),result.rgb,haze),fade*result.a);
    }`}),G=new T.Mesh(l,U);return G.renderOrder=1,scene.add(G),G.onBeforeRender=()=>{U.uniforms.fade.value=G.userData.fade,U.uniformsNeedUpdate=!0},{mesh:G,base:o,height:d,seed,phase}}let j=0;function Q(i,p,A,x){j++;function D(s,o){const d=lampVisibility(s-distance);if(!d&&(q||!boot||o))return;let e=C.get(s);(!e||e.seed!==seed||e.phase!==phase)&&(e&&I(s,e),C.set(s,e=K(s,o))),e.tick=j;const z=e.base.x-i.x,k=e.base.z-i.z,c=e.mesh;if(c.position.set(z*p-k*A,e.height-chassisHeave,-k*p-z*A),c.rotation.y=o?yaw:yaw-e.base.a,c.userData.fade=d,c.frustumCulled=!!d,c.updateMatrix(),d&&!o&&x<8){const a=cos(yaw-e.base.a),V=sin(yaw-e.base.a),l=lamps[x].copy(c.position);l.x+=10*a,l.z-=10*V,l.y+=2.9,lampPower[x]=d*.45,streetAxes[x++].set(-a,V),aura(.16*d,l.x,l.y,l.z,5,4)}}let r=winterBlock(distance-90);for(;Number.isFinite(r.bridge)&&D(r.bridge,!0),Number.isFinite(r.cafe)&&D(r.cafe,!1),!(r.end>distance+240);)r=winterBlock(r.end);for(const[s,o]of C)o.tick!==j&&I(s,o);return x}function I(i,{mesh:p}){scene.remove(p),p.geometry.dispose(),C.delete(i)}return{place:Q}})();
