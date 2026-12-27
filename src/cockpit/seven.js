function interiorFinish(t){const e=t.userData.weave&&t.shininess<10,i=t.userData.weave||t.map?.wrapS===T.RepeatWrapping,o=paint(t.color.getHex(),t.shininess);if(o.flatShading=!1,o.side=T.DoubleSide,o.map=t.map,i){const h=e?"Fabric083":"Leather039";o.normalMap=scan(h,"NormalGL"),o.roughnessMap=scan(h,"Roughness"),o.normalScale.setScalar(e?.39:.32),o.roughness=e?.97:.82,o.sheen=e?.37:.12,o.sheenColor.setHex(e?6512219:4407364)}else!t.map&&t.shininess>=15&&t.shininess<30&&(o.normalMap=scan("Leather037","NormalGL"),o.normalScale.setScalar(.24),o.roughness=.63,o.clearcoat=.08,o.clearcoatRoughness=.46);const c=t.userData.weave&&t.shininess===32;return c&&(o.defines.SEVEN_RIM=1),(c||!t.map&&t.shininess>=12&&t.shininess<30)&&sevenTrim(o,c),o}function sevenTrim(t,e){const i=t.onBeforeCompile;t.customProgramCacheKey=()=>e?"seven-grip":"seven-vinyl",t.onBeforeCompile=o=>{i(o),o.uniforms.pores={value:noise},o.vertexShader=`varying vec3 trimLocal;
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
    #include <opaque_fragment>`)}}function dialOptics(t,e){const i=e>=2&&e<6,o=new T.Vector4(0,1,i?e%2?.35:-.35:0,i?.825:.76);t.userData.pointer=o,t.customProgramCacheKey=()=>"seven-instrument",t.onBeforeCompile=c=>{c.uniforms.pointer={value:o},c.uniforms.passLight={value:0},t.userData.spill=c.uniforms.passLight,c.vertexShader=`varying vec3 dialEye;
`+c.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   dialEye=-mvPosition.xyz;`),c.fragmentShader=`varying vec3 dialEye;uniform vec4 pointer;uniform float passLight;
`+c.fragmentShader.replace("#include <map_fragment>",`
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
      +vec3(.043,.024,.009)*passLight*exp(-16.*band*band);`).replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}}function buildSeven(t){const e={hands:[],bulbs:[]},i=createSeven(e),o=i.car,c=e.outer,h=new T.Vector3(338,-1095,-247),g=o.getObjectByName("steering_wheel");g.removeFromParent(),g.position.multiplyScalar(1e3).add(h);for(const a of g.children)a.scale.multiplyScalar(1e3);o.position.copy(h),o.scale.setScalar(1e3),interior.add(o,g),block(338,-193,-1170,1406,54,94,black),block(338,-169,-1182,1406,32,55,graphite);const u=new Map;function y(a){if(!a.isMesh)return;const n=a.material;if(n===i.glass){a.visible=!1;return}if(n.isMeshBasicMaterial){i.dialLights.includes(n)||n===e.clockFace?dialOptics(n,n.userData.gaugeIndex):n.onBeforeCompile=displayBasic;return}n.transparent||(u.has(n)||u.set(n,interiorFinish(n)),a.material=u.get(n))}o.traverse(y),g.traverse(y);const x=[...i.dialLights,e.clockFace],r=new T.Group;r.position.set(575,-362,-882),r.rotation.set(-.26,-.46,0),interior.add(r),plate(0,0,-12,187,94,10,7,black,r),part(new T.PlaneGeometry(175,85),new T.MeshBasicMaterial({map:t}),0,0,1,r),block(0,-54,-20,17,42,18,black,r);function d(a,n,f,p,b,s){const m=new T.Group;return m.position.set(n,f,p),m.rotation.set(b,s,0),a.add(m),m}const D=d(e.shift,-.055,.201,.091,-1.06,-.48),_=d(e.brake,0,.074,-.25,-Math.PI/2,-.55);function R(){const{from:a,to:n,phase:f}=driver.shift,p=l=>l?l<0?1:Math.floor((l-1)/2)-1:0,b=l=>l?l>0&&l%2?-1:1:0,s=T.MathUtils.smoothstep,m=T.MathUtils.lerp(p(a),p(n),s(f,.32,.68)),v=b(a)*(1-s(f,0,.34))+b(n)*s(f,.66,1);e.shift.rotation.set(.21*v+cabinMotion.shakeZ,0,-.2*m-cabinMotion.shakeX),e.brake.rotation.x=driver.pull*.32,e.pedal0.rotation.x=clutchTravel()*.475,e.pedal1.rotation.x=foot*.211,e.pedal2.rotation.x=acceleratorTravel*.245}const E=e.hazardButton.position.clone(),F=new T.Vector3(0,0,-.004).applyQuaternion(e.hazardButton.quaternion);let M=-1,k=-1,P=-1,z;function S(a,n){const{pivot:f,a:p}=e.hands[a],b=a<2?1.486*Math.PI:1.7;f.rotation.z=p-(clamp(n,0,1)-.5)*b-(a===2||a===4?Math.PI:0)}function G(){const a=startup.powered,n=ignition.running;S(0,instruments.rpm/8e3),S(1,instruments.speed/180),S(2,instruments.vacuum),S(3,a?.49*heater:0),S(4,1-instruments.litres/fuel.capacity),S(5,instruments.volts*.75);const f=Math.floor(Date.now()/1e3);if(f!==P){P=f;const l=new Date(f*1e3),w=l.getSeconds(),L=l.getMinutes()+w/60;[(l.getHours()+L/60)/12,L/60,w/60].forEach((N,V)=>{const C=e.hands[V+6];C.pivot.rotation.z=C.a-tau*N})}for(const l of x){const w=e.hands[l.userData.gaugeIndex],L=w.a-w.pivot.rotation.z;l.userData.pointer.x=sin(L),l.userData.pointer.y=cos(L),l.userData.spill&&(l.userData.spill.value=lampSpill)}const p=Math.floor(odometer/100)%1e4,b=Math.floor(vehicleMileage()/1e3)%1e5;(p!==M||b!==k)&&(M=p,k=b,e.mileage(String(p).padStart(4,"0"),String(b).padStart(5,"0")));const s=instruments.light*(startup.cranking?.48:.93+.07*instruments.volts);for(const l of i.dialLights)l.color.setRGB(.021+.449*s,.029+.395*s,.044+.292*s);i.needle.color.setRGB(.024+.578*s,.03+.48*s,.042+.291*s),e.clockFace.color.setRGB(.021+.361*s,.029+.309*s,.044+.219*s),e.clockHands.color.setRGB(.029+.49*s,.034+.404*s,.045+.243*s),e.seconds.color.setRGB(.018+.38*s,.006+.055*s,.005+.019*s);const m=a&&startup.lampTime<.68;function v(l,w){e.bulbs[l].color.setScalar(w?1:.013)}v(0,a&&(m||!n)),v(1,a&&(m||rpm<520)),v(2,switches.blink),v(3,n),v(4,n&&autoLights.high),v(5,a&&(m||lever>.12)),v(6,a&&(m||!n)),v(7,autoLights.fog),v(8,a&&(m||fuel.level<=fuel.reserve)),e.hazard.color.setScalar(switches.blink?1:a?.32:.12),e.hazardButton.position.copy(E).addScaledVector(F,driver.contact("hazard"))}function B(){r.visible=ui.navigation&&radioFocus<.1;const a=startup.powered?carMusic.display()||"FM  103.7":"";if(a===z)return;z=a;const n=e.radio,f=n.image,p=f.getContext("2d");p.fillStyle="#140d0b",p.fillRect(0,0,f.width,f.height),p.font="25px monospace",p.fillStyle="#ffae52",p.textAlign="center",p.fillText(a,128,34,242),n.needsUpdate=!0}return{parked:c,model:i,origin:h,pedals:[e.pedal0,e.pedal1,e.pedal2],bulbs:e.bulbs,rim:g,gripRadius:185,wiperPivot:e.wipe,beamPivot:e.beam,updateTunnel:R,brakeGrip:_,gearGrip:D,updateCluster:G,updateDashboard:B}}function parkedSeven(){const t=seven.parked,e=new T.HemisphereLight(12376319,4216185,1.15),i=new T.DirectionalLight(16758901,2.1);i.position.set(-4,5,1);const o=new T.DirectionalLight(11324927,.97);o.position.set(2,4,-3),t.add(e,i,o);const c=new T.WebGLCubeRenderTarget(touchDisplay?128:256,{generateMipmaps:!0,minFilter:T.LinearMipmapLinearFilter}),h=new T.CubeCamera(.15,420,c);h.position.set(0,1.08,0);const g=new Map;t.traverse(x=>{if(x.layers.set(4),!x.isMesh)return;const r=x.material;if(!g.has(r)){const d=r.clone();d.envMap&&(d.envMap=c.texture),r===seven.model.green&&(d.shininess=125,d.specular.setHex(6843250)),r===seven.model.glass&&(d.opacity=.42,d.reflectivity=.66),r.isMeshPhongMaterial?parkedFinish(d,r===seven.model.green):d.onBeforeCompile=displayBasic,g.set(r,d)}x.material=g.get(r)});const u=g.get(seven.model.green);let y=!1;return{root:t,prepare(){if(!y){const x=[];scene.traverseVisible(r=>{r.isPoints&&(r.visible=!1,x.push(r))});try{h.update(renderer,scene),y=!0}finally{for(const r of x)r.visible=!0}}t.quaternion.copy(bodyRotation),t.position.y=-.033,u.color.copy(bodyPaint.linear),uniforms.carShadow.value.set(.18,.16,.68,1)}}}function displayBasic(t){t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}function parkedFinish(t,e,i){const{mirror:o,tyre:c,optics:h}=t.userData,g=e?"ENAMEL":o?"MIRROR":c?"TYRE":h?"LENS":t.transparent?"GLASS":"TRIM";t.defines={...t.defines,["SZ_"+g]:1},t.customProgramCacheKey=()=>(i?"yard-":"parked-")+g,t.onBeforeCompile=u=>{u.uniforms.patina={value:noise},i&&(u.uniforms.panelFromWorld={value:i.local},u.uniforms.probeOrigin={value:i.origin});const y=`varying vec3 panelPoint,worldPoint;
#ifdef SZ_GLASS
varying vec3 paneLocal;
#endif
`;u.vertexShader=(i?`uniform mat4 panelFromWorld;
`:"")+y+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    worldPoint=(modelMatrix*vec4(position,1.)).xyz;
    panelPoint=${i?"(panelFromWorld*vec4(worldPoint,1.)).xyz":"worldPoint"};
    #ifdef SZ_GLASS
     paneLocal=position;
    #endif`),u.fragmentShader=(i?`uniform vec3 probeOrigin;
`:`const vec3 probeOrigin=vec3(0.,1.08,0.);
`)+y+`uniform sampler2D patina;
`+u.fragmentShader.replace("#include <envmap_fragment>",`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 eyeRay=normalize(cameraPosition-worldPoint);
    float grazing=pow(clamp(1.-abs(dot(n,eyeRay)),0.,1.),5.);
    vec2 uv=panelPoint.xz+panelPoint.y*vec2(.72,-.65);
    vec3 grain=texture2D(patina,uv*.39).rgb;
    float dust=texture2D(patina,uv*.083).r;
    float salt=texture2D(patina,uv*1.04).r;
    #ifdef USE_ENVMAP
     vec3 axis=reflect(-eyeRay,n);
     // Correct parallax at the bright windows and snow line relative to
     // the probe above the roof axis. Distant skylight is directional.
     float reach=mix(13.,3.7,smoothstep(.03,.52,-axis.y));
     vec3 reflected=normalize(axis+(worldPoint-probeOrigin)/reach);
     vec3 reflection=textureLod(envMap,reflected,1.35).rgb;
     #ifdef SZ_ENAMEL
      // Separate sharp varnish and broad pigment lobes. Orange peel
      // perturbs only the outer varnish, not the underlying panel.
      vec3 coat=textureLod(envMap,normalize(reflected+.003*(grain-.5)),.68).rgb;
      float gloss=mix(.086,.79,grazing);
      vec3 pigment=outgoingLight*(.86+.25*reflection)+reflection*reflection*.024;
      outgoingLight=mix(pigment,coat*coat,gloss);
     #elif defined(SZ_MIRROR)
      vec3 silver=textureLod(envMap,reflected,.28).rgb;
      outgoingLight=silver*silver*vec3(.75,.82,.9)+vec3(.012,.017,.024);
     #else
      outgoingLight=mix(outgoingLight,reflection*reflection,mix(reflectivity*.48,.86,grazing));
     #endif
    #endif
    #ifdef SZ_GLASS
     float streak=texture2D(patina,panelPoint.xz*vec2(.61,.76)+panelPoint.y*.044).r;
     diffuseColor.a+=.19*grazing+.024*streak;
     outgoingLight+=vec3(.009,.011,.014)*streak;
     // Keep the heater elements on the curved rear pane. Average over
     // the pixel footprint so the thin copper traces fade with distance.
     float row=(paneLocal.y-.956)*28.;
     float span=max(.035,fwidth(row));
     float track=(1.-smoothstep(.0,.55*span,abs(fract(row+.5)-.5)))*min(1.,.04/span);
     if(paneLocal.z>.91 && row>.5 && row<10.5){
      outgoingLight=mix(outgoingLight,vec3(.033,.016,.009),track);
      diffuseColor.a+=track*.55;
     }
    #elif defined(SZ_LENS)
     vec2 grid=panelPoint.xy*vec2(137.,208.);
     vec2 ribs=cos(6.283*grid)*(1.-smoothstep(vec2(.12),vec2(.7),fwidth(grid)));
     outgoingLight*=.84+.23*ribs.x+.1*ribs.y+.16*salt;
     // Return some light from the caf\xE9 through the tinted prismatic backing.
     outgoingLight+=diffuseColor.rgb*(.065+.055*ribs.y+.095*max(0.,dot(n,normalize(vec3(-4.,5.,1.)))));
     diffuseColor.a+=.13*ribs.x+.16*grazing;
     outgoingLight+=vec3(.16,.095,.041)*pow(max(0.,dot(n,normalize(eyeRay+vec3(-.4,.7,.5)))),48.);
    #elif defined(SZ_TYRE)
     // Keep the 3D grooves dark. Clumps stick mainly to the abrasive
     // contact faces. The lettering and mould lines stay visible.
     float frost=smoothstep(.04,.081,diffuseColor.g)*smoothstep(.42,.78,.55*salt+.45*dust);
     outgoingLight+=diffuseColor.rgb*(.25+.32*grain.r)+vec3(.15,.16,.18)*frost;
    #else
     float axle=panelPoint.z<0.?-1.46:.964;
     vec2 hub=panelPoint.yz-vec2(${i?".288":".255"},axle);
     float radial=length(hub);
     float side=smoothstep(.59,.72,abs(panelPoint.x));
     float mudguard=(1.-smoothstep(.043,.185,abs(radial-.328)))*side;
     float skirt=1.-smoothstep(.22,.62,panelPoint.y+.117*(dust-.5));
     float run=texture2D(patina,vec2(panelPoint.z*.49+panelPoint.y*.13,panelPoint.y*.037)).r;
     float grime=clamp(.65*skirt+.37*mudguard,0.,1.);
     float chalk=smoothstep(.42,.81,.45*salt+.29*run+.26*grain.r);
     vec3 brine=mix(vec3(.041,.032,.029),vec3(.243,.231,.201),chalk);
     outgoingLight=mix(outgoingLight,brine,grime*(.18+.45*chalk)*(.43+.57*dust));
     outgoingLight*=.36+.64*smoothstep(.01,.26,panelPoint.y);
    #endif
   `),i||displayBasic(u)}}
