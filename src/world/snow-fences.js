const snowFences=(()=>{const d=[],v=[],x=[],u=new T.BoxGeometry;function h(e,l,t,o,a,n,c){const s=d.length/3,i=u.attributes.position;for(let r=0;r<i.count;r++)d.push(e+o*i.getX(r),l+a*i.getY(r),t+n*i.getZ(r)),v.push(...c);for(const r of u.index.array)x.push(s+r)}const b=[.42,.25,.17],g=[.81,.92,1];for(const e of[-.47,.47])h(0,.27,e,.16,2.25,.04,b),h(0,1.425,e,.21,.08,.054,g);for(let e=0;e<3;e++)h(0,.37+.405*e,0,.112,.235,.996,e===1?[.65,.23,.09]:b);h(0,1.34,0,.18,.13,1,g),u.dispose();const f=new T.BufferGeometry;f.setAttribute("position",new T.Float32BufferAttribute(d,3)),f.setAttribute("wood",new T.Float32BufferAttribute(v,3)),f.setIndex(x);const y=batch(f,new T.ShaderMaterial({...horizonBlend,uniforms:beamUniforms,vertexShader:headlightsGLSL+`
   attribute float visibility;
   attribute vec3 wood;
   varying vec4 lit;
   void main(){
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vec3 beam=headlampLight(p)*crestShadow(p);
    vec3 color=wood*(vec3(.155,.21,.305)+.75*min(beam,vec3(1.1)));
    float haze=exp(-(.006+.012*snowDensity)*length(p));
    lit=vec4(mix(nightFog,color,haze),visibility);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:"varying vec4 lit; void main(){gl_FragColor=lit;}"}),64),w=new Array(64);function M(e){const l=e/6&63;let t=w[l];if(t&&t.at===e&&t.seed===seed&&t.phase===phase)return t;t=w[l]={at:e,seed,phase,active:!1};const o=winterAt(e);if(o.channel||o.bay||o.porch||o.woods>.35||max(o.meadow,o.field,o.openness,o.clearing)<.42)return t;const a=Math.floor(e/78),n=e-a*78;if(n<6||n>60)return t;const c=((a^seed)&1?-1:1)*9.1,s=roadPoint(e-3,c),i=roadPoint(e+3,c),r=p=>roadHeight(p)+freshSnow(p,c)+hillside(p,c),m=r(e-3),z=r(e+3);return abs(z-m)>.6||Object.assign(t,{active:!0,x:(s.x+i.x)*.5,z:(s.z+i.z)*.5,y:(m+z)*.5,length:Math.hypot(s.x-i.x,s.z-i.z),a:Math.atan2(i.x-s.x,i.z-s.z)}),t}return(e,l,t,o)=>{for(let a=Math.floor(e/6)*6-84;a<e+165;a+=6){const n=M(a);if(!n.active)continue;const c=n.x-l.x,s=n.z-l.z,i=1-smoothSnow((abs(a-distance)-64)/88);y(i*lampVisibility(a-distance),c*t-s*o,n.y-chassisHeave,-s*t-c*o,1,1,n.length,0,yaw-n.a)}}})();
