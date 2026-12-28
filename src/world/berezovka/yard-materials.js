let yardSurfaces;function prepareYardSurfaces(){if(yardSurfaces)return yardSurfaces;const g=yardSurfaces={ready:!1,maps:{}},f=document.createElement("script"),o=()=>{f.remove(),g.ready=!0};return f.onerror=o,f.onload=async()=>{try{await Promise.all(Object.entries(f.maps).map(async([s,c])=>{const h=await Promise.all(c.map(async l=>{const r=new Image;if(r.src=l,await r.decode(),!touchDisplay||r.width<=512)return r;const p=surface(512,512);return p.drawImage(r,0,0,512,512),p.canvas}));g.maps[s]=h}))}catch(s){console.warn("Yard maps",s)}finally{o()}},f.src=document.querySelector("meta[name=yard-surfaces]").content,document.head.appendChild(f),g}function yardFinishes(g){const f={};for(const[i,d]of Object.entries(g))f[i]=d.map((m,b)=>{const u=new T.Texture(m);return u.needsUpdate=!0,u.wrapS=u.wrapT=T.RepeatWrapping,u.anisotropy=touchDisplay?2:4,b||(u.colorSpace=T.SRGBColorSpace),u});function o(i,d,m,b,u,v=1){const[n,e,a]=f[i]||[null,null,null],t=new T.MeshStandardMaterial({map:n,normalMap:e,normalScale:new T.Vector2(u,u),color:d,aoMap:a,roughnessMap:a,roughness:v,metalnessMap:a,metalness:i==="steel"?.34:0});return n||t.color.multiplyScalar(.18),t.userData.surface=[m,b],t.userData.scan=i,t}const s=o("timber",16758155,2.38,1.28,.65),c=o("brick",16766397,1.29,1.12,1.18),h=o("steel",10218985,2.43,2.72,.88,.86);h.color.multiplyScalar(1.34);const l=o("timber",16774885,1.68,1.28,.49);l.color.multiplyScalar(3.36);const r=o("timber",7918319,1.6,1.28,.7);r.color.multiplyScalar(1.81),s.color.multiplyScalar(1.34),c.color.multiplyScalar(1.65);const p=o("brick",10279916,1.86,2.23,1.35);return{board:s,brick:c,green:h,trim:l,blue:r,stone:p}}function yardProfile(g,f){const o=[],s=[],c=[],h=[],l=[];let r=0,p=0,i=1,d=0;function m(n,e,a){r=n,p=e,i=cos(a),d=sin(a)}function b(n,e,a,t,y,w,M,S,P,k,C){return o.push(r+i*n+d*a,e,p-d*n+i*a),s.push(i*t+d*w,y,-d*t+i*w),c.push(M,S),h.push(Math.round(P*100),Math.round(k*100),Math.round(C*100)),o.length/3-1}function u(n,e,a,t){l.push(n,e,t,e,a,t)}function v(){const n=new T.BufferGeometry;for(const[t,y,w]of[["position",o,3],["uv",c,2]])n.setAttribute(t,new T.Float32BufferAttribute(y,w));n.setAttribute("normal",new T.BufferAttribute(Int16Array.from(s,t=>Math.round(t*32767)),3,!0)),n.setAttribute("color",new T.BufferAttribute(new Uint8Array(h),3,!0)),n.setIndex(l);const e=g.clone();e.vertexColors=!0,e.color.multiplyScalar(2.55);const a=new T.Mesh(n,e);return a.receiveShadow=a.castShadow=!0,a.name=f,a}return{wall:m,vertex:b,quad:u,indices:l,finish:v}}function bakeYard(g,f){const{exp:o,abs:s,max:c,min:h}=Math;for(const l of g.children){if(!l.isMesh)continue;const r=l.material;if(!r.isMeshStandardMaterial)continue;const p=l.geometry,{position:i,normal:d}=p.attributes,m=new Uint8Array(i.count*4);for(let e=0;e<i.count;e++){const a=i.getX(e),t=i.getY(e),y=i.getZ(e),w=d.getY(e),M=d.getZ(e),S=c(0,M);let P=0;if(a<0&&t<4.2)for(const x of f){const _=s(a-x.x),z=s(y-x.z);if(_>2||z>2)continue;const B=s(x.angle)===Math.PI/2,Y=B?Math.sign(x.angle)*d.getX(e):x.angle?-M:M,j=c(0,(B?z:_)-.56)**2+c(0,s(t-2.1)-.73)**2;P+=x.power*o(-j*2.45-(B?_:z)*1.72)*(.082+.11*c(0,Y))}const k=o(-.235*(a+.21)**2-.39*(t-3.1)**2-s(y-2.67)),C=o(-.123*(a-7.17)**2-.317*(t-2.9)**2-s(y-2)),D=P+(.43*k+.59*C)*(.4+.6*S),A=o(-.51*c(0,t))*(.5+.5*c(0,-w)),L=a>3?3.2:a>-1?3.41:4.14,I=o(-s(L-t)*2.65);let U=.98-.43*o(-c(0,t)*3.6)-.28*I;l.name==="garage-bricks"&&a<4&&t<1&&(U*=1-.56*o(-18*(y+.227)**2-13*(t-.352)**2)),l.name==="sawn-boards"&&a>1&&t<2.8&&(U*=1-.44*o(-14*(y-.796)**2-.86*(t-1.42)**2)),m[e*4]=h(255,Math.round((D+A*.13+.034)*255)),m[e*4+1]=Math.round((D*.42+A*.16+.043)*255),m[e*4+2]=Math.round((D*.13+A*.213+.06)*255),m[e*4+3]=Math.round(255*U)}if(p.setAttribute("bounce",new T.BufferAttribute(m,4,!0)),r.userData.baked)continue;r.userData.baked=!0;const b=r.userData.scan==="steel"&&!!r.map,u=r.userData.scan==="brick"&&!!r.map,v=u&&r.userData.pointing,n=l.name==="hewn-logs"&&!!r.map;r.customProgramCacheKey=()=>b?"gate":v?"pointing":u?"masonry":n?"logs":"planks",r.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 bounce;varying vec4 staticLight;varying vec3 yardP;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
staticLight=bounce;yardP=position;`),e.fragmentShader=`varying vec4 staticLight;varying vec3 yardP;
`+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
     ${v?`
      float grit=texture2D(map,vMapUv*3.7).r;
      diffuseColor.rgb=diffuse*clamp(.41+diffuseColor.g*3.3+grit,.42,.94);
     `:""}
     float damp=1.-smoothstep(.06,.68,yardP.y+.12*sin((yardP.x+yardP.z)*6.2));
     diffuseColor.rgb*=staticLight.w*(1.-damp*.35);
     ${n?`
      // A tapering radial check, along the grain of the log. Filter its
      // width in screen space so the hairline fades without shimmering.
      vec2 uv=vMapUv;
      float grain=texture2D(map,uv*vec2(2.71,1.)).r;
      float l=fract(uv.x*.82+uv.y*1.76)-.5;
      float check=fract((uv.y-.043)*8.+.5)-.5
        +.13*sin(uv.x*2.+uv.y*26.)+.009*sin(uv.x*44.)+(grain-.16)*.118;
      float width=max(.0,.0065+.003*cos(uv.y*43.)-l*l*.125);
      float aa=max(.002,fwidth(check));
      float split=1.-smoothstep(width-aa,width+aa,abs(check));
      diffuseColor.rgb*=(.86+.84*grain)*(1.-.62*split*min(1.,width/aa));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.35,.52,.13))),
       .22*smoothstep(.04,.31,grain));
     `:""}
     ${u?`
      // Water and dirt settle under the coping and streak down from
      // mortar joints. Use the existing roughness variation of the scan.
      vec2 course=vec2((yardP.x+yardP.z)*1.71,yardP.y*.117);
      float run=texture2D(map,course).g;
      float film=smoothstep(.04,.21,run)*(.23+.53*damp);
      float cap=smoothstep(2.42,3.2,yardP.y+run*1.69);
      diffuseColor.rgb*=1.-film*.52-cap*(.17+.59*run);
      // Lime washed out of the joints, strongest at the corners of
      // the sills and on the wet courses above the concrete footing.
      float sillZ=yardP.x<7.17?-2.21:-2.81;
      float edge=abs(abs(yardP.z-sillZ)-.79);
      float stain=(1.-smoothstep(.0,.18+run,edge))*smoothstep(.68,1.8,yardP.y)
        *step(yardP.y,1.86);
      float scale=(.57*damp+.79*stain+.19*cap)*smoothstep(.114,.23,run);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.315,.262,.21),scale*.62);
     `:""}
     ${b?`
      float edge=min(abs(yardP.x-7.17),abs(abs(yardP.x-7.17)-2.4));
      float flakes=texture2D(map,vMapUv*5.2).g*6.+texture2D(map,vMapUv*1.7).g*4.;
      float weldHeight=yardP.x<7.17?.396:.306;
      float seam=abs(yardP.y-weldHeight);
      float drips=texture2D(map,vec2(vMapUv.x*8.6,vMapUv.y*.48)).g;
      float rust=smoothstep(.82,1.15,flakes+.46*damp+.46*exp(-edge*21.)+
        (.23+drips*3.1)*exp(-seam*22.));
      float wet=smoothstep(.0,.28,weldHeight-yardP.y+drips*2.3);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.63,.66),wet);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.118,.045,.02)*flakes,rust*.78);
     `:""}
    `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     reflectedLight.indirectDiffuse+=staticLight.rgb*diffuseColor.rgb;`)}}}
