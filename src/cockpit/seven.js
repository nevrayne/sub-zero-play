function interiorFinish(t){const e=t.userData.weave&&t.shininess<10,a=t.userData.weave||t.map?.wrapS===T.RepeatWrapping,o=paint(t.color.getHex(),t.shininess);if(o.flatShading=!1,o.side=T.DoubleSide,o.map=t.map,t.name==="hornBadge"&&(o.name=t.name,o.metalnessMap=t.map,o.metalness=.88,o.roughness=.34),a){const h=e?"Fabric083":"Leather039";o.normalMap=scan(h,"NormalGL"),o.roughnessMap=scan(h,"Roughness"),o.normalScale.setScalar(e?.39:.32),o.roughness=e?.97:.82,o.sheen=e?.37:.12,o.sheenColor.setHex(e?6512219:4407364)}else!t.map&&t.shininess>=15&&t.shininess<30&&(o.normalMap=scan("Leather037","NormalGL"),o.normalScale.setScalar(.24),o.roughness=.63,o.clearcoat=.08,o.clearcoatRoughness=.46);const c=t.userData.weave&&t.shininess===32;return c&&(o.defines.SEVEN_RIM=1),(c||!t.map&&t.shininess>=12&&t.shininess<30)&&sevenTrim(o,c),o}function sevenTrim(t,e){const a=t.onBeforeCompile;t.customProgramCacheKey=()=>e?"seven-grip":"seven-vinyl",t.onBeforeCompile=o=>{a(o),o.uniforms.pores={value:noise},o.vertexShader=`varying vec3 trimLocal;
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
    #endif
    #include <opaque_fragment>`)}}function dialOptics(t,e){const a=e>=2&&e<6,o=new T.Vector4(0,1,a?e%2?.35:-.35:0,a?.825:.76);t.userData.pointer=o,t.customProgramCacheKey=()=>"seven-instrument",t.onBeforeCompile=c=>{c.uniforms.pointer={value:o},c.uniforms.passLight={value:0},t.userData.spill=c.uniforms.passLight,c.vertexShader=`varying vec3 dialEye;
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
      +vec3(.043,.024,.009)*passLight*exp(-16.*band*band);`).replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}}function buildSeven(t){const e={hands:[],bulbs:[]},a=createSeven(e),o=a.car,c=e.outer,h=new T.Vector3(338,-1095,-247),m=o.getObjectByName("steering_wheel");m.removeFromParent(),m.position.multiplyScalar(1e3).add(h);for(const n of m.children)n.scale.multiplyScalar(1e3);o.position.copy(h),o.scale.setScalar(1e3),interior.add(o,m),block(338,-193,-1170,1406,54,94,black),block(338,-169,-1182,1406,32,55,graphite);const x=new Map,y=new Map,s=new Set([a.needle,e.clockHands,e.seconds,e.hazard,...e.bulbs]);function l(n){if(!n.isMesh)return;const i=n.material;if(i===a.glass){n.visible=!1;return}if(i.isMeshBasicMaterial){a.dialLights.includes(i)||i===e.clockFace?dialOptics(i,i.userData.gaugeIndex):(i.onBeforeCompile=displayBasic,!s.has(i)&&i.map!==e.radio&&!y.has(i)&&y.set(i,i.color.clone()));return}i.transparent||(x.has(i)||x.set(i,interiorFinish(i)),n.material=x.get(i))}o.traverse(l),m.traverse(l);const v=[...a.dialLights,e.clockFace],L=new T.Group;L.position.set(575,-362,-882),L.rotation.set(-.26,-.46,0),interior.add(L),plate(0,0,-12,187,94,10,7,black,L);const D=part(new T.PlaneGeometry(175,85),new T.MeshBasicMaterial({map:t}),0,0,1,L);block(0,-54,-20,17,42,18,black,L);function k(n,i,u,g,r,b){const f=new T.Group;return f.position.set(i,u,g),f.rotation.set(r,b,0),n.add(f),f}const C=k(e.shift,-.055,.201,.091,-1.06,-.48),R=k(e.brake,0,.074,-.25,-Math.PI/2,-.55);function Z(){const{from:n,to:i,phase:u}=driver.shift,g=d=>d?d<0?1:Math.floor((d-1)/2)-1:0,r=d=>d?d>0&&d%2?-1:1:0,b=T.MathUtils.smoothstep,f=T.MathUtils.lerp(g(n),g(i),b(u,.32,.68)),p=r(n)*(1-b(u,0,.34))+r(i)*b(u,.66,1);e.shift.rotation.set(.21*p+cabinMotion.shakeZ,0,-.2*f-cabinMotion.shakeX),e.brake.rotation.x=driver.pull*.32,e.pedal0.rotation.x=clutchTravel()*.475,e.pedal1.rotation.x=foot*.211,e.pedal2.rotation.x=acceleratorTravel*.245}const F=e.hazardButton.position.clone(),B=new T.Vector3(0,0,-.004).applyQuaternion(e.hazardButton.quaternion);let P=-1,M=-1,z=-1,_;function w(n,i){const{pivot:u,a:g}=e.hands[n],r=n<2?1.486*Math.PI:1.7;u.rotation.z=g-(clamp(i,0,1)-.5)*r-(n===2||n===4?Math.PI:0)}function G(){const n=ignition.running;w(0,instruments.rpm/8e3),w(1,instruments.speed/180),w(2,instruments.vacuum),w(3,n?.49*heater:0),w(4,n?1-instruments.litres/fuel.capacity:1),w(5,instruments.volts*.75);const i=Math.floor(Date.now()/1e3);if(n&&i!==z){z=i;const p=new Date(i*1e3),d=p.getSeconds(),S=p.getMinutes()+d/60;[(p.getHours()+S/60)/12,S/60,d/60].forEach((A,q)=>{const E=e.hands[q+6];E.pivot.rotation.z=E.a-tau*A})}for(const p of v){const d=e.hands[p.userData.gaugeIndex],S=d.a-d.pivot.rotation.z;p.userData.pointer.x=sin(S),p.userData.pointer.y=cos(S),p.userData.spill&&(p.userData.spill.value=lampSpill)}const u=Math.floor(odometer/100)%1e4,g=Math.floor(vehicleMileage()/1e3)%1e5;(u!==P||g!==M)&&(P=u,M=g,e.mileage(String(u).padStart(4,"0"),String(g).padStart(5,"0")));const r=n?instruments.light*(.93+.07*instruments.volts):0;for(const[p,d]of y)p.color.copy(d).multiplyScalar(.004+.31*r+.035*lampSpill);for(const p of a.dialLights)p.color.setRGB(.021+.449*r,.029+.395*r,.044+.292*r);a.needle.color.setRGB(.024+.578*r,.03+.48*r,.042+.291*r),e.clockFace.color.setRGB(.021+.361*r,.029+.309*r,.044+.219*r),e.clockHands.color.setRGB(.029+.49*r,.034+.404*r,.045+.243*r),e.seconds.color.setRGB(.018+.38*r,.006+.055*r,.005+.019*r);const b=n&&startup.lampTime<.68;function f(p,d){e.bulbs[p].color.setScalar(d?1:.013)}f(0,b),f(1,n&&(b||rpm<520)),f(2,switches.blink),f(3,n),f(4,n&&autoLights.high),f(5,n&&(b||lever>.12)),f(6,b),f(7,n&&autoLights.fog),f(8,n&&(b||fuel.level<=fuel.reserve)),e.hazard.color.setScalar(switches.blink?1:n?.24:.005),e.hazardButton.position.copy(F).addScaledVector(B,driver.contact("hazard"))}function W(){L.visible=ui.navigation&&radioFocus<.1,D.visible=ignition.running;const n=ignition.running?carMusic.display()||"FM  103.7":"";if(n===_)return;_=n;const i=e.radio,u=i.image,g=u.getContext("2d");g.fillStyle=n?"#140d0b":"#000",g.fillRect(0,0,u.width,u.height),g.font="25px monospace",g.fillStyle="#ffae52",g.textAlign="center",g.fillText(n,128,34,242),i.needsUpdate=!0}return{parked:c,motion:e.motion,installBay:e.installBay,model:a,origin:h,pedals:[e.pedal0,e.pedal1,e.pedal2],bulbs:e.bulbs,rim:m,gripRadius:185,wiperPivot:e.wipe,beamPivot:e.beam,updateTunnel:Z,brakeGrip:R,gearGrip:C,updateCluster:G,updateDashboard:W}}function parkedSeven(){const t=seven.parked,e=new T.HemisphereLight(12376319,4216185,1.15),a=new T.DirectionalLight(16758901,2.1);a.position.set(-4,5,1);const o=new T.DirectionalLight(11324927,.97);o.position.set(2,4,-3),t.add(e,a,o);const c=new T.WebGLCubeRenderTarget(touchDisplay?128:256,{generateMipmaps:!0,minFilter:T.LinearMipmapLinearFilter}),h=new T.CubeCamera(.15,420,c);h.position.set(0,1.08,0);const m=new Map;t.traverse(s=>{if(s.layers.set(4),!s.isMesh)return;const l=s.material;if(!m.has(l)){const v=l.clone();v.envMap&&(v.envMap=c.texture),l===seven.model.green&&(v.shininess=125,v.specular.setHex(6843250)),l===seven.model.glass&&(v.opacity=.42,v.reflectivity=.66),l.isMeshPhongMaterial?parkedFinish(v,l===seven.model.green):v.onBeforeCompile=displayBasic,m.set(l,v)}s.material=m.get(l)});const x=m.get(seven.model.green);let y=!1;return{root:t,prepare(){if(seven.motion.rest(),!y){const s=[];scene.traverseVisible(l=>{l.isPoints&&(l.visible=!1,s.push(l))});try{h.update(renderer,scene),y=!0}finally{for(const l of s)l.visible=!0}}t.quaternion.copy(bodyRotation),t.position.y=-.033,x.color.copy(bodyPaint.linear),uniforms.carShadow.value.set(.18,.16,.68,1)}}}function displayBasic(t){t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}function parkedFinish(t,e,a){const{mirror:o,tyre:c,wheel:h,optics:m,well:x}=t.userData;a&&(t.defines={...t.defines,SZ_YARD:1});const y=e?"ENAMEL":o?"MIRROR":c?"TYRE":h?"WHEEL":x?"WELL":m?"LENS":t.transparent?"GLASS":"TRIM";t.defines={...t.defines,["SZ_"+y]:1},t.customProgramCacheKey=()=>(a?"yard-":"parked-")+y,t.onBeforeCompile=s=>{s.uniforms.patina={value:noise},a&&(s.uniforms.panelFromWorld={value:a.local},s.uniforms.probeOrigin={value:a.origin});const l=`varying vec3 panelPoint,worldPoint;
#ifdef SZ_GLASS
varying vec3 paneLocal;
#endif
`+(h||c?`varying vec3 wheelLocal;
`:"")+(h?`varying vec2 steelFinish;
`:"")+(x?`varying vec2 lining;
`:"");s.vertexShader=(a?`uniform mat4 panelFromWorld;
`:"")+l+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    worldPoint=(modelMatrix*vec4(position,1.)).xyz;
    panelPoint=${a?"(panelFromWorld*vec4(worldPoint,1.)).xyz":"worldPoint"};
    #ifdef SZ_GLASS
     paneLocal=position;
    #elif defined(SZ_TYRE)
     wheelLocal=position;
    #elif defined(SZ_WHEEL)
     wheelLocal=position;
     steelFinish=uv;
    #elif defined(SZ_WELL)
     panelPoint=position;
     lining=uv;
    #endif`),x&&(s.vertexShader=s.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
worldPoint=(modelMatrix*vec4(transformed,1.)).xyz;`)),s.fragmentShader=(a?`uniform vec3 probeOrigin;
`:`const vec3 probeOrigin=vec3(0.,1.08,0.);
`)+l+`uniform sampler2D patina;
`+s.fragmentShader.replace("#include <map_fragment>",`
    #ifdef SZ_TYRE
     vec3 mould=texture2D(map,vMapUv).rgb;
     diffuseColor.rgb*=mould.g*vec3(.94,.97,1.);
    #else
     #include <map_fragment>
    #endif`).replace("#include <specularmap_fragment>",`#include <specularmap_fragment>
    #ifdef SZ_WELL
     specularStrength*=lining.x;
    #endif`).replace("#include <envmap_fragment>",`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 eyeRay=normalize(cameraPosition-worldPoint);
    float grazing=pow(clamp(1.-abs(dot(n,eyeRay)),0.,1.),5.);
    vec2 uv=panelPoint.xz+panelPoint.y*vec2(.72,-.65);
    #if defined(SZ_ENAMEL) || defined(SZ_TRIM)
     // Turn the projection onto the rear valance next to the outlet.
     if(panelPoint.z>1.75&&panelPoint.y<.46)
      uv=panelPoint.xy+panelPoint.z*vec2(.33,.51);
    #endif
    #ifdef SZ_TYRE
     uv=wheelLocal.zy*1.6+wheelLocal.x*vec2(.56,1.35);
    #elif defined(SZ_WHEEL)
     uv=wheelLocal.yz*3.48+wheelLocal.xz*.19;
    #elif defined(SZ_WELL)
     vec2 hub=panelPoint.yz-vec2(.288,panelPoint.z<0.?-1.46:.964);
     float outboard=smoothstep(.48,.81,abs(panelPoint.x));
     float trailing=smoothstep(.13,.35,hub.y);
     float crown=smoothstep(.05,.4,hub.x);
     // Unroll around the axle. A planar projection stretches individual
     // salt grains into lines as the side walls turn into the crown.
     float radius=length(hub);
     float arc=.352*atan(hub.y,hub.x+.0001);
     vec2 curved=vec2(panelPoint.x-.48*radius,arc);
     // Keep the sill and the boot floor in planar coordinates. The arc
     // projection collapses into stripes beyond the two wheel openings.
     float tub=step(.525,abs(panelPoint.x))*step(.275,radius)*step(.25,panelPoint.y)*step(abs(hub.y),.395);
     uv=mix(uv,curved,tub);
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
     #if !defined(SZ_WHEEL) && !defined(SZ_WELL)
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
     #elif defined(SZ_WELL)
      // The reflection probe is above the roof. Attenuate its sky and
      // lamps inside the recess. Low angles pick up the snow outside.
      vec3 sheen=textureLod(envMap,normalize(reflected+.062*(grain-.5)),4.9-3.*lining.x).rgb;
      float opening=.24+.57*outboard+.19*max(-axis.y,0.);
      float metal=(1.-tub)*smoothstep(.13,.5,lining.x);
      outgoingLight+=sheen*sheen*opening*(.008+.32*lining.x+.23*grazing+metal*(.14+.62*grazing));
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
    #elif defined(SZ_WELL)
     // Snow bounce favours the downward faces. Occlusion increases
     // towards the engine bay and immediately above the tread.
     float sky=.5+.5*n.y;
     float access=(.54+.46*outboard)*(1.-.4*crown);
     float bounce=.022+.34*(1.-sky)*(1.-sky)+.076*abs(n.x);
     float spray=lining.y*(.26+.73*trailing+.19*outboard);
     float streak=texture2D(patina,vec2(uv.x*.67+uv.y*.13,uv.y*.084)).r;
     vec3 grit=texture2D(patina,2.95*panelPoint.zy+panelPoint.x*vec2(1.62,2.31)).rgb;
     float brine=smoothstep(.46,.79,.23*streak+.26*grain.r+.24*salt+.16*dust+.11*grit.b);
     float chip=smoothstep(.57,.82,.29*grain.r+.17*salt+.54*grit.r);
     float rust=smoothstep(.17,.3,lining.x)*(1.-smoothstep(.34,.45,lining.x))*chip;
     outgoingLight+=diffuseColor.rgb*vec3(.66,.8,1.)*bounce;
     outgoingLight*=access*(.47+.26*grain.r+.29*salt+.28*dust+.21*grit.g);
     outgoingLight=mix(outgoingLight,vec3(.054,.03,.017)*access,rust*.46);
     outgoingLight=mix(outgoingLight,vec3(.13,.12,.11)*access,spray*brine*(.48+.38*chip));
     // Under the shell, waxy sealer and darkened steel trap road dust.
     // Thin, rubbed zinc picks up the broad reflection of the snow.
     float underside=(1.-tub)*(1.-smoothstep(.39,.55,panelPoint.y));
     float exposed=smoothstep(.03,.16,diffuseColor.g);
     float worn=smoothstep(.42,.79,.32*grain.g+.43*grit.b+.25*salt);
     float damp=smoothstep(.44,.67,.29*dust+.24*grain.g+.27*salt+.2*grit.r);
     float returnLight=max(0.,-n.y);
     float shine=lining.x*exposed*returnLight*(.42+.58*grit.g);
     outgoingLight+=underside*shine*shine*vec3(.24,.26,.29);
     outgoingLight*=1.+underside*(.54*grit.g-.29-.37*damp-.25*sky);
     outgoingLight=mix(outgoingLight,vec3(.081,.042,.022)*(.25+.75*grain.r),
      underside*lining.y*exposed*worn*(.44+.48*chip));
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
     vec2 hub=panelPoint.yz-vec2(${a?".288":".255"},axle);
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
   `),a||displayBasic(s)}}
