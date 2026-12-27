const wayside=(()=>{const X=new T.BoxGeometry,Y=new T.PlaneGeometry,o=new T.Vector3,F=new T.Color,a=surface(384,96);a.fillStyle="#4b1b16",a.fillRect(0,0,384,96),a.fillStyle="#f17f35",a.fillRect(0,5,384,5),a.fillRect(0,86,384,5),a.font="bold 70px Arial",a.fillStyle="#ffe0a2",a.fillText("\u041A\u0410\u0424\u0415",112,73,246),a.strokeStyle="#ffcb74",a.lineWidth=5,a.lineCap="round",a.stroke(new Path2D("M21 39H67Q67 70 44 70Q21 70 21 39M67 43Q92 45 64 58M17 76H74M37 32C42 26 30 24 36 18M51 32C56 26 43 23 50 18"));const U=new T.CanvasTexture(a.canvas);U.anisotropy=4;const H=new Map;let _;function $(d,g){const D=[],h=[],P=[],u=[],m=[],n=roadPoint(d),v=roadHeight(d),e=g?n.a:0,z=cos(e),k=sin(e);function r(x,M,b,s,y,S,B,c,l=0,i=0,f=0){const C=D.length/3,L=x.attributes,R=cos(i),V=sin(i),I=f-e,j=cos(I),N=sin(I);F.set(c).convertLinearToSRGB();for(let w=0;w<L.position.count;w++){o.fromBufferAttribute(L.position,w);const O=o.x*y*R-o.y*S*V,K=o.x*y*V+o.y*S*R;D.push(z*M-k*s+j*O+N*o.z*B,b+K,k*M+z*s-N*O+j*o.z*B),o.fromBufferAttribute(L.normal,w);const W=o.x*R-o.y*V;m.push(j*W+N*o.z,o.x*V+o.y*R,-N*W+j*o.z),P.push(F.r,F.g,F.b,l),u.push(L.uv?.getX(w)??0,L.uv?.getY(w)??0)}for(const w of x.index.array)h.push(C+w)}const t=(...x)=>r(X,...x),A=(x,M,b,s,y,S,B)=>r(Y,x,M,b,s,y,1,16777215,B,0,S);if(g){t(0,-4.25,0,106,.16,62,10205130,-1);for(const b of[-1,1])for(let s=-30;s<=30;s+=2){const y=roadPoint(d+s,b*6.02),S=y.x-n.x,B=y.z-n.z,c=S*z-B*k,l=-S*k-B*z,i=roadHeight(d+s)-v,f=e-y.a;t(c,i+.51,l,.15,1.14,.16,6385015,0,0,f),t(c,i+.14,l,.32,.32,2.18,8684930,0,0,f);for(const C of[.56,.89])t(c,i+C,l,.18,.16,2.14,10266548,0,0,f);if(t(c,i+1.05,l,.22,.11,2.14,14082281,0,0,f),(s+30)%6===0&&(t(c-b*.06,i+.78,l+.104,.18,.27,.065,16734234,2,0,f),t(c,i+1.19,l,.09,.19,.09,14082281,2,0,f)),abs(s)===30){t(c,i+1.25,l,.52,1.9,.18,1778995,0,0,f),t(c,i+2.25,l,.59,.14,.29,14082281,0,0,f);for(let C=0;C<4;C++)t(c,i+.62+C*.425,l,.56,.19,.21,16755770,2,-b*.54,f)}s%12===0&&t(c,i-2.5,l,.86,5,1.3,5792625)}}else cafeModel(d,t,A,r);const p=new T.BufferGeometry;p.setIndex(h);for(const[x,M,b]of[["position",D,3],["paint",P,4],["normal",m,3],["uv",u,2]])p.setAttribute(x,new T.Float32BufferAttribute(M,b));const E=_??=new T.ShaderMaterial({...horizonBlend,uniforms:{...beamUniforms,fade:{value:0},label:{value:U},grain:{value:noise}},vertexShader:`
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
    }`}),G=new T.Mesh(p,E);return G.renderOrder=1,scene.add(G),G.onBeforeRender=()=>{E.uniforms.fade.value=G.userData.fade,E.uniformsNeedUpdate=!0},{mesh:G,base:n,height:v,seed,phase}}let Q=0;function J(d,g,D,h){uniforms.cafeEntry.value.set(0,0,0,0),Q++;function P(m,n){const v=lampVisibility(m-distance);if(!v&&(_||!boot||n))return;let e=H.get(m);(!e||e.seed!==seed||e.phase!==phase)&&(e&&q(m,e),H.set(m,e=$(m,n))),e.tick=Q;const z=e.base.x-d.x,k=e.base.z-d.z,r=e.mesh;if(r.position.set(z*g-k*D,e.height-chassisHeave,-k*g-z*D),r.rotation.y=n?yaw:yaw-e.base.a,r.userData.fade=v,r.frustumCulled=!!v,r.updateMatrix(),v&&!n&&h<8){const t=cos(yaw-e.base.a),A=sin(yaw-e.base.a);uniforms.cafeEntry.value.set(r.position.x,r.position.z,t,A);const p=lamps[h].copy(r.position);p.x+=10*t,p.z-=10*A,p.y+=2.9,lampPower[h]=v*.45,streetAxes[h++].set(-t,A,.47),aura(.16*v,p.x,p.y,p.z,5,4)}}let u=winterBlock(distance-90);for(;Number.isFinite(u.bridge)&&P(u.bridge,!0),Number.isFinite(u.cafe)&&P(u.cafe,!1),!(u.end>distance+240);)u=winterBlock(u.end);for(const[m,n]of H)n.tick!==Q&&q(m,n);return h}function q(d,{mesh:g}){scene.remove(g),g.geometry.dispose(),H.delete(d)}return{place:J}})();
