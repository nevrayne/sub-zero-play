function createMirror(o,t){const a=o.position,m=new T.Vector3(0,1,73),i=new T.Vector3(t<0?-.043:t>0?.108:0,t<0?-.041:t>0?-.056:-.061,1).normalize(),r=m.sub(a).normalize().add(i).normalize();o.rotation.set(-Math.asin(r.y),Math.atan2(r.x,r.z),0,"YXZ");const l=t>0?1350:1/0,n=t?new T.WebGLRenderTarget(288,164):new T.WebGLRenderTarget(512,192),p=new T.PerspectiveCamera(t>0?19:t?7.3:7.6,n.width/n.height,.05,160),e=new T.Matrix4,u=new T.Vector3,c=new T.Vector3,v=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{reflection:{value:n.texture},mirrorClip:{value:e},wingSnow:{value:t?glassSnow.mirrors[t<0?0:1].texture:null},observer:{value:c},origin:{value:a},axis:{value:r},curvature:{value:1/l},tint:{value:t?new T.Vector3(.84,.9,.95):new T.Vector3(.91,.93,.92)}},vertexShader:`
   uniform mat4 mirrorClip;
   uniform vec3 observer,origin,axis;
   uniform float curvature;
   varying vec4 projected;
   varying vec2 edgeUV;
   void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    vec3 n=normalize(axis+(p.xyz-origin)*curvature);
    projected=mirrorClip*vec4(reflect(p.xyz-observer,n),0.);
    edgeUV=uv;
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`
   ${t?mirrorSnowGLSL:""}
   uniform sampler2D reflection;
   uniform vec3 tint;
   varying vec4 projected;
   varying vec2 edgeUV;
   void main(){
    // Projection through the actual glass supplies the horizontal reversal.
    vec2 uv=.5+.5*projected.xy/projected.w;
    vec2 d=abs(edgeUV-.5);
    float edge=smoothstep(.45,.5,max(d.x,d.y));
    vec3 image=texture2D(reflection,uv).rgb*tint;
    ${t?"image=snowyReflection(image,edgeUV);":""}
    gl_FragColor=vec4(image*(1.-.17*edge),1.);
   }`}),f=new T.Vector3,d=new T.Quaternion,y=new T.Vector3(0,1,0),w=new T.Matrix4;function s(g,b){c.copy(g),f.subVectors(a,g);const z=f.length();f.normalize().reflect(r);const M=1/(1/z+2/l);u.copy(a).addScaledVector(f,-M),p.position.copy(u).multiplyScalar(.001).applyQuaternion(b),p.position.y+=1.39,p.near=max(.02,(M-110)*.001),p.aspect=n.width/n.height,p.updateProjectionMatrix(),w.lookAt(u,a,y),p.quaternion.setFromRotationMatrix(w).premultiply(b),e.multiplyMatrices(p.projectionMatrix,w.transpose())}const x=o.rotation.clone();function S(g){o.rotation.x=x.x+g,o.rotation.y=x.y+g*(t||.35),r.set(0,0,1).applyQuaternion(o.quaternion)}const h={side:t,map:n,mount:o,rest:x,cam:p,virtualEye:u,normal:r,radius:l,material:v,align:s,time:-1/0,update:V,vibrate:S};function V(g,b){const z=Math.atan(Math.tan(eye.fov*Math.PI/360)*eye.aspect),M=Math.atan2(eye.position.x-a.x,eye.position.z-a.z);if(abs(M-eye.rotation.y)>z+.15){h.time=-1/0;return}const C=t?[90,34,16][cfg.preset]:[96,48,25][cfg.preset];historyValid&&g-h.time<C&&c.distanceToSquared(eye.position)<9&&abs(b.dot(d))>.999995||(h.time=g,d.copy(b),s(eye.position,b),renderer.setRenderTarget(n),renderer.render(scene,p))}return h}function buildRearView(){const o=new T.Group;o.position.set(332,183,-727),interior.add(o);const t=createMirror(o,0);plate(0,0,-28,233,65,21,15,black,o),plate(0,0,-8,225,57,4,12,rubber,o),plate(0,-33,-16,29,6,14,3,graphite,o).rotation.x=.31;const a=plate(0,0,-3,219,52,1,10,t.material,o),{uv:m,position:i}=a.geometry.attributes;for(let r=0;r<m.count;r++)m.setXY(r,i.getX(r)/219+.5,i.getY(r)/52+.5);return t}const levelChassis=new T.Quaternion;function renderMirrors(o){const t=typeof bodyRotation>"u"?levelChassis:bodyRotation;positionReflectedCar(t);const a=renderer.getRenderTarget();rearMirror.update(o,t);for(const m of wings)m.update(o,t);renderer.setRenderTarget(a)}function buildReflectedCar(){const o=new T.Group;scene.add(o),o.scale.setScalar(.001);const t=new T.MeshBasicMaterial({color:855569,side:T.DoubleSide}),a=new T.MeshBasicMaterial({color:2105638,side:T.DoubleSide});function m(e){return new T.ShaderMaterial({uniforms:{...signalUniforms,tint:{value:e?new T.Color(.22,.28,.35):new T.Color(evoBodyColor).convertLinearToSRGB()},lamps:{value:lamps},snowMap:{value:e}},side:T.DoubleSide,vertexShader:`
   varying vec3 p,n;
   varying vec2 doorUV;
   void main(){
    doorUV=vec2((position.z+950.)/2300.,(position.y-1210.)/320.);
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(modelMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:panelSignalsGLSL+`
   varying vec3 p,n;
   uniform vec3 tint,lamps[9];
   varying vec2 doorUV;
   uniform sampler2D snowMap;
   void main(){
    vec3 v=normalize(cameraPosition-p),N=faceforward(normalize(n),-v,normalize(n));
    vec3 r=reflect(-v,N);
    float sky=smoothstep(-.05,.25,r.y);
    float grazing=pow(1.-max(0.,dot(N,v)),5.);
    vec3 light=mix(vec3(.048,.067,.095),vec3(.083,.098,.127),sky)*(.62+.52*grazing);
    for(int i=0;i<9;i++){
     vec3 d=lamps[i]-p;
     float f=max(0.,80./(dot(d,d)+12.)-.031);
     vec3 l=normalize(d);
     light+=vec3(1.,.79,.56)*f*(.22*max(dot(l,N),0.)+.12+.55*pow(max(dot(l,r),0.),42.));
    }
    vec3 paint=tint*sqrt(light*light+panelSignals(p,N,v));
    ${e?"paint=mix(paint,vec3(.14,.17,.21),texture2D(snowMap,doorUV).r);":""}
    gl_FragColor=vec4(paint,1.);
   }`})}const i=m(null),r=new T.Group,l=new T.Group;o.add(r,l);function n(e,u,...c){const v=[],f=[];for(const[y,w]of c){const s=v.length/3;v.push(...y,...w),s&&f.push(s-2,s-1,s,s-1,s+1,s)}const d=new T.BufferGeometry;d.setAttribute("position",new T.Float32BufferAttribute(v,3)),d.setAttribute("uv",new T.Float32BufferAttribute(new Float32Array(v.length/3*2),2)),d.setIndex(f),d.computeVertexNormals(),part(d,u,0,0,0,e)}for(const e of[-1,1]){const u=[[-950,785,1190],[-460,834,1195],[90,847,1200],[530,846,1210],[850,855,1217],[1120,862,1211],[1400,850,1194],[1740,823,1143],[2080,774,1070]],c=(v,f,d)=>n(r,v,...u.map(([y,w,s])=>{const x=([S,h,V=0])=>[e*(w+S+V*Math.exp(-(((y-1120)/340)**2))),s+h,y];return[x(f),x(d)]}));c(m(glassSnow.sides[e<0?0:1].texture),[-106,330],[-23,13]),c(t,[-23,13],[-15,0]),c(i,[-15,0],[0,-19]),c(i,[0,-19],[9,-95,14]),c(i,[9,-95,14],[-4,-421,24]),c(i,[-4,-421,24],[-42,-918]),block(e*806,1362,208,19,325,78,t,r).rotation.z=e*.235,n(r,i,[[e*727,1510,749],[e*753,1450,1140]],[[e*833,1216,966],[e*840,1167,1620]],[[e*852,1105,1038],[e*819,1084,1710]]),n(r,t,[[e*848,1200,205],[e*848,1200,210]],[[e*860,1104,201],[e*860,1104,206]],[[e*846,790,186],[e*846,790,191]]);for(const v of[65,824])plate(e*864,1109,v,134,25,11,10,i,r).rotation.y=e*Math.PI/2;n(l,a,[[e*536,1512,790],[e*785,1520,655]],[[e*622,1120,1560],[e*810,1100,1440]]),plate(e*446,1285,978,267,225,112,65,t,l).rotation.x=.17,n(r,i,[[e*668,1040,1770],[e*669,1028,2155]],[[e*689,1220,1934],[e*689,1200,2162]],[[e*682,1320,1911],[e*682,1316,2150]])}block(0,1040,1810,1500,111,680,i,r),n(r,a,[[-684,1294,1920],[684,1294,1920]],[[-684,1316,1950],[684,1316,1950]],[[-684,1308,2140],[684,1308,2140]]),n(r,t,[[-684,1294,1920],[684,1294,1920]],[[-684,1292,2140],[684,1292,2140]]),block(0,1068,1310,1510,159,710,t,l),block(0,1607,812,1410,84,232,t,l);const p=new T.ShaderMaterial({uniforms:{rearSnow:{value:glassSnow.rear.texture}},transparent:!0,depthWrite:!1,side:T.DoubleSide,vertexShader:`
   varying vec2 pane;
   varying float row;
   void main(){
    row=(position.y-1160.)/28.;
    float v=(position.y-1120.)/446.;
    pane=vec2(.5+position.x/(2.*mix(622.,548.,v)),v);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   uniform sampler2D rearSnow;
   varying vec2 pane;
   varying float row;
   void main(){
    float width=max(.02,fwidth(row));
    float line=1.-smoothstep(0.,width*.65,abs(fract(row+.5)-.5));
    float snow=texture2D(rearSnow,pane).r;
    vec3 tint=mix(vec3(.028,.023,.019),vec3(.15,.18,.22),smoothstep(.0,.45,snow));
    gl_FragColor=vec4(tint,mix(.055+line*min(.24,.012/width),.99,snow));
   }`});n(l,p,[[-622,1120,1560],[622,1120,1560]],[[-548,1566,735],[548,1566,735]]);for(const e of[r,l])batchInterior(e),e.traverse(u=>u.layers.set(e===r?2:3));rearMirror.cam.layers.enable(2),rearMirror.cam.layers.enable(3);for(const e of wings)e.cam.layers.enable(2);return e=>{o.quaternion.copy(e),o.position.set(.258,-1.39,0).applyQuaternion(e),o.position.y+=1.39}}
