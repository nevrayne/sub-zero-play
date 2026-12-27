const wayside=(()=>{const Y=new T.BoxGeometry,$=new T.PlaneGeometry,o=new T.Vector3,L=new T.Color,a=surface(384,96);a.fillStyle="#4b1b16",a.fillRect(0,0,384,96),a.fillStyle="#f17f35",a.fillRect(0,5,384,5),a.fillRect(0,86,384,5),a.font="bold 70px Arial",a.fillStyle="#ffe0a2",a.fillText("\u041A\u0410\u0424\u0415",112,73,246),a.strokeStyle="#ffcb74",a.lineWidth=5,a.lineCap="round",a.stroke(new Path2D("M21 39H67Q67 70 44 70Q21 70 21 39M67 43Q92 45 64 58M17 76H74M37 32C42 26 30 24 36 18M51 32C56 26 43 23 50 18"));const _=new T.CanvasTexture(a.canvas);_.anisotropy=4;const F=new Map;let q;function E(f,g){const D=[],h=[],P=[],d=[],u=[],n=roadPoint(f),v=roadHeight(f),e=g?n.a:0,z=cos(e),k=sin(e);function m(x,M,b,r,y,S,B,s,c=0,i=0,l=0){const C=D.length/3,G=x.attributes,R=cos(i),V=sin(i),O=l-e,j=cos(O),N=sin(O);L.set(s).convertLinearToSRGB();for(let w=0;w<G.position.count;w++){o.fromBufferAttribute(G.position,w);const W=o.x*y*R-o.y*S*V,K=o.x*y*V+o.y*S*R;D.push(z*M-k*r+j*W+N*o.z*B,b+K,k*M+z*r-N*W+j*o.z*B),o.fromBufferAttribute(G.normal,w);const X=o.x*R-o.y*V;u.push(j*X+N*o.z,o.x*V+o.y*R,-N*X+j*o.z),P.push(L.r,L.g,L.b,c),d.push(G.uv?.getX(w)??0,G.uv?.getY(w)??0)}for(const w of x.index.array)h.push(C+w)}const t=(...x)=>m(Y,...x),H=(x,M,b,r,y,S,B)=>m($,x,M,b,r,y,1,16777215,B,0,S);if(g){t(0,-4.25,0,106,.16,62,10205130,-1);for(const b of[-1,1])for(let r=-30;r<=30;r+=2){const y=roadPoint(f+r,b*6.02),S=y.x-n.x,B=y.z-n.z,s=S*z-B*k,c=-S*k-B*z,i=roadHeight(f+r)-v,l=e-y.a;t(s,i+.51,c,.15,1.14,.16,6385015,0,0,l),t(s,i+.14,c,.32,.32,2.18,8684930,0,0,l);for(const C of[.56,.89])t(s,i+C,c,.18,.16,2.14,10266548,0,0,l);if(t(s,i+1.05,c,.22,.11,2.14,14082281,0,0,l),(r+30)%6===0&&(t(s-b*.06,i+.78,c+.104,.18,.27,.065,16734234,2,0,l),t(s,i+1.19,c,.09,.19,.09,14082281,2,0,l)),abs(r)===30){t(s,i+1.25,c,.52,1.9,.18,1778995,0,0,l),t(s,i+2.25,c,.59,.14,.29,14082281,0,0,l);for(let C=0;C<4;C++)t(s,i+.62+C*.425,c,.56,.19,.21,16755770,2,-b*.54,l)}r%12===0&&t(s,i-2.5,c,.86,5,1.3,5792625)}}else cafeModel(f,t,H,m);const p=new T.BufferGeometry;p.setIndex(h);for(const[x,M,b]of[["position",D,3],["paint",P,4],["normal",u,3],["uv",d,2]])p.setAttribute(x,new T.Float32BufferAttribute(M,b));const U=q??=new T.ShaderMaterial({...horizonBlend,uniforms:{...beamUniforms,fade:{value:0},label:{value:_},grain:{value:noise}},vertexShader:`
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
     vec3 tint=floor(pigment.rgb*16.+.5)/16.;
     float kind=round(pigment.a);
     float diffuse=.18+.82*max(0.,dot(n,V));
     vec3 light=vec3(.15,.199,.295)*(.65+.4*n.y)+beam*diffuse;
     if(kind<-.5){
      float frost=texture2D(grain,local.xz*vec2(.008,.04)).r;
      tint=mix(vec3(.32,.44,.55),vec3(.89,.94,1.),smoothstep(.32,.62,frost));
      light+=vec3(.093,.132,.179);
     }
     vec4 result=vec4(tint*light*(.88+.23*grainy),1.);
     if(kind==2.)result.rgb+=tint*(vec3(.13)+min(11.*beam,1.7));
     else if(kind>0.||kind==0.&&local.x>9.)result=cafeSurface(tint,kind,beam,V,grainy);
     float haze=exp(-(.003+.01*snowDensity)*length(world));
     gl_FragColor=vec4(mix(nightFog,result.rgb,haze),fade*result.a);
    }`}),A=new T.Mesh(p,U);return A.renderOrder=1,scene.add(A),A.onBeforeRender=()=>{U.uniforms.fade.value=A.userData.fade,U.uniformsNeedUpdate=!0},{mesh:A,base:n,height:v,seed,phase}}let Q=0;function J(f,g,D,h){Q++;function P(u,n){const v=lampVisibility(u-distance);if(!v&&(q||!boot||n))return;let e=F.get(u);(!e||e.seed!==seed||e.phase!==phase)&&(e&&I(u,e),F.set(u,e=E(u,n))),e.tick=Q;const z=e.base.x-f.x,k=e.base.z-f.z,m=e.mesh;if(m.position.set(z*g-k*D,e.height-chassisHeave,-k*g-z*D),m.rotation.y=n?yaw:yaw-e.base.a,m.userData.fade=v,m.frustumCulled=!!v,m.updateMatrix(),v&&!n&&h<8){const t=cos(yaw-e.base.a),H=sin(yaw-e.base.a),p=lamps[h].copy(m.position);p.x+=10*t,p.z-=10*H,p.y+=2.9,lampPower[h]=v*.45,streetAxes[h++].set(-t,H,.47),aura(.16*v,p.x,p.y,p.z,5,4)}}let d=winterBlock(distance-90);for(;Number.isFinite(d.bridge)&&P(d.bridge,!0),Number.isFinite(d.cafe)&&P(d.cafe,!1),!(d.end>distance+240);)d=winterBlock(d.end);for(const[u,n]of F)n.tick!==Q&&I(u,n);return h}function I(f,{mesh:g}){scene.remove(g),g.geometry.dispose(),F.delete(f)}return{place:J}})();
