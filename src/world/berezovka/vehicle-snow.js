function villageCarSnow(V){const{vehicle:w,weather:v,hood:z,foot:B}=V,j=w.getObjectByName("bonnet"),o=carSnowBed(w,!1),P=cos(w.rotation.y),D=sin(w.rotation.y),M=w.position,Y={},Z={};let h=rng(7319,Z);const f=[],S=Array.from({length:32},()=>({mass:0,limit:.003+.045*h()**2})),q=new T.IcosahedronGeometry(1,1),U=q.attributes.position;for(let n=0;n<U.count;n++){const e=U.getX(n),s=U.getY(n),t=U.getZ(n),a=.98+.25*sin(8*e-5*s)*cos(7*t+4*s)+.12*sin(5*e+9*t);U.setXYZ(n,e*a,s*a,t*a)}const d=new T.InstancedMesh(q,new T.MeshPhongMaterial({color:14280436,shininess:12}),128);d.name="snow_falling",d.count=0,d.frustumCulled=!1,d.receiveShadow=!0,w.add(d);const I=new T.Matrix4,E=new T.Vector3,H=new T.Vector3,O=new T.Quaternion,x=V.idle.cabin;let F=0,g=0,J=0;const r={initial:0,snow:0,water:0,j:0,chunks:0,chunkJ:0};function Q(n,e,s,t,a){if(!t||!o.lid[n])return;const u=o.x(n),c=S[clamp(Math.floor(16+u*21),0,31)],l=e*enthalpy.snow(a);r.chunks+=e,r.chunkJ+=l,c.j=(c.j||0)+l,c.mass+=e,c.k=n,c.speed=s,c.last=F,c.mass>=c.limit&&X(c,t)}function X(n,e){const{mass:s,k:t,speed:a}=n,u=o.x(t),c=n.j||0;n.j=n.mass=0,n.limit=.003+.045*h()**2;const l=o.y[t]-j.position.y,i=o.z(t)-j.position.z,b=cos(e),p=sin(e),G={x:u,j:c,y:j.position.y+l*b+i*p,z:j.position.z-l*p+i*b,vx:(h()-.5)*.68,vy:-a*p,vz:-a*b-.22,kg:s,radius:Math.cbrt(s/(4.19*215)),spin:h()*6,turn:2+6*h(),length:1.28+.86*h(),height:.32+.38*h(),yaw:h()*3};f.push(G)}const m=v.carSnow=carSnow(o,Q),K=snowSkin(m,w,j),N=new Uint8Array(2*o.n),_={},k=new T.DataTexture(N,o.W,o.H,T.RGFormat);k.magFilter=k.minFilter=T.LinearFilter,k.needsUpdate=!0;const A=new Uint8Array(4*o.n),L=new T.DataTexture(A,o.W,o.H);L.magFilter=L.minFilter=T.LinearFilter,L.needsUpdate=!0;const R=new Set;w.traverse(n=>{const e=n.material;if(!e?.defines?.SZ_YARD||R.has(e)||!(e.defines.SZ_GLASS||e.defines.SZ_ENAMEL))return;R.add(e);const s=e.onBeforeCompile;e.onBeforeCompile=(t,a)=>{s.call(e,t,a),t.uniforms.snowSizes={value:k},t.uniforms.meltFilm={value:L},t.uniforms.bedUV={value:new T.Vector4(1/(o.step*o.W),1/(o.step*o.H),.5,120.5/o.H)},t.fragmentShader=snowGrainGLSL+`uniform sampler2D meltFilm,snowSizes;uniform vec4 bedUV;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
     vec2 filmUV=panelPoint.xz*bedUV.xy+bedUV.zw;
     vec4 coating=texture2D(meltFilm,filmUV);
     vec2 phase=coating.rg;
     phase*=smoothstep(.05,.4,n.y);
     #ifdef USE_ENVMAP
      outgoingLight=mix(outgoingLight,outgoingLight*.63+reflection*reflection*.25,phase.x);
     #endif
     outgoingLight=mix(outgoingLight,outgoingLight*.74+vec3(.041,.062,.088)*grain.r,phase.y);
     #ifdef SZ_GLASS
      diffuseColor.a+=.32*phase.y;
      bool sideFilm=abs(paneLocal.z)<.86&&abs(paneLocal.x)>.64;
      float tau=8.*coating.b;
      float diameter=.255*texture2D(snowSizes,filmUV).r;
     #else
      bool sideFilm=abs(panelPoint.x)>.635&&abs(panelPoint.z)<1.19&&panelPoint.y>.953&&panelPoint.y<1.36;
      float tau=8.*coating.a;
      float diameter=.255*texture2D(snowSizes,filmUV).g;
     #endif
     if(sideFilm&&tau>0.){
       // Distance along the pane, independent of which door faces the wind.
       vec2 st=vec2(panelPoint.z,1.044*panelPoint.y)+sign(panelPoint.x)*.37;
       vec2 facet=snowFacet(patina,st*1000.,diameter);
       float cover=1.-exp(-tau/max(.001,abs(dot(n,eyeRay))));
       vec3 snow=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
       snow*=vec3(.85,.9,.95)/max(diffuseColor.rgb,vec3(.001));
       snow*=1.+facet.y;
       outgoingLight=mix(outgoingLight,snow,cover);
       diffuseColor.a=mix(diffuseColor.a,1.,cover);
     }
     #include <opaque_fragment>`)}});let C=!1;const y=1/120;function $(){const{flow:n,air:e}=v;if(++F%60===0){const l=.68*v.exposure(M.x,M.z),i=clamp((V.idle.coolant-5)/80,0,1),b=V.idle.engine,p=m.layer.budget,G=p.bonnetJ,oe=p.cabinJ;m.advance(e,.5,l*(n.z*P-n.w*D),l*(n.z*D+n.w*P),0,0,1,i*1450,x.temp,x.fan,x.outlet),b.toBonnet((p.bonnetJ-G)*o.step**2),x.toGlass((p.cabinJ-oe)*o.step**2),C=!0}if(g||z.open){g=clamp(g+(z.open?y:-y)/.88,0,1);const l=1.24*g*g*(3-2*g);m.tip(l,y);for(const i of S)i.mass&&(!g||F-i.last>=10)&&X(i,l)}for(let l=f.length-1;l>=0;l--){const i=f[l];i.vy-=9.81*y,i.x+=i.vx*y,i.y+=i.vy*y,i.z+=i.vz*y,i.spin+=y*i.turn;const b=M.x+P*i.x+D*i.z,p=M.z-D*i.x+P*i.z;i.y+M.y>B.read(b,p,Y).y+i.radius*.5||(B.land(b,p,i.kg/260),v.discharge(i.kg,0,i.j||0),J+=i.kg,f[l]=f[f.length-1],f.pop())}const s=m.layer.budget,t=o.step**2,a=s.shed*t-r.chunks,u=s.runoff*t,c=(s.drainJ+s.shedJ)*t-r.chunkJ;(a!==r.snow||u!==r.water)&&(v.discharge(a-r.snow,u-r.water,c-r.j),r.snow=a,r.water=u,r.j=c)}function W(){let n=0,e=0;for(const s of f)n+=s.kg,e+=s.j||0;for(const s of S)n+=s.mass,e+=s.j||0;return{kg:n,j:e,initial:r.initial}}function ee(){if(K(),C){const{water:n,ice:e,depth:s}=m.layer;for(const t of o.active){A[4*t]=min(255,n[t]*7e3),A[4*t+1]=min(255,e[t]*1500);const a=o.sidePane(t);if(!a&&(o.glass[t]||o.y[t]<.953||o.y[t]>1.36||Math.abs(o.x(t))<.635||Math.abs(o.z(t))>1.19))continue;const u=a?.3/Math.sqrt(1.09):1/Math.sqrt(1+o.slopeX[t]**2+o.slopeZ[t]**2);particleOptics.layer(_,m.layer.solid[t],s[t],n[t],u);const c=a?0:1;A[4*t+2+c]=min(255,Math.round(_.tau*255/8)),N[2*t+c]=min(255,Math.round(_.diameter*1e3))}k.needsUpdate=L.needsUpdate=!0,C=!1}d.count=min(f.length,d.instanceMatrix.count);for(let n=0;n<d.count;n++){const e=f[n],s=e.radius;E.set(e.x,e.y,e.z),H.set(s*e.length,s*e.height,s/(e.length*e.height));const t=sin(e.spin),a=cos(e.spin),u=sin(e.yaw),c=cos(e.yaw);O.set(t*c,a*u,-t*u,a*c),d.setMatrixAt(n,I.compose(E,O,H))}d.count&&(d.instanceMatrix.needsUpdate=!0)}function ne(){return{ticks:F,cabin:x.temp,climate:x.save(),fallen:J,travel:g,sent:r,open:z.open,balls:f,bins:S,pack:m.save(),randomState:Z.seed()}}function te(n){({ticks:F,fallen:J,travel:g}=n),Object.assign(r,n.sent),m.restore(n.pack),C=!0,x.restore(n,m.layer.budget.cabinJ*o.step**2),h=rng(n.randomState,Z);for(let e=0;e<S.length;e++)Object.assign(S[e],n.bins[e]);for(const e of n.balls)f.push(e);n.sent||(r.initial=W().kg),(g||n.open)&&(z.toggle(),z.advance(g*.88,!1),n.open||z.toggle())}return v.vehicle={inFlight:W,save:ne,restore:te,advance:$,draw:ee,film:L,sizes:k,get fallen(){return J}}}
