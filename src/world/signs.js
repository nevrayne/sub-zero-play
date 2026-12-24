const signPlans=new WeakMap;function signPlan(i){const p=signPlans.get(i);if(p&&p.phase===phase)return p;const o=new Map,t=new Map;function n(e,g,s=1,r=0){const m=3*Math.round(e/3);if(m<i.start||m>=i.end||o.has(m))return;const w=s*(laneWidth+(g==="exit"?2.6:1.52));o.set(m,{kind:g,x:w,s:e,target:r});for(let x=m-9;x<=m+3;x+=3)t.set(x,s)}function a(e,g){let s=e-g;const r=s-firstLamp-2*lampSpacing*Math.round((s-firstLamp)/(2*lampSpacing));abs(r)<8&&(s+=(r<0?-8:8)-r),n(s,"gas"+g,1,e)}a(winterBlock(i.end).station,500),a(i.station,150),n(i.station-36,"exit",1,i.station);function v(e,g){if(abs(e-i.station)<60)return!1;const s=Math.round((e-firstLamp)/(2*lampSpacing));if(abs(e-firstLamp-2*s*lampSpacing)<8&&lampAt(firstLamp+2*s*lampSpacing))return!1;for(const r of o.values())if(abs(r.s-e)<g)return!1;return!0}let l=!1,y=-1/0;const h=i.turns,c=e=>heading(e+9)-heading(e-9);for(let e=3*Math.ceil(h.start/3);e<h.end;e+=3){const g=c(e),s=abs(g),r=Math.sign(g);if(!(s<.1||s<abs(c(e-3))||s<=abs(c(e+3)))){if(!l){for(const m of[180,150,210])if(v(e-m,48)){n(e-m,r>0?"right":"left",1,e),l=!0;break}}if(!(s<.147||e-y<65||!v(e,48))){for(const m of[-15,0,15])n(e+m,r>0?"chevR":"chevL",-r,e);y=e}}}let d=0,f=0;for(let e=i.station+240;e<i.clearing;e+=3){const g=Math.floor(e%surfacePeriod*surfaceHeight/surfacePeriod)*surfaceWidth;for(let s=surfaceWidth/2;s<surfaceWidth*.8;s+=2){const r=surfacePixels[(g+s)*4];r>d&&v(e-165,54)&&(d=r,f=e)}}d>110&&n(f-165,"ice",1,f);const u={phase,boards:o,clear:t};return signPlans.set(i,u),u}function signFace(i){const p=i==="exit"||i.startsWith("gas"),o=i.startsWith("chev"),t=p?700:o?600:834.116,n=p?1050:o?600:734.423,a=surface(Math.round(t),Math.round(n)),v="#e31e24",l="#f6f7f1",y="#0c1015";function h(d,f){a.fillStyle=f,a.fill(new Path2D(d),"evenodd")}if(a.fillStyle=l,a.fillRect(0,0,t,n),p)a.save(),a.translate(0,-2.362183),h(signPaths.blue,"#085cc6"),h(signPaths.hose,y),a.restore(),h(signPaths.pump,y),i==="exit"?h("M137 858H413V791L568 886L413 981V914H137Z",l):(a.font="bold 176px Arial",a.fillStyle=l,a.textAlign="center",a.fillText(i.slice(3)+" \u043C",350,948,524));else if(o)a.fillStyle=v,a.fillRect(10,10,t-20,n-20),i==="chevL"&&(a.translate(t,0),a.scale(-1,1)),h("M42 10H302L558 300L302 590H42L298 300Z",l);else if(h(signPaths.rim,v),i==="ice")for(const d of signPaths.skid)h(d,y);else i==="right"&&(a.translate(t,0),a.scale(-1,1)),h(signPaths.bends,y);const c=tex(a);return c.anisotropy=8,c}function signGeometry(i){const p=i.startsWith("chev"),o=i==="exit"||i.startsWith("gas"),t=p?.68:o?.9:1.1,n=p?t:o?t*1.5:t*.8805,a=p?1.06:1.56,v=[],l=[],y=[],h=[],c=new T.Vector3;function d(s,r,m,w,x){const M=s.attributes;for(let b=0;b<(s.index?.count??M.position.count);b++){const P=s.index?s.index.getX(b):b;c.fromBufferAttribute(M.position,P),v.push(r+c.x,m+c.y,w+c.z),y.push(.5+c.x/t,c.y/n),c.fromBufferAttribute(M.normal,P),l.push(c.x,c.y,c.z),h.push(x===1&&c.z<.99?0:x)}}const f=new T.Shape,u=.047;o||p?(f.moveTo(-t/2+u,0),f.lineTo(t/2-u,0),f.quadraticCurveTo(t/2,0,t/2,u),f.lineTo(t/2,n-u),f.quadraticCurveTo(t/2,n,t/2-u,n),f.lineTo(-t/2+u,n),f.quadraticCurveTo(-t/2,n,-t/2,n-u),f.lineTo(-t/2,u),f.quadraticCurveTo(-t/2,0,-t/2+u,0)):(f.absarc(-t/2+u,u,u,Math.PI*5/6,Math.PI*1.5,!1),f.absarc(t/2-u,u,u,-Math.PI/2,Math.PI/6,!1),f.absarc(0,n-u,u,Math.PI/6,Math.PI*5/6,!1),f.closePath()),d(new T.ExtrudeGeometry(f,{depth:.027,bevelEnabled:!0,bevelSegments:2,bevelSize:.005,bevelThickness:.004,curveSegments:5}),0,a,.065,1);const e=a+n*(p||o?.93:.72);d(new T.CylinderGeometry(.038,.041,e+.17,12),0,(e-.17)/2,0,0),d(new T.CylinderGeometry(.042,.041,.019,12),0,e,0,2);for(const s of[.16,p||o?.82:.55]){const r=a+s*n,m=t*(p||o?.84:(1-s)*.8);d(new T.BoxGeometry(m,.048,.025),0,r,.048,0),d(new T.BoxGeometry(.106,.028,.095),0,r,-.002,0);for(const w of[-1,1]){const x=new T.CylinderGeometry(.01,.012,.008,8).rotateX(Math.PI/2);d(x,w*m*.42,r,.099,0)}}(o||p)&&d(new T.BoxGeometry(t-.07,.023,.052),0,a+n+.009,.08,2);const g=new T.BufferGeometry;for(const[s,r,m]of[["position",v,3],["normal",l,3],["uv",y,2],["part",h,1]])g.setAttribute(s,new T.Float32BufferAttribute(r,m));return g}const roadSigns=(()=>{const i=new Map;function p(o){const t=signGeometry(o),n=16,a=new T.InstancedBufferAttribute(new Float32Array(n),1);t.setAttribute("visibility",a.setUsage(T.DynamicDrawUsage));const v=new T.ShaderMaterial({...horizonBlend,uniforms:{...beamUniforms,lights:uniforms.lights,lampPower:uniforms.lampPower,sheet:{value:signFace(o)},grain:{value:noise}},vertexShader:`
    attribute float visibility,part;
    varying float power,face;
    varying vec2 decal;
    varying vec3 p,n,local;
    void main(){
     power=visibility;face=part;decal=uv;local=position;
     p=(instanceMatrix*vec4(position,1.)).xyz;
     n=mat3(instanceMatrix)*normal;
     gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:headlightsGLSL+`
    varying float power,face;
    varying vec2 decal;
    varying vec3 p,n,local;
    uniform sampler2D sheet,grain;
    uniform vec3 lights[9];
    uniform float lampPower[9];
    void main(){
     vec3 normal=normalize(n),eye=normalize(cameraPosition-p);
     vec2 st=(local.xy+local.z*.31);
     float fleck=texture2D(grain,st*.83).r;
     float dirt=texture2D(grain,st*vec2(.075,.023)).r;
     vec3 beam=headlampLight(p)*crestShadow(p);
     vec3 light=vec3(.063,.082,.126)+.52*beam;
     for(int i=0;i<9;i++){
      if(lampPower[i]<=0.)continue;
      vec3 l=lights[i]-p;
      light+=streetTint(streetAxes[i])*streetFlux(l,lampPower[i],streetAxes[i])*(.21+.53*max(0.,dot(normal,normalize(l))));
     }
     vec3 result;
     if(face>.5&&face<1.5){
      vec3 base=texture2D(sheet,decal).rgb;
      float salt=(1.-smoothstep(.0,.38,decal.y))*(.13+.32*dirt)*fleck;
      base=mix(base,vec3(.37,.32,.28),salt);
      // A low-beam spill above the cut-off reaches the retroreflector.
      // Keep high beam highlights below saturation so digits stay legible.
      float range=length(p);
      float incidence=max(0.,dot(normal,-p/range));
      float spill=hid.x*smoothstep(.56,.96,-p.z/range)*exp(-.027*range)
       *crestShadow(p)*(1.-smoothstep(48.,89.,range));
      spill*=sqrt(.5*dot(beamVisibility(p),exp(-lensDepth)));
      vec3 response=(26.*beam+2.55*spill*mix(dippedWhite,vec3(.93,1.,1.16),hid.y))*pow(incidence,2.);
      vec3 returned=1.-exp(-response);
      result=base*(light*.74+returned*vec3(.98,.99,1.05))*(.79+.14*dirt+.14*fleck);
     }else{
      float rim=pow(max(0.,1.-abs(dot(normal,eye))),3.);
      vec3 zinc=vec3(.51,.55,.61)*(.58+.33*fleck+.28*dirt);
      result=face>1.5?vec3(.83,.88,.94)*light:zinc*(light+rim*.16+.12*max(0.,normal.y));
     }
     float fog=exp(-(.002+.009*snowDensity)*length(p));
     gl_FragColor=vec4(mix(nightFog,result,fog),power);
    }`}),l=new T.InstancedMesh(t,v,n);return l.count=0,l.frustumCulled=!1,l.renderOrder=1,scene.add(l),batches.push(l),i.set(o,l),l}return{models:i,place(o,t,n,a,v,l,y){const h=i.get(o)||p(o),c=heading(l-9);dummy.position.set(n,a,v),dummy.scale.setScalar(1),dummy.rotation.set(0,yaw-c-.079*y,.011*sin(l*9.41)),dummy.updateMatrix(),h.geometry.attributes.visibility.setX(h.count,t),h.setMatrixAt(h.count++,dummy.matrix)}}})();
