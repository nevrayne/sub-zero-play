function interiorFinish(o){const e=o.userData.weave&&o.shininess<10,l=o.userData.weave||o.map?.wrapS===T.RepeatWrapping,t=paint(o.color.getHex(),o.shininess);if(t.flatShading=!1,t.side=T.DoubleSide,t.map=o.map,l){const v=e?"Fabric083":"Leather039";t.normalMap=scan(v,"NormalGL"),t.roughnessMap=scan(v,"Roughness"),t.normalScale.setScalar(e?.39:.32),t.roughness=e?.97:.82,t.sheen=e?.37:.12,t.sheenColor.setHex(e?6512219:4407364)}else!o.map&&o.shininess>=15&&o.shininess<30&&(t.normalMap=scan("Leather037","NormalGL"),t.normalScale.setScalar(.24),t.roughness=.63,t.clearcoat=.08,t.clearcoatRoughness=.46);const c=o.userData.weave&&o.shininess===32;return c&&(t.defines.SEVEN_RIM=1),(c||!o.map&&o.shininess>=12&&o.shininess<30)&&sevenTrim(t,c),t}function sevenTrim(o,e){const l=o.onBeforeCompile;o.customProgramCacheKey=()=>e?"seven-grip":"seven-vinyl",o.onBeforeCompile=t=>{l(t),t.uniforms.pores={value:noise},t.vertexShader=`varying vec3 trimLocal;
`+t.vertexShader.replace("#include <project_vertex>",`trimLocal=position;
#include <project_vertex>`),t.fragmentShader=`uniform sampler2D pores; varying vec3 trimLocal;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
    #include <opaque_fragment>`)}}function dialOptics(o,e){const l=e>=2&&e<6,t=new T.Vector4(0,1,l?e%2?.35:-.35:0,l?.825:.76);o.userData.pointer=t,o.customProgramCacheKey=()=>"seven-instrument",o.onBeforeCompile=c=>{c.uniforms.pointer={value:t},c.uniforms.passLight={value:0},o.userData.spill=c.uniforms.passLight,c.vertexShader=`varying vec3 dialEye;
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
      +vec3(.043,.024,.009)*passLight*exp(-16.*band*band);`).replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}}function buildSeven(o){const e={hands:[],bulbs:[]},l=createSeven(e),t=l.car,c=e.outer,v=new T.Vector3(338,-1095,-247),u=t.getObjectByName("steering_wheel");u.removeFromParent(),u.position.multiplyScalar(1e3).add(v);for(const a of u.children)a.scale.multiplyScalar(1e3);t.position.copy(v),t.scale.setScalar(1e3),interior.add(t,u),block(338,-193,-1170,1406,54,94,black),block(338,-169,-1182,1406,32,55,graphite);const S=new Map;function w(a){if(!a.isMesh)return;const n=a.material;if(n===l.glass){a.visible=!1;return}if(n.isMeshBasicMaterial){l.dialLights.includes(n)||n===e.clockFace?dialOptics(n,n.userData.gaugeIndex):n.onBeforeCompile=displayBasic;return}n.transparent||(S.has(n)||S.set(n,interiorFinish(n)),a.material=S.get(n))}t.traverse(w),u.traverse(w);const b=[...l.dialLights,e.clockFace],i=new T.Group;i.position.set(575,-362,-882),i.rotation.set(-.26,-.46,0),interior.add(i),plate(0,0,-12,187,94,10,7,black,i),part(new T.PlaneGeometry(175,85),new T.MeshBasicMaterial({map:o}),0,0,1,i),block(0,-54,-20,17,42,18,black,i);function f(a,n,d,p,m,r){const g=new T.Group;return g.position.set(n,d,p),g.rotation.set(m,r,0),a.add(g),g}const C=f(e.shift,-.055,.201,.091,-1.06,-.48),_=f(e.brake,0,.074,-.25,-Math.PI/2,-.55);function R(){const{from:a,to:n,phase:d}=driver.shift,p=s=>s?s<0?1:Math.floor((s-1)/2)-1:0,m=s=>s?s>0&&s%2?-1:1:0,r=T.MathUtils.smoothstep,g=T.MathUtils.lerp(p(a),p(n),r(d,.32,.68)),h=m(a)*(1-r(d,0,.34))+m(n)*r(d,.66,1);e.shift.rotation.set(.21*h+cabinMotion.shakeZ,0,-.2*g-cabinMotion.shakeX),e.brake.rotation.x=driver.pull*.32,e.pedal0.rotation.x=clutchTravel()*.475,e.pedal1.rotation.x=foot*.211,e.pedal2.rotation.x=acceleratorTravel*.245}const E=e.hazardButton.position.clone(),G=new T.Vector3(0,0,-.004).applyQuaternion(e.hazardButton.quaternion);let M=-1,k=-1,P=-1,z;function y(a,n){const{pivot:d,a:p}=e.hands[a],m=a<2?1.486*Math.PI:1.7;d.rotation.z=p-(clamp(n,0,1)-.5)*m-(a===2||a===4?Math.PI:0)}function B(){const a=startup.powered,n=ignition.running;y(0,instruments.rpm/8e3),y(1,instruments.speed/180),y(2,instruments.vacuum),y(3,a?.49*heater:0),y(4,1-instruments.litres/fuel.capacity),y(5,instruments.volts*.75);const d=Math.floor(Date.now()/1e3);if(d!==P){P=d;const s=new Date(d*1e3),x=s.getSeconds(),L=s.getMinutes()+x/60;[(s.getHours()+L/60)/12,L/60,x/60].forEach((N,V)=>{const D=e.hands[V+6];D.pivot.rotation.z=D.a-tau*N})}for(const s of b){const x=e.hands[s.userData.gaugeIndex],L=x.a-x.pivot.rotation.z;s.userData.pointer.x=sin(L),s.userData.pointer.y=cos(L),s.userData.spill&&(s.userData.spill.value=lampSpill)}const p=Math.floor(odometer/100)%1e4,m=Math.floor(vehicleMileage()/1e3)%1e5;(p!==M||m!==k)&&(M=p,k=m,e.mileage(String(p).padStart(4,"0"),String(m).padStart(5,"0")));const r=instruments.light*(startup.cranking?.48:.93+.07*instruments.volts);for(const s of l.dialLights)s.color.setRGB(.021+.449*r,.029+.395*r,.044+.292*r);l.needle.color.setRGB(.024+.578*r,.03+.48*r,.042+.291*r),e.clockFace.color.setRGB(.021+.361*r,.029+.309*r,.044+.219*r),e.clockHands.color.setRGB(.029+.49*r,.034+.404*r,.045+.243*r),e.seconds.color.setRGB(.018+.38*r,.006+.055*r,.005+.019*r);const g=a&&startup.lampTime<.68;function h(s,x){e.bulbs[s].color.setScalar(x?1:.013)}h(0,a&&(g||!n)),h(1,a&&(g||rpm<520)),h(2,switches.blink),h(3,n),h(4,n&&autoLights.high),h(5,a&&(g||lever>.12)),h(6,a&&(g||!n)),h(7,autoLights.fog),h(8,a&&(g||fuel.level<=fuel.reserve)),e.hazard.color.setScalar(switches.blink?1:a?.32:.12),e.hazardButton.position.copy(E).addScaledVector(G,driver.contact("hazard"))}function F(){i.visible=ui.navigation&&radioFocus<.1;const a=startup.powered?carMusic.display()||"FM  103.7":"";if(a===z)return;z=a;const n=e.radio,d=n.image,p=d.getContext("2d");p.fillStyle="#140d0b",p.fillRect(0,0,d.width,d.height),p.font="25px monospace",p.fillStyle="#ffae52",p.textAlign="center",p.fillText(a,128,34,242),n.needsUpdate=!0}return{parked:c,model:l,origin:v,pedals:[e.pedal0,e.pedal1,e.pedal2],bulbs:e.bulbs,rim:u,gripRadius:185,wiperPivot:e.wipe,beamPivot:e.beam,updateTunnel:R,brakeGrip:_,gearGrip:C,updateCluster:B,updateDashboard:F}}function parkedSeven(){const o=seven.parked,e=new T.HemisphereLight(12376319,4216185,1.15),l=new T.DirectionalLight(16758901,2.1);l.position.set(-4,5,1);const t=new T.DirectionalLight(11324927,.97);t.position.set(2,4,-3),o.add(e,l,t);const c=new T.WebGLCubeRenderTarget(touchDisplay?128:256,{generateMipmaps:!0,minFilter:T.LinearMipmapLinearFilter}),v=new T.CubeCamera(.15,420,c);v.position.set(0,1.08,0);const u=new Map;o.traverse(b=>{if(b.layers.set(4),!b.isMesh)return;const i=b.material;if(!u.has(i)){const f=i.clone();f.envMap&&(f.envMap=c.texture),i===seven.model.green&&(f.shininess=125,f.specular.setHex(6843250)),i===seven.model.glass&&(f.opacity=.42,f.reflectivity=.66),i.isMeshPhongMaterial?parkedFinish(f,i===seven.model.green):f.onBeforeCompile=displayBasic,u.set(i,f)}b.material=u.get(i)});const S=u.get(seven.model.green);let w=!1;return{root:o,prepare(){if(!w){const b=[];scene.traverseVisible(i=>{i.isPoints&&(i.visible=!1,b.push(i))});try{v.update(renderer,scene),w=!0}finally{for(const i of b)i.visible=!0}}o.quaternion.copy(bodyRotation),o.position.y=-.033,S.color.copy(bodyPaint.linear),uniforms.carShadow.value.set(.18,.16,.68,1)}}}function displayBasic(o){o.fragmentShader=o.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor.rgb=sqrt(max(gl_FragColor.rgb,vec3(0.)));")}function parkedFinish(o,e){const l=e?"ENAMEL":o.userData.optics?"LENS":o.transparent?"GLASS":"TRIM";o.defines={...o.defines,["SZ_"+l]:1},o.customProgramCacheKey=()=>"parked-"+l,o.onBeforeCompile=t=>{t.uniforms.patina={value:noise};const c=`varying vec3 panelPoint;
#ifdef SZ_GLASS
varying vec3 paneLocal;
#endif
`;t.vertexShader=c+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    panelPoint=(modelMatrix*vec4(position,1.)).xyz;
    #ifdef SZ_GLASS
     paneLocal=position;
    #endif`),t.fragmentShader=c+`uniform sampler2D patina;
`+t.fragmentShader.replace("#include <envmap_fragment>",`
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
    #else
     float axle=panelPoint.z<0.?-1.46:.964;
     vec2 hub=panelPoint.yz-vec2(.255,axle);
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
   `),displayBasic(t)}}
