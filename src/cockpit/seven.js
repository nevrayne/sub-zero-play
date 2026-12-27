function interiorFinish(t){const e=t.userData.weave&&t.shininess<10,c=t.userData.weave||t.map?.wrapS===T.RepeatWrapping,o=paint(t.color.getHex(),t.shininess);if(o.flatShading=!1,o.side=T.DoubleSide,o.map=t.map,c){const v=e?"Fabric083":"Leather039";o.normalMap=scan(v,"NormalGL"),o.roughnessMap=scan(v,"Roughness"),o.normalScale.setScalar(e?.39:.32),o.roughness=e?.97:.82,o.sheen=e?.37:.12,o.sheenColor.setHex(e?6512219:4407364)}else!t.map&&t.shininess>=15&&t.shininess<30&&(o.normalMap=scan("Leather037","NormalGL"),o.normalScale.setScalar(.24),o.roughness=.63,o.clearcoat=.08,o.clearcoatRoughness=.46);const r=t.userData.weave&&t.shininess===32;return r&&(o.defines.SEVEN_RIM=1),(r||!t.map&&t.shininess>=12&&t.shininess<30)&&sevenTrim(o,r),o}function sevenTrim(t,e){const c=t.onBeforeCompile;t.customProgramCacheKey=()=>e?"seven-grip":"seven-vinyl",t.onBeforeCompile=o=>{c(o),o.uniforms.pores={value:noise},o.vertexShader=`varying vec3 trimLocal;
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
    #include <opaque_fragment>`)}}function dialOptics(t,e){const c=e>=2&&e<6,o=new T.Vector4(0,1,c?e%2?.35:-.35:0,c?.825:.76);t.userData.pointer=o,t.customProgramCacheKey=()=>"seven-instrument",t.onBeforeCompile=r=>{r.uniforms.pointer={value:o},r.uniforms.passLight={value:0},t.userData.spill=r.uniforms.passLight,r.vertexShader=`varying vec3 dialEye;
`+r.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   dialEye=-mvPosition.xyz;`),r.fragmentShader=`varying vec3 dialEye;uniform vec4 pointer;uniform float passLight;
`+r.fragmentShader.replace("#include <map_fragment>",`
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
      +vec3(.043,.024,.009)*passLight*exp(-16.*band*band);`).replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}}function buildSeven(t){const e={hands:[],bulbs:[]},c=createSeven(e),o=c.car,r=e.outer;r.add(o.clone());const v=new T.Vector3(338,-1095,-247),b=o.getObjectByName("steering_wheel");b.removeFromParent(),b.position.multiplyScalar(1e3).add(v);for(const a of b.children)a.scale.multiplyScalar(1e3);o.position.copy(v),o.scale.setScalar(1e3),interior.add(o,b),block(338,-193,-1170,1406,54,94,black),block(338,-169,-1182,1406,32,55,graphite);const x=new Map;function M(a){if(!a.isMesh)return;const n=a.material;if(n===c.glass||n===c.leftMirror||n===c.rightMirror){a.visible=!1;return}if(n.isMeshBasicMaterial){c.dialLights.includes(n)||n===e.clockFace?dialOptics(n,n.userData.gaugeIndex):n.onBeforeCompile=displayBasic;return}n.transparent||(x.has(n)||x.set(n,interiorFinish(n)),a.material=x.get(n))}o.traverse(M),b.traverse(M);const L=[...c.dialLights,e.clockFace],p=new T.Group;p.position.set(575,-362,-882),p.rotation.set(-.26,-.46,0),interior.add(p),plate(0,0,-12,187,94,10,7,black,p),part(new T.PlaneGeometry(175,85),new T.MeshBasicMaterial({map:t}),0,0,1,p),block(0,-54,-20,17,42,18,black,p);function i(a,n,u,d,m,s){const g=new T.Group;return g.position.set(n,u,d),g.rotation.set(m,s,0),a.add(g),g}const f=i(e.shift,-.055,.201,.091,-1.06,-.48),P=i(e.brake,0,.074,-.25,-Math.PI/2,-.55);function R(){const{from:a,to:n,phase:u}=driver.shift,d=l=>l?l<0?1:Math.floor((l-1)/2)-1:0,m=l=>l?l>0&&l%2?-1:1:0,s=T.MathUtils.smoothstep,g=T.MathUtils.lerp(d(a),d(n),s(u,.32,.68)),h=m(a)*(1-s(u,0,.34))+m(n)*s(u,.66,1);e.shift.rotation.set(.21*h+cabinMotion.shakeZ,0,-.2*g-cabinMotion.shakeX),e.brake.rotation.x=driver.pull*.32,e.pedal0.rotation.x=clutchTravel()*.475,e.pedal1.rotation.x=foot*.211,e.pedal2.rotation.x=acceleratorTravel*.245}const B=e.hazardButton.position.clone(),E=new T.Vector3(0,0,-.004).applyQuaternion(e.hazardButton.quaternion);let k=-1,D=-1,z=-1,_;function S(a,n){const{pivot:u,a:d}=e.hands[a],m=a<2?1.486*Math.PI:1.7;u.rotation.z=d-(clamp(n,0,1)-.5)*m-(a===2||a===4?Math.PI:0)}function F(){const a=startup.powered,n=ignition.running;S(0,instruments.rpm/8e3),S(1,instruments.speed/180),S(2,instruments.vacuum),S(3,a?.49*heater:0),S(4,1-instruments.litres/fuel.capacity),S(5,instruments.volts*.75);const u=Math.floor(Date.now()/1e3);if(u!==z){z=u;const l=new Date(u*1e3),y=l.getSeconds(),w=l.getMinutes()+y/60;[(l.getHours()+w/60)/12,w/60,y/60].forEach((N,V)=>{const C=e.hands[V+6];C.pivot.rotation.z=C.a-tau*N})}for(const l of L){const y=e.hands[l.userData.gaugeIndex],w=y.a-y.pivot.rotation.z;l.userData.pointer.x=sin(w),l.userData.pointer.y=cos(w),l.userData.spill&&(l.userData.spill.value=lampSpill)}const d=Math.floor(odometer/100)%1e4,m=Math.floor(vehicleMileage()/1e3)%1e5;(d!==k||m!==D)&&(k=d,D=m,e.mileage(String(d).padStart(4,"0"),String(m).padStart(5,"0")));const s=instruments.light*(startup.cranking?.48:.93+.07*instruments.volts);for(const l of c.dialLights)l.color.setRGB(.021+.449*s,.029+.395*s,.044+.292*s);c.needle.color.setRGB(.024+.578*s,.03+.48*s,.042+.291*s),e.clockFace.color.setRGB(.021+.361*s,.029+.309*s,.044+.219*s),e.clockHands.color.setRGB(.029+.49*s,.034+.404*s,.045+.243*s),e.seconds.color.setRGB(.018+.38*s,.006+.055*s,.005+.019*s);const g=a&&startup.lampTime<.68;function h(l,y){e.bulbs[l].color.setScalar(y?1:.013)}h(0,a&&(g||!n)),h(1,a&&(g||rpm<520)),h(2,switches.blink),h(3,n),h(4,n&&autoLights.high),h(5,a&&(g||lever>.12)),h(6,a&&(g||!n)),h(7,autoLights.fog),h(8,a&&(g||fuel.level<=fuel.reserve)),e.hazard.color.setScalar(switches.blink?1:a?.32:.12),e.hazardButton.position.copy(B).addScaledVector(E,driver.contact("hazard"))}function G(){p.visible=ui.navigation&&radioFocus<.1;const a=startup.powered?carMusic.display()||"FM  103.7":"";if(a===_)return;_=a;const n=e.radio,u=n.image,d=u.getContext("2d");d.fillStyle="#140d0b",d.fillRect(0,0,u.width,u.height),d.font="25px monospace",d.fillStyle="#ffae52",d.textAlign="center",d.fillText(a,128,34,242),n.needsUpdate=!0}return{parked:r,model:c,origin:v,pedals:[e.pedal0,e.pedal1,e.pedal2],bulbs:e.bulbs,rim:b,gripRadius:185,wiperPivot:e.wipe,beamPivot:e.beam,updateTunnel:R,brakeGrip:P,gearGrip:f,updateCluster:F,updateDashboard:G}}function parkedSeven(){const t=seven.parked,e=new T.MeshPhongMaterial({color:1645084,shininess:24});for(const p of blades){const i=p.pivot.clone();i.rotation.set(Math.atan2(.423,.418),0,p.park),i.scale.setScalar(.001);const f=(p.pivot.position.x-seven.origin.x)*.001;i.position.set(f,.957,.055*(f/.743)**2-.979),i.translateY(p.pivot.position.y*.001);for(const P of i.children)P.material=e;t.add(i)}const c=new T.HemisphereLight(12376319,4216185,1.15),o=new T.DirectionalLight(16758901,2.1);o.position.set(-4,5,1);const r=new T.DirectionalLight(11324927,.97);r.position.set(2,4,-3),t.add(c,o,r);const v=new T.WebGLCubeRenderTarget(touchDisplay?128:256,{generateMipmaps:!0,minFilter:T.LinearMipmapLinearFilter}),b=new T.CubeCamera(.15,420,v);b.position.set(0,1.08,0);const x=new Map;t.traverse(p=>{if(p.layers.set(4),!p.isMesh)return;const i=p.material;if(!x.has(i)){const f=i.clone();(i===seven.model.leftMirror||i===seven.model.rightMirror)&&f.color.setHex(4609399),f.envMap&&(f.envMap=v.texture),i===seven.model.green&&(f.shininess=125,f.specular.setHex(6843250)),i===seven.model.glass&&(f.opacity=.42,f.reflectivity=.66),i.isMeshPhongMaterial?parkedFinish(f,i===seven.model.green):f.onBeforeCompile=displayBasic,x.set(i,f)}p.material=x.get(i)});const M=x.get(seven.model.green);let L=!1;return{root:t,prepare(){if(!L){const p=[];scene.traverseVisible(i=>{i.isPoints&&(i.visible=!1,p.push(i))});try{b.update(renderer,scene),L=!0}finally{for(const i of p)i.visible=!0}}t.quaternion.copy(bodyRotation),t.position.y=-.033,M.color.copy(bodyPaint.linear),uniforms.carShadow.value.set(.18,.16,.68,1)}}}function displayBasic(t){t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}function parkedFinish(t,e){const c=t.emissive?.r>.12&&t.shininess===70,o=e?"ENAMEL":t.transparent?"GLASS":c?"LENS":"TRIM";t.defines={...t.defines,["SZ_"+o]:1},t.customProgramCacheKey=()=>"parked-"+o,t.onBeforeCompile=r=>{r.uniforms.patina={value:noise},r.vertexShader=`varying vec3 panelPoint;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 panelPoint=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`varying vec3 panelPoint;uniform sampler2D patina;
`+r.fragmentShader.replace("#include <envmap_fragment>",`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 eyeRay=normalize(cameraPosition-panelPoint);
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
     vec3 reflected=normalize(axis+(panelPoint-vec3(0.,1.08,0.))/reach);
     vec3 reflection=textureLod(envMap,reflected,1.35).rgb;
     #ifdef SZ_ENAMEL
      // Separate sharp varnish and broad pigment lobes. Orange peel
      // perturbs only the outer varnish, not the underlying panel.
      vec3 coat=textureLod(envMap,normalize(reflected+.012*(grain-.5)),.4).rgb;
      float gloss=mix(.086,.79,grazing);
      vec3 pigment=outgoingLight*(.86+.25*reflection)+reflection*reflection*.024;
      outgoingLight=mix(pigment,coat*coat,gloss);
     #else
      outgoingLight=mix(outgoingLight,reflection*reflection,mix(reflectivity*.48,.86,grazing));
     #endif
    #endif
    #ifdef SZ_GLASS
     float streak=texture2D(patina,panelPoint.xz*vec2(.61,.76)+panelPoint.y*.044).r;
     diffuseColor.a+=.19*grazing+.042*streak;
     outgoingLight+=vec3(.017,.022,.03)*streak;
    #elif defined(SZ_LENS)
     vec2 grid=panelPoint.xy*vec2(178.,236.);
     vec2 ribs=cos(6.283*grid)*(1.-smoothstep(vec2(.12),vec2(.7),fwidth(grid)));
     outgoingLight*=.77+.17*ribs.x+.12*ribs.y+.16*salt;
     outgoingLight+=vec3(.16,.095,.041)*pow(max(0.,dot(n,normalize(eyeRay+vec3(-.4,.7,.5)))),48.);
    #else
     float axle=panelPoint.z<0.?-1.46:.964;
     vec2 hub=panelPoint.yz-vec2(.273,axle);
     float radial=length(hub);
     float side=smoothstep(.59,.72,abs(panelPoint.x));
     float mudguard=(1.-smoothstep(.043,.185,abs(radial-.328)))*side;
     float skirt=1.-smoothstep(.22,.62,panelPoint.y+.117*(dust-.5));
     float run=texture2D(patina,vec2(panelPoint.z*.49+panelPoint.y*.13,panelPoint.y*.037)).r;
     float grime=clamp(.65*skirt+.37*mudguard,0.,1.);
     float chalk=smoothstep(.42,.81,.45*salt+.29*run+.26*grain.r);
     vec3 brine=mix(vec3(.041,.032,.029),vec3(.243,.231,.201),chalk);
     outgoingLight=mix(outgoingLight,brine,grime*(.18+.45*chalk)*(.43+.57*dust));
     #ifdef SZ_TRIM
      if(radial<.293&&abs(panelPoint.x)>.59){
       float edge=smoothstep(.17,.198,radial);
       float tread=abs(fract(atan(hub.x,hub.y)*7.639+panelPoint.x*4.)-.5);
       outgoingLight*=1.-edge*.24+.09*grain.r;
       outgoingLight+=vec3(.123,.14,.16)*smoothstep(.24,.277,radial)*smoothstep(.25,.46,tread)*dust;
      }
     #endif
     outgoingLight*=.36+.64*smoothstep(.01,.26,panelPoint.y);
    #endif
   `),displayBasic(r)}}
