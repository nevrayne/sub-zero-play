function createMirror(r,t){const a=r.position,d=seat.clone(),g=new T.Vector3(t<0?-.084:t>0?.08:0,t?-.055:-.051,1).normalize(),o=d.sub(a).normalize().add(g).normalize();r.rotation.set(-Math.asin(o.y),Math.atan2(o.x,o.z),0,"YXZ");const p=t<0?1560:t?1370:1380,f=t?new T.WebGLRenderTarget(384,216):new T.WebGLRenderTarget(640,192),i=new T.PerspectiveCamera(18,f.width/f.height,.05,160);i.userData.mobileMirror=touchDisplay;const c=new T.Matrix4,u=new T.Vector3,h=new T.Vector3,S=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{reflection:{value:f.texture},mirrorClip:{value:c},wingSnow:{value:t?glassSnow.mirrors[t<0?0:1].texture:null},observer:{value:h},origin:{value:a},axis:{value:o},curvature:{value:1/p},tint:{value:t?new T.Vector3(.84,.9,.95):new T.Vector3(.91,.93,.92)}},vertexShader:`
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
   }`}),w=new T.Vector3,e=new T.Quaternion,s=new T.Vector3(0,1,0),n=new T.Matrix4;function m(l,b){h.copy(l),w.subVectors(a,l);const k=w.length();w.normalize().reflect(o);const M=1/(1/k+2/p);u.copy(a).addScaledVector(w,-M),i.position.copy(u).multiplyScalar(.001).applyQuaternion(b),i.position.y+=1.39,i.near=max(.02,(M-110)*.001);const z=t?55:30,D=t?96:116;i.fov=2*Math.atan(z/M)*180/Math.PI,i.aspect=(D+(t?M*.065:0))/z,i.updateProjectionMatrix(),n.lookAt(u,a,s),i.quaternion.setFromRotationMatrix(n).premultiply(b),c.multiplyMatrices(i.projectionMatrix,n.transpose())}const x=r.rotation.clone();function y(l){r.rotation.x=x.x+l,r.rotation.y=x.y+l*(t||.35),o.set(0,0,1).applyQuaternion(r.quaternion)}const v={side:t,map:f,mount:r,rest:x,cam:i,virtualEye:u,normal:o,radius:p,material:S,align:m,time:-1/0,update:V,vibrate:y};function V(l,b){const k=Math.atan(Math.tan(eye.fov*Math.PI/360)*eye.aspect),M=Math.atan2(eye.position.x-a.x,eye.position.z-a.z);if(abs(M-eye.rotation.y)>k+.15){v.time=-1/0;return}const z=t?[90,34,16][cfg.preset]:[96,48,25][cfg.preset];if(historyValid&&v.time!==-1/0){if(touchDisplay){if(frameId%3!==t+1||l-v.time<[80,56,36][cfg.preset])return}else if(l-v.time<z&&h.distanceToSquared(eye.position)<9&&abs(b.dot(e))>.999995)return}v.time=l,e.copy(b),m(eye.position,b),renderer.setRenderTarget(f),touchDisplay?captureMobileMirror(i):renderer.render(scene,i)}return v}function captureMobileMirror(r){const t=ground.index,a=detailGeo.index,d=ground.drawRange.start,g=ground.drawRange.count,o=detailGeo.drawRange.start,p=detailGeo.drawRange.count,f=detailMesh.material,i=coarseMesh.material;try{ground.setIndex(lightRoad),detailGeo.setIndex(mirrorSnowIndex),detailMesh.material=coarseMesh.material=mirrorSurface;for(const c of mirrorParticles)c.visible=c.mesh.visible,c.mesh.visible=!1;renderer.render(scene,r)}finally{for(const c of mirrorParticles)c.mesh.visible=c.visible;detailMesh.material=f,coarseMesh.material=i,ground.setIndex(t),detailGeo.setIndex(a),ground.setDrawRange(d,g),detailGeo.setDrawRange(o,p)}}function buildRearView(){const r=new T.Group;r.position.set(338,167,-822),interior.add(r);const t=createMirror(r,0);pipe([[338,267,-787],[343,218,-834],[346,182,-852]],11,black),plate(0,0,-28,233,65,21,15,black,r),plate(0,0,-8,225,57,4,12,rubber,r),plate(0,-33,-16,29,6,14,3,graphite,r).rotation.x=.31;const a=plate(0,0,-3,219,52,1,10,t.material,r),{uv:d,position:g}=a.geometry.attributes;for(let o=0;o<d.count;o++)d.setXY(o,g.getX(o)/219+.5,g.getY(o)/52+.5);return t}const levelChassis=new T.Quaternion;function renderMirrors(r){const t=typeof bodyRotation>"u"?levelChassis:bodyRotation;positionReflectedCar(t);const a=renderer.getRenderTarget();rearMirror.update(r,t);for(const d of wings)d.update(r,t);renderer.setRenderTarget(a)}function buildReflectedCar(){const r=new T.Group;scene.add(r),r.scale.setScalar(.001);const t=new T.MeshBasicMaterial({color:new T.Color(.018,.021,.028),side:T.DoubleSide}),a=new T.MeshBasicMaterial({color:new T.Color(.042,.047,.058),side:T.DoubleSide});function d(e){return new T.ShaderMaterial({uniforms:{...signalUniforms,tint:{value:e?new T.Color(.22,.28,.35):bodyPaint.reflected},lamps:{value:lamps},lampPower:{value:lampPower},streetAxes:beamUniforms.streetAxes,snowMap:{value:e}},side:T.DoubleSide,vertexShader:`
   varying vec3 p,n;
   varying vec2 doorUV;
   void main(){
    doorUV=vec2((position.z+847.)/1700.,(position.y-947.)/365.);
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
    paint+=tail*(ruby*(.009*tailPower+.052*signalState.x)+turnLight(signalState.y)*.053);
    ${e?"paint=mix(paint,vec3(.14,.17,.21),texture2D(snowMap,doorUV).r);":""}
    gl_FragColor=vec4(paint,1.);
   }`})}const g=d(null),o=new T.Group,p=new T.Group;r.add(o,p);function f(e,s,...n){const m=[],x=[];for(const[v,V]of n){const l=m.length/3;m.push(...v,...V),l&&x.push(l-2,l-1,l,l-1,l+1,l)}const y=new T.BufferGeometry;y.setAttribute("position",new T.Float32BufferAttribute(m,3)),y.setAttribute("uv",new T.Float32BufferAttribute(new Float32Array(m.length/3*2),2)),y.setIndex(x),y.computeVertexNormals(),part(y,s,0,0,0,e)}const i=seven.parked.getObjectByName("shell_glass").geometry,c=i.attributes.position,u=i.index.array,h=[[],[],[]];for(let e=0;e<u.length;e+=3){const s=u[e],n=c.getZ(s);n>.91?h[2].push(s,u[e+1],u[e+2]):Math.abs(n)<.86&&Math.abs(c.getX(s))>.64&&h[c.getX(s)<0?0:1].push(s,u[e+1],u[e+2])}function S(e,s,n){const m=i.clone().scale(1e3,1e3,1e3);m.setIndex(h[e]),part(m,s,0,0,0,n)}for(const e of[-1,1]){const s=e<0?0:1;S(s,d(glassSnow.sides[s].texture),o);for(const n of[12,602])block(e*705,1130,n,18,386,n===12?65:16,t,o).rotation.z=e*.29;block(e*764,943,3,18,17,1700,t,o),block(e*770,948,3,11,5,1700,a,o);for(const n of[-113,754])block(e*806,826,n,14,57,154,a,o),block(e*812,826,n,12,48,143,t,o),block(e*817,836,n,6,20,127,a,o);f(p,a,[[e*610,1364,792],[e*739,1364,694]],[[e*723,940,1205],[e*800,940,935]])}block(0,908,1100,1480,67,326,t,p),block(0,1390,802,1350,60,158,t,p);const w=new T.ShaderMaterial({uniforms:{rearSnow:{value:glassSnow.rear.texture},signalState:signalUniforms.signalState},transparent:!0,depthWrite:!1,side:T.DoubleSide,vertexShader:`
   varying vec2 pane;
   varying float row;
   void main(){
    float v=(position.y-946.)/392.;
    row=(position.y-956.)*.028;
    pane=vec2(.5+position.x/(2.*mix(662.,576.,v)),v);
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
   }`});S(2,w,p),part(seven.parked.getObjectByName("shell_paint").geometry,g,0,0,0,o).scale.setScalar(1e3);for(const e of[o,p])batchInterior(e),e.traverse(s=>s.layers.set(e===o?2:3));rearMirror.cam.layers.enable(3);for(const e of wings)e.cam.layers.enable(2);return panelWeather.bind(r),buildPaneRelief(glassSnow.rear,r),e=>{panelWeather.sync(),r.quaternion.copy(e),r.position.copy(seven.origin).multiplyScalar(.001).applyQuaternion(e),r.position.y+=1.39}}
