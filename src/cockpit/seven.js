function interiorFinish(t){const e=t.userData.weave&&t.shininess<10,r=t.userData.weave||t.map?.wrapS===T.RepeatWrapping,o=paint(t.color.getHex(),t.shininess);if(o.flatShading=!1,o.side=T.DoubleSide,o.map=t.map,r){const v=e?"Fabric083":"Leather039";o.normalMap=scan(v,"NormalGL"),o.roughnessMap=scan(v,"Roughness"),o.normalScale.setScalar(e?.39:.32),o.roughness=e?.97:.82,o.sheen=e?.37:.12,o.sheenColor.setHex(e?6512219:4407364)}else!t.map&&t.shininess>=15&&t.shininess<30&&(o.normalMap=scan("Leather037","NormalGL"),o.normalScale.setScalar(.24),o.roughness=.63,o.clearcoat=.08,o.clearcoatRoughness=.46);const p=t.userData.weave&&t.shininess===32;return p&&(o.defines.SEVEN_RIM=1),(p||!t.map&&t.shininess>=12&&t.shininess<30)&&sevenTrim(o,p),o}function sevenTrim(t,e){const r=t.onBeforeCompile;t.customProgramCacheKey=()=>e?"seven-grip":"seven-vinyl",t.onBeforeCompile=o=>{r(o),o.uniforms.pores={value:noise},o.vertexShader=`varying vec3 trimLocal;
`+o.vertexShader.replace("#include <project_vertex>",`trimLocal=position;
#include <project_vertex>`),o.fragmentShader=`uniform sampler2D pores; varying vec3 trimLocal;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    vec2 patchUV=trimLocal.xy+vec2(.73,-.84)*trimLocal.z;
    vec3 pit=texture2D(pores,patchUV*1.38).rgb;
    float mottling=texture2D(pores,patchUV*.043).r;
    float wear=0.;
    #ifdef SEVEN_RIM
     wear=smoothstep(.103,.178,abs(trimLocal.x))*(.48+.38*mottling+.14*pit.r);
     roughnessFactor=mix(.73,.315,wear)+.122*(pit.r-.5);
     diffuseColor.rgb*=1.14-.35*wear+.22*(pit.r-.5);
    #else
     float top=max(0.,inverseTransformDirection(normalize(vNormal),viewMatrix).y);
     float deposit=top*(.31+.69*mottling)*smoothstep(.31,.82,pit.r);
     diffuseColor.rgb=diffuseColor.rgb*(.84+.32*pit.r)+vec3(.014,.012,.01)*deposit;
     roughnessFactor=clamp(.5+.18*mottling+.21*pit.g+.06*deposit,.4,.89);
    #endif`).replace("#include <opaque_fragment>",`
    #ifdef SEVEN_RIM
     float gap=min(distance(cabGrip[0],cabP),distance(cabGrip[1],cabP));
     outgoingLight*=.35+.65*smoothstep(.023,.078,gap);
     outgoingLight+=vec3(.004,.006,.009)*wear*pow(1.-abs(dot(cabN,cabV)),2.);
    #endif
    #include <opaque_fragment>`)}}function dialOptics(t,e){const r=e>=2&&e<6,o=new T.Vector4(0,1,r?e%2?.35:-.35:0,r?.825:.76);t.userData.pointer=o,t.customProgramCacheKey=()=>"seven-instrument",t.onBeforeCompile=p=>{p.uniforms.pointer={value:o},p.uniforms.passLight={value:0},t.userData.spill=p.uniforms.passLight,p.vertexShader=`varying vec3 dialEye;
`+p.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   dialEye=-mvPosition.xyz;`),p.fragmentShader=`varying vec3 dialEye;uniform vec4 pointer;uniform float passLight;
`+p.fragmentShader.replace("#include <map_fragment>",`
    diffuseColor*=texture2D(map,vMapUv,-.62);
    vec2 disc=2.*vMapUv-1.;
    vec2 q=disc-vec2(.028,pointer.z-.039);
    float along=dot(q,pointer.xy);
    float shade=(1.-smoothstep(.012,.065,abs(dot(q,vec2(-pointer.y,pointer.x)))))
       *smoothstep(-.23,-.12,along)*(1.-smoothstep(pointer.w-.08,pointer.w,along));
    vec3 ray=normalize(dialEye);
    float rim=dot(disc,disc);
    float pool=.87+.23*smoothstep(-.6,.67,disc.y-.62*disc.x);
    diffuseColor.rgb*=pool*(1.-.44*shade)*(1.-.32*smoothstep(.78,1.,rim));
    // Hood and side-window reflections in slightly convex acrylic.
    float band=disc.y-.37*disc.x+.24+2.6*ray.y-.92*ray.x;
    float window=smoothstep(-.18,.39,band)*(1.-smoothstep(.52,.92,band));
    diffuseColor.rgb+=vec3(.003,.005,.009)*window*(.39+.61*rim)
      +vec3(.043,.024,.009)*passLight*exp(-16.*band*band);`).replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}}function buildSeven(t){const e={hands:[],bulbs:[]},r=createSeven(e),o=r.car,p=e.outer;p.add(o.clone());const v=new T.Vector3(338,-1095,-247),b=o.getObjectByName("steering_wheel");b.removeFromParent(),b.position.multiplyScalar(1e3).add(v);for(const a of b.children)a.scale.multiplyScalar(1e3);o.position.copy(v),o.scale.setScalar(1e3),interior.add(o,b),block(338,-193,-1170,1406,54,94,black),block(338,-169,-1182,1406,32,55,graphite);const x=new Map;function S(a){if(!a.isMesh)return;const n=a.material;if(n===r.glass||n===r.leftMirror||n===r.rightMirror){a.visible=!1;return}if(n.isMeshBasicMaterial){r.dialLights.includes(n)||n===e.clockFace?dialOptics(n,n.userData.gaugeIndex):n.onBeforeCompile=displayBasic;return}n.transparent||(x.has(n)||x.set(n,interiorFinish(n)),a.material=x.get(n))}o.traverse(S),b.traverse(S);const L=[...r.dialLights,e.clockFace],c=new T.Group;c.position.set(575,-362,-882),c.rotation.set(-.26,-.46,0),interior.add(c),plate(0,0,-12,187,94,10,7,black,c),part(new T.PlaneGeometry(175,85),new T.MeshBasicMaterial({map:t}),0,0,1,c),block(0,-54,-20,17,42,18,black,c);function i(a,n,f,u,h,s){const g=new T.Group;return g.position.set(n,f,u),g.rotation.set(h,s,0),a.add(g),g}const d=i(e.shift,-.055,.201,.091,-1.06,-.48),k=i(e.brake,0,.074,-.25,-Math.PI/2,-.55);function B(){const{from:a,to:n,phase:f}=driver.shift,u=l=>l?l<0?1:Math.floor((l-1)/2)-1:0,h=l=>l?l>0&&l%2?-1:1:0,s=T.MathUtils.smoothstep,g=T.MathUtils.lerp(u(a),u(n),s(f,.32,.68)),m=h(a)*(1-s(f,0,.34))+h(n)*s(f,.66,1);e.shift.rotation.set(.21*m+cabinMotion.shakeZ,0,-.2*g-cabinMotion.shakeX),e.brake.rotation.x=driver.pull*.32,e.pedal0.rotation.x=clutchTravel()*.475,e.pedal1.rotation.x=foot*.211,e.pedal2.rotation.x=acceleratorTravel*.245}const F=e.hazardButton.position.clone(),R=new T.Vector3(0,0,-.004).applyQuaternion(e.hazardButton.quaternion);let D=-1,P=-1,C=-1,_;function w(a,n){const{pivot:f,a:u}=e.hands[a],h=a<2?1.486*Math.PI:1.7;f.rotation.z=u-(clamp(n,0,1)-.5)*h-(a===2||a===4?Math.PI:0)}function G(){const a=startup.powered,n=ignition.running;w(0,instruments.rpm/8e3),w(1,instruments.speed/180),w(2,instruments.vacuum),w(3,a?.49*heater:0),w(4,1-instruments.litres/fuel.capacity),w(5,instruments.volts*.75);const f=Math.floor(Date.now()/1e3);if(f!==C){C=f;const l=new Date(f*1e3),y=l.getSeconds(),M=l.getMinutes()+y/60;[(l.getHours()+M/60)/12,M/60,y/60].forEach((E,q)=>{const z=e.hands[q+6];z.pivot.rotation.z=z.a-tau*E})}for(const l of L){const y=e.hands[l.userData.gaugeIndex],M=y.a-y.pivot.rotation.z;l.userData.pointer.x=sin(M),l.userData.pointer.y=cos(M),l.userData.spill&&(l.userData.spill.value=lampSpill)}const u=Math.floor(odometer/100)%1e4,h=Math.floor(vehicleMileage()/1e3)%1e5;(u!==D||h!==P)&&(D=u,P=h,e.mileage(String(u).padStart(4,"0"),String(h).padStart(5,"0")));const s=instruments.light*(startup.cranking?.48:.93+.07*instruments.volts);for(const l of r.dialLights)l.color.setRGB(.021+.449*s,.029+.395*s,.044+.292*s);r.needle.color.setRGB(.024+.578*s,.03+.48*s,.042+.291*s),e.clockFace.color.setRGB(.021+.361*s,.029+.309*s,.044+.219*s),e.clockHands.color.setRGB(.029+.49*s,.034+.404*s,.045+.243*s),e.seconds.color.setRGB(.018+.38*s,.006+.055*s,.005+.019*s);const g=a&&startup.lampTime<.68;function m(l,y){e.bulbs[l].color.setScalar(y?1:.013)}m(0,a&&(g||!n)),m(1,a&&(g||rpm<520)),m(2,switches.blink),m(3,n),m(4,n&&autoLights.high),m(5,a&&(g||lever>.12)),m(6,a&&(g||!n)),m(7,autoLights.fog),m(8,a&&(g||fuel.level<=fuel.reserve)),e.hazard.color.setScalar(switches.blink?1:a?.32:.12),e.hazardButton.position.copy(F).addScaledVector(R,driver.contact("hazard"))}function V(){c.visible=ui.navigation&&radioFocus<.1;const a=startup.powered?carMusic.display()||"FM  103.7":"";if(a===_)return;_=a;const n=e.radio,f=n.image,u=f.getContext("2d");u.fillStyle="#140d0b",u.fillRect(0,0,f.width,f.height),u.font="25px monospace",u.fillStyle="#ffae52",u.textAlign="center",u.fillText(a,128,34,242),n.needsUpdate=!0}return{parked:p,model:r,origin:v,pedals:[e.pedal0,e.pedal1,e.pedal2],bulbs:e.bulbs,rim:b,gripRadius:185,wiperPivot:e.wipe,beamPivot:e.beam,updateTunnel:B,brakeGrip:k,gearGrip:d,updateCluster:G,updateDashboard:V}}function parkedSeven(){const t=seven.parked,e=new T.MeshPhongMaterial({color:1645084,shininess:24});for(const c of blades){const i=c.pivot.clone();i.rotation.set(Math.atan2(.423,.418),0,c.park),i.scale.setScalar(.001);const d=(c.pivot.position.x-seven.origin.x)*.001;i.position.set(d,.957,.055*(d/.743)**2-.979),i.translateY(c.pivot.position.y*.001);for(const k of i.children)k.material=e;t.add(i)}const r=new T.HemisphereLight(12376319,4216185,1.15),o=new T.DirectionalLight(16758901,2.1);o.position.set(-4,5,1);const p=new T.DirectionalLight(11324927,.97);p.position.set(2,4,-3),t.add(r,o,p);const v=new T.WebGLCubeRenderTarget(touchDisplay?128:256,{generateMipmaps:!0,minFilter:T.LinearMipmapLinearFilter}),b=new T.CubeCamera(.15,420,v);b.position.set(0,1.08,0);const x=new Map;t.traverse(c=>{if(c.layers.set(4),!c.isMesh)return;const i=c.material;if(!x.has(i)){const d=i.clone();(i===seven.model.leftMirror||i===seven.model.rightMirror)&&d.color.setHex(4609399),d.envMap&&(d.envMap=v.texture),i===seven.model.green&&(d.reflectivity=.155,d.shininess=102,d.specular.setHex(6119528)),i===seven.model.glass&&(d.opacity=.42,d.reflectivity=.66),i.isMeshPhongMaterial?parkedFinish(d,i===seven.model.green):d.onBeforeCompile=displayBasic,x.set(i,d)}c.material=x.get(i)});const S=x.get(seven.model.green);let L=!1;return{root:t,prepare(){if(!L){const c=[];scene.traverseVisible(i=>{i.isPoints&&(i.visible=!1,c.push(i))});try{b.update(renderer,scene),L=!0}finally{for(const i of c)i.visible=!0}}t.quaternion.copy(bodyRotation),t.position.y=-.018,S.color.copy(bodyPaint.linear),uniforms.carShadow.value.set(.18,.16,.68,1)}}}function displayBasic(t){t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}function parkedFinish(t,e){t.customProgramCacheKey=()=>e?"parked-enamel":"parked-trim",t.onBeforeCompile=r=>{r.uniforms.patina={value:noise},r.vertexShader=`varying vec3 panelPoint;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 panelPoint=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`varying vec3 panelPoint;uniform sampler2D patina;
`+r.fragmentShader.replace("#include <envmap_fragment>",`
    float grazing=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),4.);
    #ifdef USE_ENVMAP
     vec3 axis=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
     vec3 reflection=textureCube(envMap,axis,${e?".4":"1.1"}).rgb;
     outgoingLight=mix(outgoingLight,reflection*reflection,
       mix(reflectivity*.48,.86,grazing));
    #endif
    vec2 uv=panelPoint.xz+panelPoint.y*vec2(.72,-.65);
    float dust=texture2D(patina,uv*.14).r;
    float salt=texture2D(patina,uv*.96).r;
    float spray=(1.-smoothstep(.20,.68,panelPoint.y+.14*dust))*(.05+.22*salt);
    outgoingLight=mix(outgoingLight,vec3(.11,.104,.096)*(.36+.71*dust),spray);
    outgoingLight*=.45+.55*smoothstep(.01,.26,panelPoint.y);
   `),displayBasic(r)}}
