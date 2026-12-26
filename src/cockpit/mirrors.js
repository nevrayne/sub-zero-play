function createMirror(o,t){const a=o.position,d=new T.Vector3(0,1,73),i=new T.Vector3(t<0?-.126:t>0?.116:-.035,t?-.054:-.061,1).normalize(),r=d.sub(a).normalize().add(i).normalize();o.rotation.set(-Math.asin(r.y),Math.atan2(r.x,r.z),0,"YXZ");const n=t<0?1560:t?1370:1380,l=t?new T.WebGLRenderTarget(384,216):new T.WebGLRenderTarget(640,192),s=new T.PerspectiveCamera(18,l.width/l.height,.05,160);s.userData.mobileMirror=touchDisplay;const e=new T.Matrix4,m=new T.Vector3,c=new T.Vector3,p=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{reflection:{value:l.texture},mirrorClip:{value:e},wingSnow:{value:t?glassSnow.mirrors[t<0?0:1].texture:null},observer:{value:c},origin:{value:a},axis:{value:r},curvature:{value:1/n},tint:{value:t?new T.Vector3(.84,.9,.95):new T.Vector3(.91,.93,.92)}},vertexShader:`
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
   }`}),g=new T.Vector3,v=new T.Quaternion,w=new T.Vector3(0,1,0),x=new T.Matrix4;function u(f,b){c.copy(f),g.subVectors(a,f);const D=g.length();g.normalize().reflect(r);const M=1/(1/D+2/n);m.copy(a).addScaledVector(g,-M),s.position.copy(m).multiplyScalar(.001).applyQuaternion(b),s.position.y+=1.39,s.near=max(.02,(M-110)*.001);const S=t?55:30,R=t?96:116;s.fov=2*Math.atan(S/M)*180/Math.PI,s.aspect=(R+(t?M*.065:0))/S,s.updateProjectionMatrix(),x.lookAt(m,a,w),s.quaternion.setFromRotationMatrix(x).premultiply(b),e.multiplyMatrices(s.projectionMatrix,x.transpose())}const y=o.rotation.clone();function V(f){o.rotation.x=y.x+f,o.rotation.y=y.y+f*(t||.35),r.set(0,0,1).applyQuaternion(o.quaternion)}const h={side:t,map:l,mount:o,rest:y,cam:s,virtualEye:m,normal:r,radius:n,material:p,align:u,time:-1/0,update:z,vibrate:V};function z(f,b){const D=Math.atan(Math.tan(eye.fov*Math.PI/360)*eye.aspect),M=Math.atan2(eye.position.x-a.x,eye.position.z-a.z);if(abs(M-eye.rotation.y)>D+.15){h.time=-1/0;return}const S=t?[90,34,16][cfg.preset]:[96,48,25][cfg.preset];if(historyValid&&h.time!==-1/0){if(vr.active){if(frameId%3!==t+1||f-h.time<S)return}else if(touchDisplay){if(frameId%3!==t+1||f-h.time<[80,56,36][cfg.preset])return}else if(f-h.time<S&&c.distanceToSquared(eye.position)<9&&abs(b.dot(v))>.999995)return}h.time=f,v.copy(b),u(eye.position,b),renderer.setRenderTarget(l),touchDisplay?captureMobileMirror(s):renderer.render(scene,s)}return h}function captureMobileMirror(o){const t=ground.index,a=detailGeo.index,d=ground.drawRange.start,i=ground.drawRange.count,r=detailGeo.drawRange.start,n=detailGeo.drawRange.count,l=detailMesh.material,s=coarseMesh.material;try{ground.setIndex(lightRoad),detailGeo.setIndex(mirrorSnowIndex),detailMesh.material=coarseMesh.material=mirrorSurface;for(const e of mirrorParticles)e.visible=e.mesh.visible,e.mesh.visible=!1;renderer.render(scene,o)}finally{for(const e of mirrorParticles)e.mesh.visible=e.visible;detailMesh.material=l,coarseMesh.material=s,ground.setIndex(t),detailGeo.setIndex(a),ground.setDrawRange(d,i),detailGeo.setDrawRange(r,n)}}function buildRearView(){const o=new T.Group;o.position.set(332,183,-727),interior.add(o);const t=createMirror(o,0);plate(0,0,-28,233,65,21,15,black,o),plate(0,0,-8,225,57,4,12,rubber,o),plate(0,-33,-16,29,6,14,3,graphite,o).rotation.x=.31;const a=plate(0,0,-3,219,52,1,10,t.material,o),{uv:d,position:i}=a.geometry.attributes;for(let r=0;r<d.count;r++)d.setXY(r,i.getX(r)/219+.5,i.getY(r)/52+.5);return t}const levelChassis=new T.Quaternion;function renderMirrors(o){const t=typeof bodyRotation>"u"?levelChassis:bodyRotation;positionReflectedCar(t);const a=renderer.getRenderTarget();rearMirror.update(o,t);for(const d of wings)d.update(o,t);renderer.setRenderTarget(a)}function buildReflectedCar(){const o=new T.Group;scene.add(o),o.scale.setScalar(.001);const t=new T.MeshBasicMaterial({color:new T.Color(.018,.021,.028),side:T.DoubleSide}),a=new T.MeshBasicMaterial({color:new T.Color(.042,.047,.058),side:T.DoubleSide});function d(e){return new T.ShaderMaterial({uniforms:{...signalUniforms,tint:{value:e?new T.Color(.22,.28,.35):new T.Color(evoBodyColor).convertLinearToSRGB()},lamps:{value:lamps},lampPower:{value:lampPower},streetAxes:beamUniforms.streetAxes,snowMap:{value:e}},side:T.DoubleSide,vertexShader:`
   varying vec3 p,n;
   varying vec2 doorUV;
   void main(){
    doorUV=vec2((position.z+950.)/2300.,(position.y-1210.)/320.);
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
   }`})}const i=d(null),r=new T.Group,n=new T.Group;o.add(r,n);function l(e,m,...c){const p=[],g=[];for(const[w,x]of c){const u=p.length/3;p.push(...w,...x),u&&g.push(u-2,u-1,u,u-1,u+1,u)}const v=new T.BufferGeometry;v.setAttribute("position",new T.Float32BufferAttribute(p,3)),v.setAttribute("uv",new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2)),v.setIndex(g),v.computeVertexNormals(),part(v,m,0,0,0,e)}for(const e of[-1,1]){const m=[[-950,785,1190],[-460,834,1195],[90,847,1200],[530,846,1210],[850,855,1217],[1120,862,1211],[1400,850,1194],[1740,823,1143],[2080,774,1070]],c=(p,g,v)=>l(r,p,...m.map(([w,x,u])=>{const y=([V,h,z=0])=>[e*(x+V+z*Math.exp(-(((w-1120)/340)**2))),u+h,w];return[y(g),y(v)]}));c(d(glassSnow.sides[e<0?0:1].texture),[-106,330],[-23,13]),c(t,[-23,13],[-15,0]),c(i,[-15,0],[0,-19]),c(i,[0,-19],[9,-95,14]),c(i,[9,-95,14],[-4,-421,24]),c(i,[-4,-421,24],[-42,-918]),block(e*806,1362,208,19,325,78,t,r).rotation.z=e*.235,l(r,i,[[e*727,1510,749],[e*753,1450,1140]],[[e*833,1216,966],[e*840,1167,1620]],[[e*852,1105,1038],[e*819,1084,1710]]),l(r,t,[[e*848,1200,205],[e*848,1200,210]],[[e*860,1104,201],[e*860,1104,206]],[[e*846,790,186],[e*846,790,191]]);for(const p of[65,824])plate(e*864,1109,p,134,25,11,10,i,r).rotation.y=e*Math.PI/2;l(n,a,[[e*536,1512,790],[e*785,1520,655]],[[e*622,1120,1560],[e*810,1100,1440]]),plate(e*446,1285,978,267,225,112,65,t,n).rotation.x=.17,plate(e*446,1290,922,249,203,12,57,a,n).rotation.x=.17;for(const p of[-74,74])block(e*446+p,1166,965,11,96,11,a,n);block(e*819,1356,702,15,316,26,t,r).rotation.z=e*.235,c(a,[-17,4],[-14,-3]),c(i,[-14,-3],[-9,-8]),l(r,i,[[e*668,1040,1770],[e*669,1028,2155]],[[e*689,1220,1934],[e*689,1200,2162]],[[e*682,1320,1911],[e*682,1316,2150]])}block(0,1040,1810,1500,111,680,i,r),l(r,a,[[-684,1294,1920],[684,1294,1920]],[[-684,1316,1950],[684,1316,1950]],[[-684,1308,2140],[684,1308,2140]]),l(r,t,[[-684,1294,1920],[684,1294,1920]],[[-684,1292,2140],[684,1292,2140]]),block(0,1068,1310,1510,159,710,t,n),block(0,1607,812,1410,84,232,t,n),block(0,1565,728,1120,13,35,a,n),block(0,1295,1923,1330,5,12,i,r);const s=new T.ShaderMaterial({uniforms:{rearSnow:{value:glassSnow.rear.texture},signalState:signalUniforms.signalState},transparent:!0,depthWrite:!1,side:T.DoubleSide,vertexShader:`
   varying vec2 pane;
   varying float row;
   void main(){
    row=(position.y-1160.)/28.;
    float v=(position.y-1120.)/446.;
    pane=vec2(.5+position.x/(2.*mix(622.,548.,v)),v);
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
   }`});l(n,s,[[-622,1120,1560],[622,1120,1560]],[[-548,1566,735],[548,1566,735]]);for(const e of[r,n])batchInterior(e),e.traverse(m=>m.layers.set(e===r?2:3));rearMirror.cam.layers.enable(2),rearMirror.cam.layers.enable(3);for(const e of wings)e.cam.layers.enable(2);return e=>{o.quaternion.copy(e),o.position.set(.258,-1.39,0).applyQuaternion(e),o.position.y+=1.39}}
