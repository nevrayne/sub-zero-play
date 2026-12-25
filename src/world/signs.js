const signPlans=new WeakMap;function signPlan(a){const m=signPlans.get(a);if(m&&m.phase===phase)return m;const o=new Map,t=new Map;function n(e,c,s=1,l=0){const v=3*Math.round(e/3);if(v<a.start||v>=a.end||o.has(v))return;const w=s*(laneWidth+(c==="exit"?2.6:1.52));o.set(v,{kind:c,x:w,s:e,target:l});for(let d=v-9;d<=v+3;d+=3)t.set(d,s)}function i(e,c){let s=e-c;const l=s-firstLamp-2*lampSpacing*Math.round((s-firstLamp)/(2*lampSpacing));abs(l)<8&&(s+=(l<0?-8:8)-l),n(s,"gas"+c,1,e)}const y=winterBlock(a.end).station;Number.isFinite(y)&&i(y,500),Number.isFinite(a.station)&&(i(a.station,150),n(a.station-36,"exit",1,a.station));function r(e,c){if(abs(e-a.station)<60)return!1;const s=Math.round((e-firstLamp)/(2*lampSpacing));if(abs(e-firstLamp-2*s*lampSpacing)<8&&lampAt(firstLamp+2*s*lampSpacing))return!1;for(const l of o.values())if(abs(l.s-e)<c)return!1;return!0}let x=!1,h=-1/0;const p=a.turns,g=e=>heading(e+9)-heading(e-9);for(let e=3*Math.ceil(p.start/3);e<p.end;e+=3){const c=g(e),s=abs(c),l=Math.sign(c);if(s<.1||s<abs(g(e-3))||s<=abs(g(e+3)))continue;const v=a.edge.hairpins&&s>.17,w=v?e-(a.edge.hairpins.span*.5-16):e;if(!x||v){for(const d of[180,150,210])if(r(w-d,48)){n(w-d,l>0?"right":"left",1,w),x=!0;break}}if(!(s<.147||e-h<65||!r(e,48))){if(v)for(let d=-84;d<=84;d+=28){const b=e+d;r(b,18)&&n(b,l>0?"chevR":"chevL",-l,b)}else for(const d of[-15,0,15])n(e+d,l>0?"chevR":"chevL",-l,e);h=e}}let u=0,f=0;for(let e=a.site+240;e<a.clearing;e+=3){const c=Math.floor(e%surfacePeriod*surfaceHeight/surfacePeriod)*surfaceWidth;for(let s=surfaceWidth/2;s<surfaceWidth*.8;s+=2){const l=surfacePixels[(c+s)*4];l>u&&r(e-165,54)&&(u=l,f=e)}}u>110&&n(f-165,"ice",1,f);const M={phase,boards:o,clear:t};return signPlans.set(a,M),M}function signFace(a){const m=a==="exit"||a.startsWith("gas"),o=a.startsWith("chev"),t=m?700:o?600:834.116,n=m?1050:o?600:734.423,i=surface(Math.round(t),Math.round(n)),y="#e31e24",r="#f6f7f1",x="#0c1015";function h(g,u){i.fillStyle=u,i.fill(new Path2D(g),"evenodd")}if(i.fillStyle=r,i.fillRect(0,0,t,n),m)i.save(),i.translate(0,-2.362183),h(signPaths.blue,"#085cc6"),h(signPaths.hose,x),i.restore(),h(signPaths.pump,x),a==="exit"?h("M137 858H413V791L568 886L413 981V914H137Z",r):(i.font="bold 176px Arial",i.fillStyle=r,i.textAlign="center",i.fillText(a.slice(3)+" \u043C",350,948,524));else if(o)i.fillStyle=y,i.fillRect(10,10,t-20,n-20),a==="chevL"&&(i.translate(t,0),i.scale(-1,1)),h("M42 10H302L558 300L302 590H42L298 300Z",r);else if(h(signPaths.rim,y),a==="ice")for(const g of signPaths.skid)h(g,x);else a==="right"&&(i.translate(t,0),i.scale(-1,1)),h(signPaths.bends,x);const p=tex(i);return p.anisotropy=8,p}function signGeometry(a){const m=a.startsWith("chev"),o=a==="exit"||a.startsWith("gas"),t=m?.68:o?.9:1.1,n=m?t:o?t*1.5:t*.8805,i=m?1.06:1.56,y=[],r=[],x=[],h=[],p=new T.Vector3;function g(c,s,l,v,w){const d=c.attributes;for(let b=0;b<(c.index?.count??d.position.count);b++){const P=c.index?c.index.getX(b):b;p.fromBufferAttribute(d.position,P),y.push(s+p.x,l+p.y,v+p.z),x.push(.5+p.x/t,p.y/n),p.fromBufferAttribute(d.normal,P),r.push(p.x,p.y,p.z),h.push(w===1&&p.z<.99?0:w)}}const u=new T.Shape,f=.047;o||m?(u.moveTo(-t/2+f,0),u.lineTo(t/2-f,0),u.quadraticCurveTo(t/2,0,t/2,f),u.lineTo(t/2,n-f),u.quadraticCurveTo(t/2,n,t/2-f,n),u.lineTo(-t/2+f,n),u.quadraticCurveTo(-t/2,n,-t/2,n-f),u.lineTo(-t/2,f),u.quadraticCurveTo(-t/2,0,-t/2+f,0)):(u.absarc(-t/2+f,f,f,Math.PI*5/6,Math.PI*1.5,!1),u.absarc(t/2-f,f,f,-Math.PI/2,Math.PI/6,!1),u.absarc(0,n-f,f,Math.PI/6,Math.PI*5/6,!1),u.closePath()),g(new T.ExtrudeGeometry(u,{depth:.027,bevelEnabled:!0,bevelSegments:2,bevelSize:.005,bevelThickness:.004,curveSegments:5}),0,i,.065,1);const M=i+n*(m||o?.93:.72);g(new T.CylinderGeometry(.038,.041,M+.17,12),0,(M-.17)/2,0,0),g(new T.CylinderGeometry(.042,.041,.019,12),0,M,0,2);for(const c of[.16,m||o?.82:.55]){const s=i+c*n,l=t*(m||o?.84:(1-c)*.8);g(new T.BoxGeometry(l,.048,.025),0,s,.048,0),g(new T.BoxGeometry(.106,.028,.095),0,s,-.002,0);for(const v of[-1,1]){const w=new T.CylinderGeometry(.01,.012,.008,8).rotateX(Math.PI/2);g(w,v*l*.42,s,.099,0)}}(o||m)&&g(new T.BoxGeometry(t-.07,.023,.052),0,i+n+.009,.08,2);const e=new T.BufferGeometry;for(const[c,s,l]of[["position",y,3],["normal",r,3],["uv",x,2],["part",h,1]])e.setAttribute(c,new T.Float32BufferAttribute(s,l));return e}const roadSigns=(()=>{const a=new Map;function m(o){const t=signGeometry(o),n=16,i=new T.InstancedBufferAttribute(new Float32Array(n),1);t.setAttribute("visibility",i.setUsage(T.DynamicDrawUsage));const y=new T.ShaderMaterial({...horizonBlend,uniforms:{...beamUniforms,lights:uniforms.lights,lampPower:uniforms.lampPower,sheet:{value:signFace(o)},grain:{value:noise}},vertexShader:`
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
     vec3 light=vec3(.063,.082,.126)+.52*beam+solFill*solData.x;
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
    }`}),r=new T.InstancedMesh(t,y,n);return r.count=0,r.frustumCulled=!1,r.renderOrder=1,scene.add(r),batches.push(r),a.set(o,r),r}return{models:a,place(o,t,n,i,y,r,x){const h=a.get(o)||m(o),p=heading(r-9);dummy.position.set(n,i,y),dummy.scale.setScalar(1),dummy.rotation.set(0,yaw-p-.079*x,.011*sin(r*9.41)),dummy.updateMatrix(),h.geometry.attributes.visibility.setX(h.count,t),h.setMatrixAt(h.count++,dummy.matrix)}}})();
