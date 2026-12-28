function villageCarSnow(F){const{vehicle:w,weather:v,hood:k,foot:Z}=F,j=w.getObjectByName("bonnet"),s=carSnowBed(w,!1),J=cos(w.rotation.y),U=sin(w.rotation.y),L=w.position,Y={},V={};let m=rng(7319,V);const f=[],z=Array.from({length:32},()=>({mass:0,limit:.003+.045*m()**2})),B=new T.IcosahedronGeometry(1,1),M=B.attributes.position;for(let n=0;n<M.count;n++){const e=M.getX(n),o=M.getY(n),t=M.getZ(n),a=.98+.25*sin(8*e-5*o)*cos(7*t+4*o)+.12*sin(5*e+9*t);M.setXYZ(n,e*a,o*a,t*a)}const u=new T.InstancedMesh(B,new T.MeshPhongMaterial({color:14280436,shininess:12}),128);u.name="snow_falling",u.count=0,u.frustumCulled=!1,u.receiveShadow=!0,w.add(u);const q=new T.Matrix4,E=new T.Vector3,G=new T.Vector3,H=new T.Quaternion,y=F.idle.cabin;let P=0,g=0,A=0;const r={initial:0,snow:0,water:0,j:0,chunks:0,chunkJ:0};function I(n,e,o,t,a){if(!t||!s.lid[n])return;const p=s.x(n),c=z[clamp(Math.floor(16+p*21),0,31)],l=e*enthalpy.snow(a);r.chunks+=e,r.chunkJ+=l,c.j=(c.j||0)+l,c.mass+=e,c.k=n,c.speed=o,c.last=P,c.mass>=c.limit&&N(c,t)}function N(n,e){const{mass:o,k:t,speed:a}=n,p=s.x(t),c=n.j||0;n.j=n.mass=0,n.limit=.003+.045*m()**2;const l=s.y[t]-j.position.y,i=s.z(t)-j.position.z,b=cos(e),d=sin(e),_={x:p,j:c,y:j.position.y+l*b+i*d,z:j.position.z-l*d+i*b,vx:(m()-.5)*.68,vy:-a*d,vz:-a*b-.22,kg:o,radius:Math.cbrt(o/(4.19*215)),spin:m()*6,turn:2+6*m(),length:1.28+.86*m(),height:.32+.38*m(),yaw:m()*3};f.push(_)}const h=v.carSnow=carSnow(s,I),W=snowSkin(h,w,j),D=new Uint8Array(4*s.n),S=new T.DataTexture(D,s.W,s.H);S.magFilter=S.minFilter=T.LinearFilter,S.needsUpdate=!0;const O=new Set;w.traverse(n=>{const e=n.material;if(!e?.defines?.SZ_YARD||O.has(e)||!(e.defines.SZ_GLASS||e.defines.SZ_ENAMEL))return;O.add(e);const o=e.onBeforeCompile;e.onBeforeCompile=(t,a)=>{o.call(e,t,a),t.uniforms.meltFilm={value:S},t.uniforms.bedUV={value:new T.Vector4(1/(s.step*s.W),1/(s.step*s.H),.5,120.5/s.H)},t.fragmentShader=`uniform sampler2D meltFilm;uniform vec4 bedUV;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
     vec4 coating=texture2D(meltFilm,panelPoint.xz*bedUV.xy+bedUV.zw);
     vec2 phase=coating.rg;
     phase*=smoothstep(.05,.4,n.y);
     #ifdef USE_ENVMAP
      outgoingLight=mix(outgoingLight,outgoingLight*.63+reflection*reflection*.25,phase.x);
     #endif
     outgoingLight=mix(outgoingLight,outgoingLight*.74+vec3(.041,.062,.088)*grain.r,phase.y);
     #ifdef SZ_GLASS
      diffuseColor.a+=.32*phase.y;
      bool sideFilm=abs(paneLocal.z)<.86&&abs(paneLocal.x)>.64;
      float mass=8.*coating.b;
     #else
      bool sideFilm=abs(panelPoint.x)>.635&&abs(panelPoint.z)<1.19&&panelPoint.y>.953&&panelPoint.y<1.36;
      float mass=8.*coating.a*clamp(n.y,.04,.47);
     #endif
     if(sideFilm&&mass>0.){
       // Distance along the pane, independent of which door faces the wind.
       vec2 st=vec2(panelPoint.z,1.044*panelPoint.y)+sign(panelPoint.x)*.37;
       float drift=texture2D(patina,st*.032).r;
       float tuft=texture2D(patina,st*.134).r;
       float flake=texture2D(patina,st*.64).r;
       float thickness=mass*(.20+1.18*drift+.70*tuft);
       float cover=smoothstep(.04,.77,thickness+.34*(flake-.5)-.14);
       vec3 snow=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
       snow*=vec3(.85,.9,.95)/max(diffuseColor.rgb,vec3(.001));
       snow*=(.73+.26*flake+.12*tuft)*(1.-.41*phase.x);
       outgoingLight=mix(outgoingLight,snow,cover);
       diffuseColor.a=mix(diffuseColor.a,1.,cover);
     }
     #include <opaque_fragment>`)}});let C=!1;const x=1/120;function Q(){const{flow:n,air:e}=v;if(++P%60===0){const l=.68*v.exposure(L.x,L.z),i=clamp((F.idle.coolant-5)/80,0,1),b=F.idle.engine,d=h.layer.budget,_=d.bonnetJ,ee=d.cabinJ;h.advance(e,.5,l*(n.z*J-n.w*U),l*(n.z*U+n.w*J),0,0,1,i*1450,y.temp,y.fan,y.outlet),b.toBonnet((d.bonnetJ-_)*s.step**2),y.toGlass((d.cabinJ-ee)*s.step**2),C=!0}if(g||k.open){g=clamp(g+(k.open?x:-x)/.88,0,1);const l=1.24*g*g*(3-2*g);h.tip(l,x);for(const i of z)i.mass&&(!g||P-i.last>=10)&&N(i,l)}for(let l=f.length-1;l>=0;l--){const i=f[l];i.vy-=9.81*x,i.x+=i.vx*x,i.y+=i.vy*x,i.z+=i.vz*x,i.spin+=x*i.turn;const b=L.x+J*i.x+U*i.z,d=L.z-U*i.x+J*i.z;i.y+L.y>Z.read(b,d,Y).y+i.radius*.5||(Z.land(b,d,i.kg/260),v.discharge(i.kg,0,i.j||0),A+=i.kg,f[l]=f[f.length-1],f.pop())}const o=h.layer.budget,t=s.step**2,a=o.shed*t-r.chunks,p=o.runoff*t,c=(o.drainJ+o.shedJ)*t-r.chunkJ;(a!==r.snow||p!==r.water)&&(v.discharge(a-r.snow,p-r.water,c-r.j),r.snow=a,r.water=p,r.j=c)}function X(){let n=0,e=0;for(const o of f)n+=o.kg,e+=o.j||0;for(const o of z)n+=o.mass,e+=o.j||0;return{kg:n,j:e,initial:r.initial}}function R(){if(W(),C){const{water:n,ice:e,depth:o}=h.layer;for(const t of s.active)D[4*t]=min(255,n[t]*7e3),D[4*t+1]=min(255,e[t]*1500),s.sidePane(t)?D[4*t+2]=min(255,o[t]*.28735*255/8):s.glass[t]||(D[4*t+3]=min(255,o[t]*255/8));S.needsUpdate=!0,C=!1}u.count=min(f.length,u.instanceMatrix.count);for(let n=0;n<u.count;n++){const e=f[n],o=e.radius;E.set(e.x,e.y,e.z),G.set(o*e.length,o*e.height,o/(e.length*e.height));const t=sin(e.spin),a=cos(e.spin),p=sin(e.yaw),c=cos(e.yaw);H.set(t*c,a*p,-t*p,a*c),u.setMatrixAt(n,q.compose(E,H,G))}u.count&&(u.instanceMatrix.needsUpdate=!0)}function K(){return{ticks:P,cabin:y.temp,climate:y.save(),fallen:A,travel:g,sent:r,open:k.open,balls:f,bins:z,pack:h.save(),randomState:V.seed()}}function $(n){({ticks:P,fallen:A,travel:g}=n),Object.assign(r,n.sent),h.restore(n.pack),C=!0,y.restore(n,h.layer.budget.cabinJ*s.step**2),m=rng(n.randomState,V);for(let e=0;e<z.length;e++)Object.assign(z[e],n.bins[e]);for(const e of n.balls)f.push(e);n.sent||(r.initial=X().kg),(g||n.open)&&(k.toggle(),k.advance(g*.88,!1),n.open||k.toggle())}return v.vehicle={inFlight:X,save:K,restore:$,advance:Q,draw:R,film:S,get fallen(){return A}}}
