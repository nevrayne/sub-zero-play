const signPlans=new WeakMap;function signPlan(a){const p=signPlans.get(a);if(p&&p.phase===phase)return p;const o=new Map,e=new Map;function s(t,u,n=1,f=0){const v=3*Math.round(t/3);if(v<a.start||v>=a.end||o.has(v))return;const x=n*(laneWidth+(u==="exit"?2.6:1.52));o.set(v,{kind:u,x,s:t,target:f});for(let d=v-9;d<=v+3;d+=3)e.set(d,n)}function i(t,u){let n=t-u;const f=n-firstLamp-2*lampSpacing*Math.round((n-firstLamp)/(2*lampSpacing));abs(f)<8&&(n+=(f<0?-8:8)-f),s(n,"gas"+u,1,t)}const y=winterBlock(a.end).station;Number.isFinite(y)&&i(y,500),Number.isFinite(a.station)&&(i(a.station,150),s(a.station-36,"exit",1,a.station));function l(t,u){if(abs(t-a.station)<60)return!1;const n=Math.round((t-firstLamp)/(2*lampSpacing));if(abs(t-firstLamp-2*n*lampSpacing)<8&&lampAt(firstLamp+2*n*lampSpacing))return!1;for(const f of o.values())if(abs(f.s-t)<u)return!1;return!0}let w=!1,m=-1/0;const h=a.turns,g=t=>heading(t+9)-heading(t-9);for(let t=3*Math.ceil(h.start/3);t<h.end;t+=3){const u=g(t),n=abs(u),f=Math.sign(u);if(n<.1||n<abs(g(t-3))||n<=abs(g(t+3)))continue;const v=a.edge.hairpins&&n>.17,x=v?t-(a.edge.hairpins.span*.5-16):t;if(!w||v){for(const d of[180,150,210])if(l(x-d,48)){s(x-d,f>0?"right":"left",1,x),w=!0;break}}if(!(n<.147||t-m<65||!l(t,48))){if(v)for(let d=-84;d<=84;d+=28){const b=t+d;l(b,18)&&s(b,f>0?"chevR":"chevL",-f,b)}else for(const d of[-15,0,15])s(t+d,f>0?"chevR":"chevL",-f,t);m=t}}let r=0,c=0;for(let t=a.site+240;t<a.clearing;t+=3){const u=Math.floor(t%surfacePeriod*surfaceHeight/surfacePeriod)*surfaceWidth;for(let n=surfaceWidth/2;n<surfaceWidth*.8;n+=2){const f=surfacePixels[(u+n)*4];f>r&&l(t-165,54)&&(r=f,c=t)}}r>110&&s(c-165,"ice",1,c);const M={phase,boards:o,clear:e};return signPlans.set(a,M),M}function signFace(a){const p=a==="exit"||a.startsWith("gas"),o=a.startsWith("chev"),e=p?700:o?600:834.116,s=p?1050:o?600:734.423,i=surface(Math.round(e),Math.round(s)),y="#e31e24",l="#f6f7f1",w="#0c1015";function m(r,c){i.fillStyle=c,i.fill(new Path2D(r),"evenodd")}if(i.fillStyle=l,i.fillRect(0,0,e,s),p)i.save(),i.translate(0,-2.362183),m(signPaths.blue,"#085cc6"),m(signPaths.hose,w),i.restore(),m(signPaths.pump,w),a==="exit"?m("M137 858H413V791L568 886L413 981V914H137Z",l):gridText(i,a.slice(3)+" \u041C",96,806,508,140,l);else if(o){i.fillStyle=y,i.fillRect(10,10,e-20,s-20),a==="chevL"&&(i.translate(e,0),i.scale(-1,1)),i.fillStyle=l;for(let r=0;r<15;r++)i.fillRect(48+34*(7-abs(7-r)),15+r*38,252,38)}else if(m(signPaths.rim,y),a==="ice")for(const r of signPaths.skid)m(r,w);else a==="right"&&(i.translate(e,0),i.scale(-1,1)),m(signPaths.bends,w);const h=surface(64,Math.round(64*s/e));h.drawImage(i.canvas,0,0,64,h.canvas.height);const g=tex(h);return g.magFilter=T.NearestFilter,g.anisotropy=2,g}function signGeometry(a){const p=a.startsWith("chev"),o=a==="exit"||a.startsWith("gas"),e=p?.68:o?.9:1.1,s=p?e:o?e*1.5:e*.8805,i=p?1.06:1.56,y=[],l=[],w=[],m=[],h=new T.Vector3;function g(u,n,f,v,x){const d=u.attributes;for(let b=0;b<(u.index?.count??d.position.count);b++){const P=u.index?u.index.getX(b):b;h.fromBufferAttribute(d.position,P),y.push(n+h.x,f+h.y,v+h.z),w.push(.5+h.x/e,h.y/s),h.fromBufferAttribute(d.normal,P),l.push(h.x,h.y,h.z),m.push(x===1&&h.z<.99?0:x)}}const r=new T.Shape,c=.047;o||p?(r.moveTo(-e/2+c,0),r.lineTo(e/2-c,0),r.quadraticCurveTo(e/2,0,e/2,c),r.lineTo(e/2,s-c),r.quadraticCurveTo(e/2,s,e/2-c,s),r.lineTo(-e/2+c,s),r.quadraticCurveTo(-e/2,s,-e/2,s-c),r.lineTo(-e/2,c),r.quadraticCurveTo(-e/2,0,-e/2+c,0)):(r.absarc(-e/2+c,c,c,Math.PI*5/6,Math.PI*1.5,!1),r.absarc(e/2-c,c,c,-Math.PI/2,Math.PI/6,!1),r.absarc(0,s-c,c,Math.PI/6,Math.PI*5/6,!1),r.closePath()),g(new T.ExtrudeGeometry(r,{depth:.027,bevelEnabled:!0,bevelSegments:2,bevelSize:.005,bevelThickness:.004,curveSegments:5}),0,i,.065,1);const M=i+s*(p||o?.93:.72);g(new T.CylinderGeometry(.038,.041,M+.17,12),0,(M-.17)/2,0,0),g(new T.CylinderGeometry(.042,.041,.019,12),0,M,0,2);for(const u of[.16,p||o?.82:.55]){const n=i+u*s,f=e*(p||o?.84:(1-u)*.8);g(new T.BoxGeometry(f,.048,.025),0,n,.048,0),g(new T.BoxGeometry(.106,.028,.095),0,n,-.002,0);for(const v of[-1,1]){const x=new T.CylinderGeometry(.01,.012,.008,8).rotateX(Math.PI/2);g(x,v*f*.42,n,.099,0)}}(o||p)&&g(new T.BoxGeometry(e-.07,.023,.052),0,i+s+.009,.08,2);const t=new T.BufferGeometry;for(const[u,n,f]of[["position",y,3],["normal",l,3],["uv",w,2],["part",m,1]])t.setAttribute(u,new T.Float32BufferAttribute(n,f));return t}const roadSigns=(()=>{const a=new Map;function p(o){const e=signGeometry(o),s=16,i=new T.InstancedBufferAttribute(new Float32Array(s),1);e.setAttribute("visibility",i.setUsage(T.DynamicDrawUsage));const y=new T.ShaderMaterial({...horizonBlend,uniforms:{...beamUniforms,lights:uniforms.lights,lampPower:uniforms.lampPower,sheet:{value:signFace(o)},grain:{value:noise}},vertexShader:`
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
    }`}),l=new T.InstancedMesh(e,y,s);return l.count=0,l.frustumCulled=!1,l.renderOrder=1,scene.add(l),batches.push(l),a.set(o,l),l}return{models:a,place(o,e,s,i,y,l,w){const m=a.get(o)||p(o),h=heading(l-9);dummy.position.set(s,i,y),dummy.scale.setScalar(1),dummy.rotation.set(0,yaw-h-.079*w,.011*sin(l*9.41)),dummy.updateMatrix(),m.geometry.attributes.visibility.setX(m.count,e),m.setMatrixAt(m.count++,dummy.matrix)}}})();
