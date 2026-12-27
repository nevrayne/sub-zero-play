function createMirror(a,t){const n=a.position,p=seat.clone(),u=new T.Vector3(t<0?-.084:t>0?.08:0,t?-.055:-.051,1).normalize(),r=p.sub(n).normalize().add(u).normalize();a.rotation.set(-Math.asin(r.y),Math.atan2(r.x,r.z),0,"YXZ");const c=t<0?1560:t?1370:1380,s=t?new T.WebGLRenderTarget(384,216):new T.WebGLRenderTarget(640,192),l=new T.PerspectiveCamera(18,s.width/s.height,.05,160);l.userData.mobileMirror=touchDisplay;const e=new T.Matrix4,i=new T.Vector3,h=new T.Vector3,g=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{reflection:{value:s.texture},mirrorClip:{value:e},wingSnow:{value:t?glassSnow.mirrors[t<0?0:1].texture:null},observer:{value:h},origin:{value:n},axis:{value:r},curvature:{value:1/c},tint:{value:t?new T.Vector3(.84,.9,.95):new T.Vector3(.91,.93,.92)}},vertexShader:`
   varying vec3 point,lateral;
   varying vec2 edgeUV;
   void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    point=p.xyz;
    lateral=modelMatrix[0].xyz;
    edgeUV=uv;
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`
   ${t?mirrorSnowGLSL:""}
   uniform sampler2D reflection;
   uniform vec3 tint;
   uniform mat4 mirrorClip;
   uniform vec3 observer,origin,axis;
   uniform float curvature;
   varying vec3 point,lateral;
   varying vec2 edgeUV;
   void main(){
    // Projection through the actual glass supplies the horizontal reversal.
    vec3 delta=point-origin;
    vec3 slope=delta*curvature;
    ${t?"float shoulder=max(0.,(dot(delta,lateral)-36.)/54.); slope+=lateral*.028*shoulder*shoulder;":""}
    vec3 n=normalize(axis+slope);
    vec4 projected=mirrorClip*vec4(reflect(point-observer,n),0.);
    vec2 uv=.5+.5*projected.xy/projected.w;
    vec2 d=abs(edgeUV-.5);
    float edge=smoothstep(.45,.5,max(d.x,d.y));
    // Fine dust is fixed to the pane. Scatter only bright sources to keep
    // the black level and the silhouette of the reflected car intact.
    vec2 cell=floor(edgeUV*vec2(${t?"330.,190.":"620.,146."}));
    float dust=fract(52.982*fract(dot(cell,vec2(.06711,.005837))));
    vec2 a=vec2(.006,.009),b=vec2(-.005,.011);
    vec3 halo=(texture2D(reflection,uv+a).rgb+texture2D(reflection,uv-a).rgb+
               texture2D(reflection,uv+b).rgb+texture2D(reflection,uv-b).rgb)*.25;
    vec3 image=texture2D(reflection,uv).rgb*tint;
    image+=max(halo-.26,0.)*.095+smoothstep(.978,1.,dust)*(.009+.065*halo);
    ${t?"image=snowyReflection(image,edgeUV);":""}
    gl_FragColor=vec4(image*(1.-.17*edge),1.);
   }`}),m=new T.Vector3,o=new T.Quaternion,f=new T.Vector3(0,1,0),b=new T.Matrix4;function d(v,w){h.copy(v),m.subVectors(n,v);const z=m.length();m.normalize().reflect(r);const y=1/(1/z+2/c);i.copy(n).addScaledVector(m,-y),l.position.copy(i).multiplyScalar(.001).applyQuaternion(w),l.position.y+=1.39,l.near=max(.02,(y-110)*.001);const M=t?55:30,D=t?96:116;l.fov=2*Math.atan(M/y)*180/Math.PI,l.aspect=(D+(t?y*.065:0))/M,l.updateProjectionMatrix(),b.lookAt(i,n,f),l.quaternion.setFromRotationMatrix(b).premultiply(w),e.multiplyMatrices(l.projectionMatrix,b.transpose())}const S=a.rotation.clone();function V(v){a.rotation.x=S.x+v,a.rotation.y=S.y+v*(t||.35),r.set(0,0,1).applyQuaternion(a.quaternion)}const x={side:t,map:s,mount:a,rest:S,cam:l,virtualEye:i,normal:r,radius:c,material:g,align:d,time:-1/0,update:k,vibrate:V};function k(v,w){const z=Math.atan(Math.tan(eye.fov*Math.PI/360)*eye.aspect),y=Math.atan2(eye.position.x-n.x,eye.position.z-n.z);if(abs(y-eye.rotation.y)>z+.15){x.time=-1/0;return}const M=t?[90,34,16][cfg.preset]:[96,48,25][cfg.preset];if(historyValid&&x.time!==-1/0){if(touchDisplay){if(frameId%3!==t+1||v-x.time<[80,56,36][cfg.preset])return}else if(v-x.time<M&&h.distanceToSquared(eye.position)<9&&abs(w.dot(o))>.999995)return}x.time=v,o.copy(w),d(eye.position,w),renderer.setRenderTarget(s),touchDisplay?captureMobileMirror(l):renderer.render(scene,l)}return x}function captureMobileMirror(a){const t=ground.index,n=detailGeo.index,p=ground.drawRange.start,u=ground.drawRange.count,r=detailGeo.drawRange.start,c=detailGeo.drawRange.count,s=detailMesh.material,l=coarseMesh.material;try{ground.setIndex(lightRoad),detailGeo.setIndex(mirrorSnowIndex),detailMesh.material=coarseMesh.material=mirrorSurface;for(const e of mirrorParticles)e.visible=e.mesh.visible,e.mesh.visible=!1;renderer.render(scene,a)}finally{for(const e of mirrorParticles)e.mesh.visible=e.visible;detailMesh.material=s,coarseMesh.material=l,ground.setIndex(t),detailGeo.setIndex(n),ground.setDrawRange(p,u),detailGeo.setDrawRange(r,c)}}function buildRearView(){const a=new T.Group;a.position.set(338,167,-822),interior.add(a);const t=createMirror(a,0);pipe([[338,267,-787],[343,218,-834],[346,182,-852]],11,black),plate(0,0,-28,233,65,21,15,black,a),plate(0,0,-8,225,57,4,12,rubber,a),plate(0,-33,-16,29,6,14,3,graphite,a).rotation.x=.31;const n=plate(0,0,-3,219,52,1,10,t.material,a),{uv:p,position:u}=n.geometry.attributes;for(let r=0;r<p.count;r++)p.setXY(r,u.getX(r)/219+.5,u.getY(r)/52+.5);return t}const levelChassis=new T.Quaternion;function renderMirrors(a){const t=typeof bodyRotation>"u"?levelChassis:bodyRotation;positionReflectedCar(t);const n=renderer.getRenderTarget();rearMirror.update(a,t);for(const p of wings)p.update(a,t);renderer.setRenderTarget(n)}function buildReflectedCar(){const a=new T.Group;scene.add(a),a.scale.setScalar(.001);const t=new T.MeshBasicMaterial({color:new T.Color(.018,.021,.028),side:T.DoubleSide}),n=new T.MeshBasicMaterial({color:new T.Color(.042,.047,.058),side:T.DoubleSide});function p(e){return new T.ShaderMaterial({uniforms:{...signalUniforms,tint:{value:e?new T.Color(.22,.28,.35):bodyPaint.reflected},lamps:{value:lamps},lampPower:{value:lampPower},streetAxes:beamUniforms.streetAxes,snowMap:{value:e}},side:T.DoubleSide,vertexShader:`
   varying vec3 p,n;
   varying vec2 doorUV;
   void main(){
    doorUV=vec2((position.z+847.)/1725.,(position.y-951.)/416.);
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(modelMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:panelSignalsGLSL+streetGLSL+`
   varying vec3 p,n;
   uniform vec3 tint,lamps[9];
   uniform float lampPower[9];
   varying vec2 doorUV;
   uniform sampler2D snowMap;
   void main(){
    vec3 v=normalize(cameraPosition-p),N=faceforward(normalize(n),-v,normalize(n));
    vec3 r=reflect(-v,N);
    float sky=smoothstep(-.05,.25,r.y);
    float grazing=pow(1.-max(0.,dot(N,v)),5.);
    vec3 light=mix(vec3(.048,.067,.095),vec3(.083,.098,.127),sky)*(.62+.52*grazing);
    for(int i=0;i<9;i++){
     if(lampPower[i]<=0.)break;
     vec3 d=lamps[i]-p;
     float f=streetFlux(d,lampPower[i],streetAxes[i]);
     vec3 l=normalize(d);
     float highlight=pow(max(dot(l,r),0.),42.);
     light=sqrt(light*light+streetTint(streetAxes[i])*f*(.22*max(dot(l,N),0.)+.03+.55*highlight));
    }
    vec3 paint=tint*sqrt(light*light+panelSignals(p,N,v));
    // Secondary light reflected by the snow beside the rear quarter.
    vec3 local=signalFrame*p;
    float tail=smoothstep(.72,2.1,local.z)*smoothstep(.52,.82,abs(local.x));
    paint+=tail*(ruby*(.009+.052*signalState.x)+turnLight(signalState.y)*.053);
    ${e?"paint=mix(paint,vec3(.14,.17,.21),texture2D(snowMap,doorUV).r);":""}
    gl_FragColor=vec4(paint,1.);
   }`})}const u=p(null),r=new T.Group,c=new T.Group;a.add(r,c);function s(e,i,...h){const g=[],m=[];for(const[f,b]of h){const d=g.length/3;g.push(...f,...b),d&&m.push(d-2,d-1,d,d-1,d+1,d)}const o=new T.BufferGeometry;o.setAttribute("position",new T.Float32BufferAttribute(g,3)),o.setAttribute("uv",new T.Float32BufferAttribute(new Float32Array(g.length/3*2),2)),o.setIndex(m),o.computeVertexNormals(),part(o,i,0,0,0,e)}for(const e of seven.parked.children)e.material===seven.model.green&&part(e.geometry,u,0,0,0,r).scale.setScalar(1e3);for(const e of[-1,1]){const i=(o,f)=>[e*(746-(f-944)*.237),f,o],h=[-847,21,75,579,702,878],g=[-555,21,75,579,702,878],m=[1315,1367,1367,1359,1283,966];s(r,p(glassSnow.sides[e<0?0:1].texture),...h.map((o,f)=>[i(o,951),i(g[f],m[f])]));for(const o of[48,579])block(e*701,1156,o,24,422,o===48?83:27,t,r).rotation.z=e*.235;block(e*746,945,12,23,20,1748,t,r),block(e*752,952,12,13,6,1748,n,r),block(e*791,627,38,5,574,6,t,r);for(const o of[-94,754])block(e*792,850,o,14,57,154,n,r),block(e*802,850,o,12,48,143,t,r),block(e*808,855,o,12,20,127,n,r);s(r,u,[i(702,1283),i(809,1341)],[i(878,944),i(1235,938)]);for(let o=0;o<5;o++)s(r,t,[i(879-o*9,1008+o*14),i(1090-o*14,1008+o*14)],[i(879-o*9,1016+o*14),i(1090-o*14,1016+o*14)]);s(c,n,[[e*610,1364,792],[e*739,1364,694]],[[e*723,940,1205],[e*800,940,935]])}block(0,908,1100,1480,67,326,t,c),block(0,1390,802,1350,60,158,t,c);const l=new T.ShaderMaterial({uniforms:{rearSnow:{value:glassSnow.rear.texture},signalState:signalUniforms.signalState},transparent:!0,depthWrite:!1,side:T.DoubleSide,vertexShader:`
   varying vec2 pane;
   varying float row;
   void main(){
    float v=(position.y-940.)/424.;
    row=v*11.;
    pane=vec2(.5+position.x/(2.*mix(743.,629.,v)),v);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   uniform sampler2D rearSnow;
   uniform vec4 signalState;
   varying vec2 pane;
   varying float row;
   void main(){
    float width=max(.02,fwidth(row));
    float line=1.-smoothstep(0.,width*.65,abs(fract(row+.5)-.5));
    float snow=texture2D(rearSnow,pane).r;
    vec3 tint=mix(vec3(.028,.023,.019),vec3(.15,.18,.22),smoothstep(.0,.45,snow));
    vec2 rim=min(pane,1.-pane);
    float frit=1.-smoothstep(.012,.026,min(rim.x*2.7,rim.y));
    float brake=signalState.x*exp(-length((pane-vec2(.5,.015))*vec2(8.,7.)));
    tint+=vec3(.62,.028,.009)*brake;
    gl_FragColor=vec4(mix(tint,vec3(.016),frit),
     mix(mix(.055+.24*brake+line*min(.24,.012/width),.99,snow),1.,frit));
   }`});s(c,l,[[-743,940,1260],[743,940,1260]],[[-629,1364,825],[629,1364,825]]);for(const e of[r,c])batchInterior(e),e.traverse(i=>i.layers.set(e===r?2:3));rearMirror.cam.layers.enable(3);for(const e of wings)e.cam.layers.enable(2);return e=>{a.quaternion.copy(e),a.position.copy(seven.origin).multiplyScalar(.001).applyQuaternion(e),a.position.y+=1.39}}
