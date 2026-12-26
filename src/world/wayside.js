const wayside=(()=>{const _=new T.BoxGeometry().toNonIndexed(),n=new T.Vector3,P=new T.Color,w=surface(384,96);w.fillStyle="#622518",w.fillRect(0,0,384,96),w.font="900 72px sans-serif",w.fillStyle="#ffdc9b",w.textAlign="center",w.fillText("\u041A \u0410 \u0424 \u0415",192,74);const q=new T.CanvasTexture(w.canvas),j=new Map;function O(x,b){const S=[],g=[],A=[],f=[],s=roadPoint(x),h=roadHeight(x),m=s.a,i=cos(m),z=sin(m);function t(a,r,l,e,o,u,V,v=0,d=0,p=0){const c=_.attributes,B=cos(d),C=sin(d),N=p-m,F=cos(N),G=sin(N);P.set(V).convertLinearToSRGB();for(let M=0;M<36;M++){n.fromBufferAttribute(c.position,M);const I=n.x*e*B-n.y*o*C,X=n.x*e*C+n.y*o*B;S.push(i*a-z*l+F*I+G*n.z*u,r+X,z*a+i*l-G*I+F*n.z*u),n.fromBufferAttribute(c.normal,M);const R=n.x*B-n.y*C;f.push(F*R+G*n.z,n.x*C+n.y*B,-G*R+F*n.z),g.push(P.r,P.g,P.b,v),A.push(c.uv.getX(M),c.uv.getY(M))}}if(b){t(0,-4.25,0,106,.16,62,10205130,-1);for(const l of[-1,1])for(let e=-30;e<=30;e+=2){const o=roadPoint(x+e,l*6.02),u=o.x-s.x,V=o.z-s.z,v=u*i-V*z,d=-u*z-V*i,p=roadHeight(x+e)-h,c=m-o.a;t(v,p+.51,d,.15,1.14,.16,6385015,0,0,c),t(v,p+.14,d,.32,.32,2.18,8684930,0,0,c);for(const B of[.56,.89])t(v,p+B,d,.18,.16,2.14,10266548,0,0,c);t(v,p+1.05,d,.22,.11,2.14,14082281,0,0,c),(e+30)%6===0&&(t(v-l*.06,p+.78,d+.104,.15,.22,.052,16405275,2,0,c),t(v,p+1.19,d,.09,.19,.09,14082281,2,0,c)),e%12===0&&t(v,p-2.5,d,.86,5,1.3,5792625)}}else{const a=seed&1?9062185:7558472,r=3745053,l=14017012;t(15.7,1.3,0,7.8,4.2,12.6,a);for(let e=.12;e<3.36;e+=.23)t(11.77,e,0,.09,.022,12.6,r);for(const e of[-1,1]){t(15.7+e*2.35,4.12,0,5.28,.25,14.4,r,0,-e*.39),t(15.7+e*2.35,4.34,0,5.32,.24,14.47,l,0,-e*.39),t(15.7,3.54,e*6.24,7.83,.5,.15,a);for(let o=0;o<10;o++)t(15.7,3.88+o*.13,e*6.24,6.6-o*.66,.14,.15,a);for(let o=-1;o<=1;o++){const u=15.7+2.35*o;t(u,1.77,e*6.34,1.95,1.65,.12,r),t(u,1.77,e*6.42,1.79,1.46,.06,16757594,1),t(u,1.77,e*6.47,.075,1.48,.06,r)}}for(let e=-2;e<=2;e++){const o=e*2.47;t(11.65,1.58,o,.22,e?1.86:3.14,2.23,r),t(11.5,1.7,o,.12,1.39,e?2.06:1.55,16757344,1),t(11.4,1.74,o,.1,1.56,.065,r),t(11.4,2.08,o,.1,.063,2.17,r),t(11.4,2.85,o,.13,.14,.38,16766618,1),e&&t(11.42,.84,o,.47,.12,2.36,l)}t(15.7,4.07,6.5,5,.96,.2,16777215,3),t(11.26,3.58,0,4.32,.88,.24,16777215,3,0,-Math.PI/2),t(17,4.7,-3.6,.69,3.55,.69,r),t(17,6.48,-3.6,.88,.15,.88,l);for(let e=0;e<3;e++)t(10.98+e*.33,.05+e*.1,0,.35,.15,2.5,10851200)}const y=new T.BufferGeometry;for(const[a,r,l]of[["position",S,3],["paint",g,4],["normal",f,3],["uv",A,2]])y.setAttribute(a,new T.Float32BufferAttribute(r,l));const D=new T.ShaderMaterial({...horizonBlend,uniforms:{...beamUniforms,fade:{value:0},label:{value:q},grain:{value:noise}},vertexShader:`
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
    void main(){
     vec3 V=normalize(cameraPosition-world);
     vec3 beam=headlampLight(world)*crestShadow(world);
     float grainy=texture2D(grain,(local.xz+local.y)*.083).r;
     vec3 tint=pigment.rgb;
     float kind=pigment.a;
     float diffuse=.18+.82*max(0.,dot(n,V));
     vec3 light=vec3(.078,.097,.14)*(.65+.4*n.y)+beam*diffuse;
     if(kind<-.5){
      float frost=texture2D(grain,local.xz*vec2(.008,.04)).r;
      tint=mix(vec3(.32,.44,.55),vec3(.89,.94,1.),smoothstep(.32,.62,frost));
      light+=vec3(.093,.132,.179);
     }
     if(kind==0.&&abs(local.x)>9.){
      float spill=exp(-.38*abs(local.y-1.95));
      light+=vec3(.39,.248,.135)*spill;
     }
     vec3 color=tint*light*(.88+.23*grainy);
     if(kind>2.5)color=texture2D(label,tile).rgb*1.23;
     else if(kind>1.5)color+=tint*(vec3(.13)+min(11.*beam,1.7));
     else if(kind>.5){
      float blind=.68+.28*smoothstep(.03,.16,abs(fract(tile.x*4.+V.x*.12)-.5));
      color+=tint*blind*(.68+.46*tile.y);
     }
     float haze=exp(-(.003+.01*snowDensity)*length(world));
     gl_FragColor=vec4(mix(vec3(.039,.055,.086),color,haze),fade);
    }`}),k=new T.Mesh(y,D);return k.renderOrder=1,scene.add(k),{mesh:k,base:s,height:h,seed,phase}}let L=0;function U(x,b,S,g){L++;function A(s,h){const m=lampVisibility(s-distance);if(!m)return;let i=j.get(s);(!i||i.seed!==seed||i.phase!==phase)&&(i&&H(s,i),j.set(s,i=O(s,h))),i.tick=L;const z=i.base.x-x.x,t=i.base.z-x.z,y=i.mesh;if(y.position.set(z*b-t*S,i.height-chassisHeave,-t*b-z*S),y.rotation.y=yaw,y.material.uniforms.fade.value=m,y.updateMatrix(),!h&&g<8){const D=cos(yaw-i.base.a),k=sin(yaw-i.base.a),a=lamps[g].copy(y.position);a.x+=10*D,a.z-=10*k,a.y+=2.9,lampPower[g]=m*.45,streetAxes[g++].set(-D,k),aura(.16*m,a.x,a.y,a.z,5,4)}}let f=winterBlock(distance-90);for(;Number.isFinite(f.bridge)&&A(f.bridge,!0),Number.isFinite(f.cafe)&&A(f.cafe,!1),!(f.end>distance+240);)f=winterBlock(f.end);for(const[s,h]of j)h.tick!==L&&H(s,h);return g}function H(x,{mesh:b}){scene.remove(b),b.geometry.dispose(),b.material.dispose(),j.delete(x)}return{place:U}})();
