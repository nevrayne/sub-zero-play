function interiorFinish(t){const e=t.userData.weave&&t.shininess<10,n=t.userData.weave||t.map?.wrapS===T.RepeatWrapping,o=paint(t.color.getHex(),t.shininess);if(o.flatShading=!1,o.side=T.DoubleSide,o.map=t.map,n){const u=e?"Fabric083":"Leather039";o.normalMap=scan(u,"NormalGL"),o.roughnessMap=scan(u,"Roughness"),o.normalScale.setScalar(e?.39:.32),o.roughness=e?.97:.82,o.sheen=e?.37:.12,o.sheenColor.setHex(e?6512219:4407364)}else!t.map&&t.shininess>=15&&t.shininess<30&&(o.normalMap=scan("Leather037","NormalGL"),o.normalScale.setScalar(.24),o.roughness=.63,o.clearcoat=.08,o.clearcoatRoughness=.46);const c=t.userData.weave&&t.shininess===32;return c&&(o.defines.SEVEN_RIM=1),(c||!t.map&&t.shininess>=12&&t.shininess<30)&&sevenTrim(o,c),o}function sevenTrim(t,e){const n=t.onBeforeCompile;t.customProgramCacheKey=()=>e?"seven-grip":"seven-vinyl",t.onBeforeCompile=o=>{n(o),o.uniforms.pores={value:noise},o.vertexShader=`varying vec3 trimLocal;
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
    #include <opaque_fragment>`)}}function dialOptics(t,e){const n=e>=2&&e<6,o=new T.Vector4(0,1,n?e%2?.35:-.35:0,n?.825:.76);t.userData.pointer=o,t.customProgramCacheKey=()=>"seven-instrument",t.onBeforeCompile=c=>{c.uniforms.pointer={value:o},c.uniforms.passLight={value:0},t.userData.spill=c.uniforms.passLight,c.vertexShader=`varying vec3 dialEye;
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
      +vec3(.043,.024,.009)*passLight*exp(-16.*band*band);`).replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}}function buildSeven(t){const e={hands:[],bulbs:[]},n=createSeven(e),o=n.car,c=e.outer,u=new T.Vector3(338,-1095,-247),d=o.getObjectByName("steering_wheel");d.removeFromParent(),d.position.multiplyScalar(1e3).add(u);for(const i of d.children)i.scale.multiplyScalar(1e3);o.position.copy(u),o.scale.setScalar(1e3),interior.add(o,d),block(338,-193,-1170,1406,54,94,black),block(338,-169,-1182,1406,32,55,graphite);const y=new Map;function f(i){if(!i.isMesh)return;const a=i.material;if(a===n.glass){i.visible=!1;return}if(a.isMeshBasicMaterial){n.dialLights.includes(a)||a===e.clockFace?dialOptics(a,a.userData.gaugeIndex):a.onBeforeCompile=displayBasic;return}a.transparent||(y.has(a)||y.set(a,interiorFinish(a)),i.material=y.get(a))}o.traverse(f),d.traverse(f);const h=[...n.dialLights,e.clockFace],r=new T.Group;r.position.set(575,-362,-882),r.rotation.set(-.26,-.46,0),interior.add(r),plate(0,0,-12,187,94,10,7,black,r),part(new T.PlaneGeometry(175,85),new T.MeshBasicMaterial({map:t}),0,0,1,r),block(0,-54,-20,17,42,18,black,r);function m(i,a,g,p,x,s){const v=new T.Group;return v.position.set(a,g,p),v.rotation.set(x,s,0),i.add(v),v}const D=m(e.shift,-.055,.201,.091,-1.06,-.48),C=m(e.brake,0,.074,-.25,-Math.PI/2,-.55);function E(){const{from:i,to:a,phase:g}=driver.shift,p=l=>l?l<0?1:Math.floor((l-1)/2)-1:0,x=l=>l?l>0&&l%2?-1:1:0,s=T.MathUtils.smoothstep,v=T.MathUtils.lerp(p(i),p(a),s(g,.32,.68)),b=x(i)*(1-s(g,0,.34))+x(a)*s(g,.66,1);e.shift.rotation.set(.21*b+cabinMotion.shakeZ,0,-.2*v-cabinMotion.shakeX),e.brake.rotation.x=driver.pull*.32,e.pedal0.rotation.x=clutchTravel()*.475,e.pedal1.rotation.x=foot*.211,e.pedal2.rotation.x=acceleratorTravel*.245}const R=e.hazardButton.position.clone(),F=new T.Vector3(0,0,-.004).applyQuaternion(e.hazardButton.quaternion);let k=-1,M=-1,P=-1,z;function w(i,a){const{pivot:g,a:p}=e.hands[i],x=i<2?1.486*Math.PI:1.7;g.rotation.z=p-(clamp(a,0,1)-.5)*x-(i===2||i===4?Math.PI:0)}function G(){const i=startup.powered,a=ignition.running;w(0,instruments.rpm/8e3),w(1,instruments.speed/180),w(2,instruments.vacuum),w(3,i?.49*heater:0),w(4,1-instruments.litres/fuel.capacity),w(5,instruments.volts*.75);const g=Math.floor(Date.now()/1e3);if(g!==P){P=g;const l=new Date(g*1e3),L=l.getSeconds(),S=l.getMinutes()+L/60;[(l.getHours()+S/60)/12,S/60,L/60].forEach((B,V)=>{const _=e.hands[V+6];_.pivot.rotation.z=_.a-tau*B})}for(const l of h){const L=e.hands[l.userData.gaugeIndex],S=L.a-L.pivot.rotation.z;l.userData.pointer.x=sin(S),l.userData.pointer.y=cos(S),l.userData.spill&&(l.userData.spill.value=lampSpill)}const p=Math.floor(odometer/100)%1e4,x=Math.floor(vehicleMileage()/1e3)%1e5;(p!==k||x!==M)&&(k=p,M=x,e.mileage(String(p).padStart(4,"0"),String(x).padStart(5,"0")));const s=instruments.light*(startup.cranking?.48:.93+.07*instruments.volts);for(const l of n.dialLights)l.color.setRGB(.021+.449*s,.029+.395*s,.044+.292*s);n.needle.color.setRGB(.024+.578*s,.03+.48*s,.042+.291*s),e.clockFace.color.setRGB(.021+.361*s,.029+.309*s,.044+.219*s),e.clockHands.color.setRGB(.029+.49*s,.034+.404*s,.045+.243*s),e.seconds.color.setRGB(.018+.38*s,.006+.055*s,.005+.019*s);const v=i&&startup.lampTime<.68;function b(l,L){e.bulbs[l].color.setScalar(L?1:.013)}b(0,i&&(v||!a)),b(1,i&&(v||rpm<520)),b(2,switches.blink),b(3,a),b(4,a&&autoLights.high),b(5,i&&(v||lever>.12)),b(6,i&&(v||!a)),b(7,autoLights.fog),b(8,i&&(v||fuel.level<=fuel.reserve)),e.hazard.color.setScalar(switches.blink?1:i?.32:.12),e.hazardButton.position.copy(R).addScaledVector(F,driver.contact("hazard"))}function Z(){r.visible=ui.navigation&&radioFocus<.1;const i=startup.powered?carMusic.display()||"FM  103.7":"";if(i===z)return;z=i;const a=e.radio,g=a.image,p=g.getContext("2d");p.fillStyle="#140d0b",p.fillRect(0,0,g.width,g.height),p.font="25px monospace",p.fillStyle="#ffae52",p.textAlign="center",p.fillText(i,128,34,242),a.needsUpdate=!0}return{parked:c,model:n,origin:u,pedals:[e.pedal0,e.pedal1,e.pedal2],bulbs:e.bulbs,rim:d,gripRadius:185,wiperPivot:e.wipe,beamPivot:e.beam,updateTunnel:E,brakeGrip:C,gearGrip:D,updateCluster:G,updateDashboard:Z}}function parkedSeven(){const t=seven.parked,e=new T.HemisphereLight(12376319,4216185,1.15),n=new T.DirectionalLight(16758901,2.1);n.position.set(-4,5,1);const o=new T.DirectionalLight(11324927,.97);o.position.set(2,4,-3),t.add(e,n,o);const c=new T.WebGLCubeRenderTarget(touchDisplay?128:256,{generateMipmaps:!0,minFilter:T.LinearMipmapLinearFilter}),u=new T.CubeCamera(.15,420,c);u.position.set(0,1.08,0);const d=new Map;t.traverse(h=>{if(h.layers.set(4),!h.isMesh)return;const r=h.material;if(!d.has(r)){const m=r.clone();m.envMap&&(m.envMap=c.texture),r===seven.model.green&&(m.shininess=125,m.specular.setHex(6843250)),r===seven.model.glass&&(m.opacity=.42,m.reflectivity=.66),r.isMeshPhongMaterial?parkedFinish(m,r===seven.model.green):m.onBeforeCompile=displayBasic,d.set(r,m)}h.material=d.get(r)});const y=d.get(seven.model.green);let f=!1;return{root:t,prepare(){if(!f){const h=[];scene.traverseVisible(r=>{r.isPoints&&(r.visible=!1,h.push(r))});try{u.update(renderer,scene),f=!0}finally{for(const r of h)r.visible=!0}}t.quaternion.copy(bodyRotation),t.position.y=-.033,y.color.copy(bodyPaint.linear),uniforms.carShadow.value.set(.18,.16,.68,1)}}}function displayBasic(t){t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}function parkedFinish(t,e,n){const{mirror:o,tyre:c,wheel:u,optics:d}=t.userData;n&&(t.defines={...t.defines,SZ_YARD:1});const y=e?"ENAMEL":o?"MIRROR":c?"TYRE":u?"WHEEL":d?"LENS":t.transparent?"GLASS":"TRIM";t.defines={...t.defines,["SZ_"+y]:1},t.customProgramCacheKey=()=>(n?"yard-":"parked-")+y,t.onBeforeCompile=f=>{f.uniforms.patina={value:noise},n&&(f.uniforms.panelFromWorld={value:n.local},f.uniforms.probeOrigin={value:n.origin});const h=`varying vec3 panelPoint,worldPoint;
#ifdef SZ_GLASS
varying vec3 paneLocal;
#endif
`+(u?`varying vec3 wheelLocal; varying vec2 steelFinish;
`:"");f.vertexShader=(n?`uniform mat4 panelFromWorld;
`:"")+h+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    worldPoint=(modelMatrix*vec4(position,1.)).xyz;
    panelPoint=${n?"(panelFromWorld*vec4(worldPoint,1.)).xyz":"worldPoint"};
    #ifdef SZ_GLASS
     paneLocal=position;
    #elif defined(SZ_WHEEL)
     wheelLocal=position;
     steelFinish=uv;
    #endif`),f.fragmentShader=(n?`uniform vec3 probeOrigin;
`:`const vec3 probeOrigin=vec3(0.,1.08,0.);
`)+h+`uniform sampler2D patina;
`+f.fragmentShader.replace("#include <map_fragment>",`
    #ifdef SZ_TYRE
     vec3 mould=texture2D(map,vMapUv).rgb;
     diffuseColor.rgb*=mould.g*vec3(.94,.97,1.);
    #else
     #include <map_fragment>
    #endif`).replace("#include <envmap_fragment>",`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 eyeRay=normalize(cameraPosition-worldPoint);
    float grazing=pow(clamp(1.-abs(dot(n,eyeRay)),0.,1.),5.);
    vec2 uv=panelPoint.xz+panelPoint.y*vec2(.72,-.65);
    #ifdef SZ_TYRE
     uv=panelPoint.zy*1.6+panelPoint.x*vec2(.56,1.35);
    #elif defined(SZ_WHEEL)
     uv=wheelLocal.yz*3.48+panelPoint.xz*.19;
    #endif
    vec3 grain=texture2D(patina,uv*.39).rgb;
    float dust=texture2D(patina,uv*.083).r;
    float salt=texture2D(patina,uv*1.04).r;
    #ifdef USE_ENVMAP
     vec3 axis=reflect(-eyeRay,n);
     // Correct parallax at the bright windows and snow line relative to
     // the probe above the roof axis. Distant skylight is directional.
     float reach=mix(13.,3.7,smoothstep(.03,.52,-axis.y));
     vec3 reflected=normalize(axis+(worldPoint-probeOrigin)/reach);
     #ifndef SZ_WHEEL
      vec3 reflection=textureLod(envMap,reflected,1.35).rgb;
     #endif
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
     #elif defined(SZ_WHEEL)
      float gloss=steelFinish.x;
      float exposed=smoothstep(.018,.39,diffuseColor.g);
      float blur=mix(4.7,1.67,smoothstep(.15,.55,gloss))+.36*grain.g;
      vec3 zinc=textureLod(envMap,normalize(reflected+.036*(grain-.5)),blur).rgb;
      outgoingLight=mix(outgoingLight,zinc*zinc,exposed*(.038+.84*gloss+.34*grazing));
     #else
      outgoingLight=mix(outgoingLight,reflection*reflection,mix(reflectivity*.48,.86,grazing));
     #endif
    #endif
    #ifdef SZ_GLASS
     float streak=texture2D(patina,panelPoint.xz*vec2(.61,.76)+panelPoint.y*.044).r;
     diffuseColor.a+=.19*grazing+.024*streak;
     #ifdef SZ_YARD
      vec2 edgeUV=vec2(panelPoint.y,panelPoint.x+.22*panelPoint.z);
      float rim=1.-smoothstep(.0,.105,min(abs(panelPoint.y-.948),abs(panelPoint.y-1.355)));
      float crystal=rim*smoothstep(.19,.89,texture2D(patina,edgeUV*2.7).g);
      diffuseColor.a+=.26*crystal;
      outgoingLight=mix(outgoingLight,vec3(.116,.144,.172),.52*crystal);
     #else
      outgoingLight+=vec3(.009,.011,.014)*streak;
     #endif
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
     diffuseColor.a+=.13*ribs.x+.16*grazing;
     #ifndef SZ_YARD
     // Return some light from the caf\xE9 through the tinted prismatic backing.
     outgoingLight+=diffuseColor.rgb*(.065+.055*ribs.y+.095*max(0.,dot(n,normalize(vec3(-4.,5.,1.)))));
     outgoingLight+=vec3(.16,.095,.041)*pow(max(0.,dot(n,normalize(eyeRay+vec3(-.4,.7,.5)))),48.);
     #endif
    #elif defined(SZ_WHEEL)
     // Oxide at broken paint, socket contact and the exposed half-shaft.
     // Keep salt in the bead well and recesses, away from polished edges.
     float r=length(wheelLocal.yz);
     float well=1.-smoothstep(.001,.018,abs(r-.159));
     vec3 fleck=texture2D(patina,uv*2.41+wheelLocal.x*vec2(4.,3.)).rgb;
     float stain=.27*grain.r+.31*salt+.24*dust+.18*fleck.g;
     float oxide=steelFinish.y*smoothstep(.43,.75,.66*stain+.34*fleck.r);
     float powder=(.064+.18*well+.085*steelFinish.y)*smoothstep(.51,.89,stain);
     float sky=smoothstep(-.5,1.,n.y);
     outgoingLight+=diffuseColor.rgb*vec3(.78,.89,1.)*(.018+.12*sky*sky);
     outgoingLight*=.55+.33*fleck.r+.12*dust+.12*grain.r;
     outgoingLight=mix(outgoingLight,vec3(.076,.036,.018)*(.27+fleck.g),oxide*.85);
     outgoingLight=mix(outgoingLight,vec3(.23,.22,.21),powder*smoothstep(.025,.34,diffuseColor.g));
     // Contact shade below the cone seats, around the centre bore and
     // on the inner lip. Fade it out over the exposed faces of the heads.
     vec2 q=abs(wheelLocal.yz);
     float lug=length(vec2(max(q.x,q.y)-.049,min(q.x,q.y)));
     float contact=.56*(1.-smoothstep(.010,.017,lug))+.46*(1.-smoothstep(.029,.039,r));
     outgoingLight*=1.-contact*(1.-smoothstep(.038,.048,wheelLocal.x));
     outgoingLight*=1.-.24*well*(.6+.4*dust);
     outgoingLight*=.75+.25*smoothstep(.08,.27,panelPoint.y);
    #elif defined(SZ_TYRE)
     // Work snow into the sipes and salt into the texture of the rubber.
     // Embossed lettering catches the yard light through the bump map.
     float frost=mould.b*smoothstep(.29,.64,.65*salt+.35*dust);
     float sky=smoothstep(-.45,.9,n.y);
     float grainLight=.16+.18*grain.r+.23*salt+.27*sky;
     outgoingLight+=diffuseColor.rgb*(grainLight+.52*grazing)+vec3(.34,.38,.43)*frost;
     outgoingLight*=.45+.55*smoothstep(.0,.105,panelPoint.y);
    #else
     float axle=panelPoint.z<0.?-1.46:.964;
     vec2 hub=panelPoint.yz-vec2(${n?".288":".255"},axle);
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
   `),n||displayBasic(f)}}
