const wayside=(()=>{const E=new T.BoxGeometry,J=new T.PlaneGeometry,o=new T.Vector3,R=new T.Color,x=surface(384,96);x.fillStyle="#4b1b16",x.fillRect(0,0,384,96),x.fillStyle="#f17f35",x.fillRect(0,5,384,5),x.fillRect(0,86,384,5),gridText(x,"\u041A\u0410\u0424\u0415",105,21,252,56,"#ffe0a2"),x.fillStyle="#ffcb74";for(const[i,l,y,d]of[[22,42,45,24],[28,65,33,6],[66,45,13,5],[74,50,5,9],[65,59,12,5],[17,75,60,4],[33,20,6,9],[39,28,6,9],[49,20,6,9],[55,28,6,9]])x.fillRect(i,l,y,d);const q=new T.CanvasTexture(x.canvas);q.magFilter=T.NearestFilter;const A=new Map;let I;function K(i,l){const y=[],d=[],G=[],u=[],m=[],n=roadPoint(i),g=roadHeight(i),e=l?n.a:0,k=cos(e),S=sin(e);function v(b,B,h,r,w,M,F,s,c=0,a=0,f=0){const D=y.length/3,P=b.attributes,V=cos(a),N=sin(a),X=f-e,j=cos(X),H=sin(X);R.set(s).convertLinearToSRGB();for(let z=0;z<P.position.count;z++){o.fromBufferAttribute(P.position,z);const Y=o.x*w*V-o.y*M*N,W=o.x*w*N+o.y*M*V;y.push(k*B-S*r+j*Y+H*o.z*F,h+W,S*B+k*r-H*Y+j*o.z*F),o.fromBufferAttribute(P.normal,z);const $=o.x*V-o.y*N;m.push(j*$+H*o.z,o.x*N+o.y*V,-H*$+j*o.z),G.push(R.r,R.g,R.b,c),u.push(P.uv?.getX(z)??0,P.uv?.getY(z)??0)}for(const z of b.index.array)d.push(D+z)}const t=(...b)=>v(E,...b),C=(b,B,h,r,w,M,F)=>v(J,b,B,h,r,w,1,16777215,F,0,M);if(l){t(0,-4.25,0,106,.16,62,10205130,-1);for(const h of[-1,1])for(let r=-30;r<=30;r+=2){const w=roadPoint(i+r,h*6.02),M=w.x-n.x,F=w.z-n.z,s=M*k-F*S,c=-M*S-F*k,a=roadHeight(i+r)-g,f=e-w.a;t(s,a+.51,c,.15,1.14,.16,6385015,0,0,f),t(s,a+.14,c,.32,.32,2.18,8684930,0,0,f);for(const D of[.56,.89])t(s,a+D,c,.18,.16,2.14,10266548,0,0,f);if(t(s,a+1.05,c,.22,.11,2.14,14082281,0,0,f),(r+30)%6===0&&(t(s-h*.06,a+.78,c+.104,.18,.27,.065,16734234,2,0,f),t(s,a+1.19,c,.09,.19,.09,14082281,2,0,f)),abs(r)===30){t(s,a+1.25,c,.52,1.9,.18,1778995,0,0,f),t(s,a+2.25,c,.59,.14,.29,14082281,0,0,f);for(let D=0;D<4;D++)t(s,a+.62+D*.425,c,.56,.19,.21,16755770,2,-h*.54,f)}r%12===0&&t(s,a-2.5,c,.86,5,1.3,5792625)}}else cafeModel(i,t,C,v);const p=new T.BufferGeometry;p.setIndex(d);for(const[b,B,h]of[["position",y,3],["paint",G,4],["normal",m,3],["uv",u,2]])p.setAttribute(b,new T.Float32BufferAttribute(B,h));const _=I??=new T.ShaderMaterial({...horizonBlend,uniforms:{...beamUniforms,fade:{value:0},label:{value:q},grain:{value:noise}},vertexShader:`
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
    }`}),L=new T.Mesh(p,_);return L.renderOrder=1,scene.add(L),L.onBeforeRender=()=>{_.uniforms.fade.value=L.userData.fade,_.uniformsNeedUpdate=!0},{mesh:L,base:n,height:g,seed,phase}}let U=0;function Q(i,l,y,d){U++;function G(m,n){const g=lampVisibility(m-distance);if(!g&&(I||!boot||n))return;let e=A.get(m);(!e||e.seed!==seed||e.phase!==phase)&&(e&&O(m,e),A.set(m,e=K(m,n))),e.tick=U;const k=e.base.x-i.x,S=e.base.z-i.z,v=e.mesh;if(v.position.set(k*l-S*y,e.height-chassisHeave,-S*l-k*y),v.rotation.y=n?yaw:yaw-e.base.a,v.userData.fade=g,v.frustumCulled=!!g,v.updateMatrix(),g&&!n&&d<8){const t=cos(yaw-e.base.a),C=sin(yaw-e.base.a),p=lamps[d].copy(v.position);p.x+=10*t,p.z-=10*C,p.y+=2.9,lampPower[d]=g*.45,streetAxes[d++].set(-t,C),aura(.16*g,p.x,p.y,p.z,5,4)}}let u=winterBlock(distance-90);for(;Number.isFinite(u.bridge)&&G(u.bridge,!0),Number.isFinite(u.cafe)&&G(u.cafe,!1),!(u.end>distance+240);)u=winterBlock(u.end);for(const[m,n]of A)n.tick!==U&&O(m,n);return d}function O(i,{mesh:l}){scene.remove(l),l.geometry.dispose(),A.delete(i)}return{place:Q}})();
