let yardSurfaces;function prepareYardSurfaces(){if(yardSurfaces)return yardSurfaces;const f=yardSurfaces={ready:!1,maps:{}},s=document.createElement("script"),a=()=>{s.remove(),f.ready=!0};return s.onerror=a,s.onload=async()=>{try{await Promise.all(Object.entries(s.maps).map(async([r,n])=>{const v=await Promise.all(n.map(async d=>{const t=new Image;if(t.src=d,await t.decode(),!touchDisplay||t.width<=512)return t;const m=surface(512,512);return m.drawImage(t,0,0,512,512),m.canvas}));f.maps[r]=v}))}catch(r){console.warn("Yard maps",r)}finally{a()}},s.src=document.querySelector("meta[name=yard-surfaces]").content,document.head.appendChild(s),f}function yardFinishes(f){const s={};for(const[c,p]of Object.entries(f))s[c]=p.map((i,y)=>{const o=new T.Texture(i);return o.needsUpdate=!0,o.wrapS=o.wrapT=T.RepeatWrapping,o.anisotropy=touchDisplay?2:4,y||(o.colorSpace=T.SRGBColorSpace),o});function a(c,p,i,y,o,e=1){const[l,u,g]=s[c]||[null,null,null],b=new T.MeshStandardMaterial({map:l,normalMap:u,normalScale:new T.Vector2(o,o),color:p,aoMap:g,roughnessMap:g,roughness:e,metalnessMap:g,metalness:c==="steel"?.34:0});return l||b.color.multiplyScalar(.18),b.userData.surface=[i,y],b.userData.scan=c,b}const r=a("timber",16758155,2.38,1.28,.65),n=a("brick",16766397,1.29,1.12,1.18),v=a("steel",10477818,2.43,2.72,.88,.86),d=a("timber",16774885,1.68,1.28,.49);d.color.multiplyScalar(3.36);const t=a("timber",7918319,1.6,1.28,.7);t.color.multiplyScalar(1.81),r.color.multiplyScalar(1.34),n.color.multiplyScalar(1.65);const m=a("brick",10279916,1.86,2.23,1.35);return{board:r,brick:n,green:v,trim:d,blue:t,stone:m}}function bakeYard(f,s){const{exp:a,abs:r,max:n,min:v}=Math;for(const d of f.children){if(!d.isMesh)continue;const t=d.material;if(!t.isMeshStandardMaterial)continue;const m=d.geometry,{position:c,normal:p}=m.attributes,i=new Uint8Array(c.count*4);for(let e=0;e<c.count;e++){const l=c.getX(e),u=c.getY(e),g=c.getZ(e),b=p.getY(e),x=p.getZ(e),C=n(0,x);let D=0;if(l<0&&u<4.2)for(const h of s){const S=r(l-h.x),k=r(g-h.z);if(S>2||k>2)continue;const P=r(h.angle)===Math.PI/2,j=P?Math.sign(h.angle)*p.getX(e):h.angle?-x:x,A=n(0,(P?k:S)-.56)**2+n(0,r(u-2.1)-.73)**2;D+=h.power*a(-A*2.45-(P?S:k)*1.72)*(.082+.11*n(0,j))}const U=a(-.235*(l+.21)**2-.39*(u-3.1)**2-r(g-2.67)),_=a(-.123*(l-7.17)**2-.317*(u-2.9)**2-r(g-2)),M=D+(.43*U+.59*_)*(.4+.6*C),w=a(-.51*n(0,u))*(.5+.5*n(0,-b)),L=l>3?3.2:l>-1?3.41:4.14,z=a(-r(L-u)*2.65),Y=.98-.43*a(-n(0,u)*3.6)-.28*z;i[e*4]=v(255,Math.round((M+w*.13+.034)*255)),i[e*4+1]=Math.round((M*.42+w*.16+.043)*255),i[e*4+2]=Math.round((M*.13+w*.213+.06)*255),i[e*4+3]=Math.round(255*Y)}if(m.setAttribute("bounce",new T.BufferAttribute(i,4,!0)),t.userData.baked)continue;t.userData.baked=!0;const y=t.userData.scan==="steel"&&!!t.map,o=t.userData.scan==="brick"&&!!t.map;t.customProgramCacheKey=()=>y?"gate":o?"masonry":"planks",t.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 bounce;varying vec4 staticLight;varying vec3 yardP;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
staticLight=bounce;yardP=position;`),e.fragmentShader=`varying vec4 staticLight;varying vec3 yardP;
`+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
     float damp=1.-smoothstep(.06,.68,yardP.y+.12*sin((yardP.x+yardP.z)*6.2));
     diffuseColor.rgb*=staticLight.w*(1.-damp*.35);
     ${o?`
      // Water and dirt settle under the coping and streak down from
      // mortar joints. Use the existing roughness variation of the scan.
      vec2 course=vec2(vMapUv.x*1.83,vMapUv.y*.094);
      float run=texture2D(map,course).g;
      float film=smoothstep(.04,.21,run)*(.23+.53*damp);
      float cap=smoothstep(2.42,3.2,yardP.y+run*1.69);
      diffuseColor.rgb*=1.-film*.52-cap*(.17+.59*run);
     `:""}
     ${y?`
      float edge=min(abs(yardP.x-7.17),abs(abs(yardP.x-7.17)-2.4));
      float flakes=texture2D(map,vMapUv*5.2).g*6.+texture2D(map,vMapUv*1.7).g*4.;
      float seam=abs(fract((abs(yardP.x-7.17)-.313)/.45+.5)-.5);
      float drips=texture2D(map,vec2(vMapUv.x*8.6,vMapUv.y*.48)).g;
      float rust=smoothstep(.78,1.2,flakes+.6*damp+.46*exp(-edge*21.)+
        (.13+drips*3.1)*exp(-seam*9.));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.118,.045,.02)*flakes,rust*.83);
     `:""}
    `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     reflectedLight.indirectDiffuse+=staticLight.rgb*diffuseColor.rgb;`)}}}
