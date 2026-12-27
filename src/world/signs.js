const signPlans=new WeakMap;function signPlan(a){const m=signPlans.get(a);if(m&&m.phase===phase)return m;const o=new Map,e=new Map;function s(t,u,n=1,c=0){const v=3*Math.round(t/3);if(v<a.start||v>=a.end||o.has(v))return;const x=n*(laneWidth+(u==="exit"?2.6:1.52));o.set(v,{kind:u,x,s:t,target:c});for(let d=v-9;d<=v+3;d+=3)e.set(d,n)}function i(t,u){let n=t-u;const c=n-firstLamp-2*lampSpacing*Math.round((n-firstLamp)/(2*lampSpacing));abs(c)<8&&(n+=(c<0?-8:8)-c),s(n,"gas"+u,1,t)}const y=winterBlock(a.end).station;Number.isFinite(y)&&i(y,500),Number.isFinite(a.station)&&(i(a.station,150),s(a.station-36,"exit",1,a.station));function r(t,u){if(abs(t-a.station)<60)return!1;const n=Math.round((t-firstLamp)/(2*lampSpacing));if(abs(t-firstLamp-2*n*lampSpacing)<8&&lampAt(firstLamp+2*n*lampSpacing))return!1;for(const c of o.values())if(abs(c.s-t)<u)return!1;return!0}let w=!1,p=-1/0;const f=a.turns,g=t=>heading(t+9)-heading(t-9);for(let t=3*Math.ceil(f.start/3);t<f.end;t+=3){const u=g(t),n=abs(u),c=Math.sign(u);if(n<.1||n<abs(g(t-3))||n<=abs(g(t+3)))continue;const v=a.edge.hairpins&&n>.17,x=v?t-(a.edge.hairpins.span*.5-16):t;if(!w||v){for(const d of[180,150,210])if(r(x-d,48)){s(x-d,c>0?"right":"left",1,x),w=!0;break}}if(!(n<.147||t-p<65||!r(t,48))){if(v)for(let d=-84;d<=84;d+=28){const b=t+d;r(b,18)&&s(b,c>0?"chevR":"chevL",-c,b)}else for(const d of[-15,0,15])s(t+d,c>0?"chevR":"chevL",-c,t);p=t}}let h=0,l=0;for(let t=a.site+240;t<a.clearing;t+=3){const u=Math.floor(t%surfacePeriod*surfaceHeight/surfacePeriod)*surfaceWidth;for(let n=surfaceWidth/2;n<surfaceWidth*.8;n+=2){const c=surfacePixels[(u+n)*4];c>h&&r(t-165,54)&&(h=c,l=t)}}h>110&&s(l-165,"ice",1,l);const M={phase,boards:o,clear:e};return signPlans.set(a,M),M}function signFace(a){const m=a==="exit"||a.startsWith("gas"),o=a.startsWith("chev"),e=m?700:o?600:834.116,s=m?1050:o?600:734.423,i=surface(Math.round(e),Math.round(s)),y="#e31e24",r="#f6f7f1",w="#0c1015";function p(h,l){i.fillStyle=l,i.fill(new Path2D(h),"evenodd")}if(i.fillStyle=r,i.fillRect(0,0,e,s),m)i.save(),i.translate(0,-2.362183),p(signPaths.blue,"#085cc6"),p(signPaths.hose,w),i.restore(),p(signPaths.pump,w),a==="exit"?p("M137 858H413V791L568 886L413 981V914H137Z",r):(i.font="bold 176px Arial",i.fillStyle=r,i.textAlign="center",i.fillText(a.slice(3)+" \u043C",350,948,524));else if(o)i.fillStyle=y,i.fillRect(10,10,e-20,s-20),a==="chevL"&&(i.translate(e,0),i.scale(-1,1)),p("M42 10H302L558 300L302 590H42L298 300Z",r);else if(p(signPaths.rim,y),a==="ice")for(const h of signPaths.skid)p(h,w);else a==="right"&&(i.translate(e,0),i.scale(-1,1)),p(signPaths.bends,w);const f=surface(384,Math.round(384*s/e));f.imageSmoothingQuality="high",f.drawImage(i.canvas,0,0,f.canvas.width,f.canvas.height);const g=tex(f);return g.anisotropy=4,g}function signGeometry(a){const m=a.startsWith("chev"),o=a==="exit"||a.startsWith("gas"),e=m?.68:o?.9:1.1,s=m?e:o?e*1.5:e*.8805,i=m?1.06:1.56,y=[],r=[],w=[],p=[],f=new T.Vector3;function g(u,n,c,v,x){const d=u.attributes;for(let b=0;b<(u.index?.count??d.position.count);b++){const P=u.index?u.index.getX(b):b;f.fromBufferAttribute(d.position,P),y.push(n+f.x,c+f.y,v+f.z),w.push(.5+f.x/e,f.y/s),f.fromBufferAttribute(d.normal,P),r.push(f.x,f.y,f.z),p.push(x===1&&f.z<.99?0:x)}}const h=new T.Shape,l=.047;o||m?(h.moveTo(-e/2+l,0),h.lineTo(e/2-l,0),h.quadraticCurveTo(e/2,0,e/2,l),h.lineTo(e/2,s-l),h.quadraticCurveTo(e/2,s,e/2-l,s),h.lineTo(-e/2+l,s),h.quadraticCurveTo(-e/2,s,-e/2,s-l),h.lineTo(-e/2,l),h.quadraticCurveTo(-e/2,0,-e/2+l,0)):(h.absarc(-e/2+l,l,l,Math.PI*5/6,Math.PI*1.5,!1),h.absarc(e/2-l,l,l,-Math.PI/2,Math.PI/6,!1),h.absarc(0,s-l,l,Math.PI/6,Math.PI*5/6,!1),h.closePath()),g(new T.ExtrudeGeometry(h,{depth:.027,bevelEnabled:!0,bevelSegments:2,bevelSize:.005,bevelThickness:.004,curveSegments:5}),0,i,.065,1);const M=i+s*(m||o?.93:.72);g(new T.CylinderGeometry(.038,.041,M+.17,12),0,(M-.17)/2,0,0),g(new T.CylinderGeometry(.042,.041,.019,12),0,M,0,2);for(const u of[.16,m||o?.82:.55]){const n=i+u*s,c=e*(m||o?.84:(1-u)*.8);g(new T.BoxGeometry(c,.048,.025),0,n,.048,0),g(new T.BoxGeometry(.106,.028,.095),0,n,-.002,0);for(const v of[-1,1]){const x=new T.CylinderGeometry(.01,.012,.008,8).rotateX(Math.PI/2);g(x,v*c*.42,n,.099,0)}}(o||m)&&g(new T.BoxGeometry(e-.07,.023,.052),0,i+s+.009,.08,2);const t=new T.BufferGeometry;for(const[u,n,c]of[["position",y,3],["normal",r,3],["uv",w,2],["part",p,1]])t.setAttribute(u,new T.Float32BufferAttribute(n,c));return t}const roadSigns=(()=>{const a=new Map;function m(o){const e=signGeometry(o),s=16,i=new T.InstancedBufferAttribute(new Float32Array(s),1);e.setAttribute("visibility",i.setUsage(T.DynamicDrawUsage));const y=new T.ShaderMaterial({...horizonBlend,uniforms:{...beamUniforms,lights:uniforms.lights,lampPower:uniforms.lampPower,sheet:{value:signFace(o)},grain:{value:noise}},vertexShader:`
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
    }`}),r=new T.InstancedMesh(e,y,s);return r.count=0,r.frustumCulled=!1,r.renderOrder=1,scene.add(r),batches.push(r),a.set(o,r),r}return{models:a,place(o,e,s,i,y,r,w){const p=a.get(o)||m(o),f=heading(r-9);dummy.position.set(s,i,y),dummy.scale.setScalar(1),dummy.rotation.set(0,yaw-f-.079*w,.011*sin(r*9.41)),dummy.updateMatrix(),p.geometry.attributes.visibility.setX(p.count,e),p.setMatrixAt(p.count++,dummy.matrix)}}})();
