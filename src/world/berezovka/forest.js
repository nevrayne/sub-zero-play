function berezovkaForest(l){const{scene:k,collision:w,trees:u,nearRoad:z,blocks:F,waterAt:D,touch:_,room:j,range:s,R:v,choose:S,sq:d,W:g,H:x,ao:I,dot:R,c:q,bank:b,geoSnow:A,snow:C}=l,G=[[7,10,166,45],[93,43,69,34],[247,1,122,28],[371,12,100,64],[361,55,31,20],[462,70,37,120],[6,128,24,107],[16,250,42,111],[21,364,81,44],[121,360,36,32],[215,363,56,30],[274,339,51,24],[360,373,117,30],[475,260,48,136],[397,309,41,20],[246,82,14,9],[137,100,15,12],[162,276,22,18],[100,209,29,17],[34,222,21,24],[325,226,11,12],[185,146,11,13],[320,155,27,17],[269,137,19,14],[40,51,44,22],[382,205,15,32],[45,146,22,6],[66,237,19,9],[212,214,21,14]];for(let e=0;e<19600;e++){const t=s(-12,g+12),a=s(-6,x+18);if(abs(t-D(a))<8.5||z(t,a,3.8))continue;const r=G.reduce((o,[n,c,f,i])=>max(o,1-d((t-n)/f)-d((a-c)/i)),0),p=.026+.11*max(0,sin(t*.136+a*.09)+sin(a*.39)+cos(t*.162)-1);if(v()>max(p,.63*r**.71))continue;const m=s(.63,1.31)*(r>0?13.7:8.6),M=v()<(r?.17:.51);F.some(o=>abs(o.x-t)<31&&abs(o.z-a)<30&&_(o,j(t,a,5.6,5.6)))||u.some(o=>abs(o[0]-t)<3&&d(o[0]-t)+d(o[1]-a)<d(min(2.94,m*.24)))||u.push([t,a,m,M?1:S([0,2,3,4,6,7])])}for(let e=0;e<2200;e++){const t=s(-50,g+50),a=s(-50,x+50);t>0&&a>0&&t<g&&a<x||abs(t-D(a))<9||z(t,a,3.8)||u.push([t,a,s(7,17),S([0,1,1,2,6])])}const h=new T.Object3D,y=villageInstances(k);l.updateInstances=y.update;for(const e of b.children)e.updateMatrix();y.pool(b.children.map(e=>e.matrix),A,C,!0),b.removeFromParent();for(let e=0;e<8;e++){const t=u.filter(n=>n[3]===e);if(!t.length)continue;const a=treeModels[e][touchDisplay?3:0][0].mesh,r=a.geometry,p=a.material.uniforms.map.value;l.shared.add(r),l.shared.add(p);const m=[],M=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{needles:{value:p}},vertexShader:`
    attribute float aPart,aShade;
    varying float part,f,bright,height,depth;
    varying vec2 coord;varying vec3 n;
    void main(){
     coord=uv;part=aPart;f=aShade;
     n=normalize(mat3(instanceMatrix)*normal);height=position.y;
     bright=fract(sin(dot(instanceMatrix[3].xz,vec2(4.21,6.17)))*4129.);
     gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
     depth=gl_Position.w;
    }`,fragmentShader:`
    uniform sampler2D needles;
    varying float part,f,bright,height,depth;
    varying vec2 coord;varying vec3 n;
    void main(){
     float sun=dot(normalize(n),normalize(vec3(-.72,.8,-.4)));
     float l=clamp(f*.86+.27*height+.16*bright,.3,1.3);
     vec3 c;
     if(part<.5){
      vec4 px=texture2D(needles,coord);
      if(px.a<.26)discard;
      c=(vec3(.044,.075,.126)+px.rgb*vec3(.44,.55,.72))*(.64+.38*l);
     }else if(part<1.5){
      c=mix(vec3(.18,.234,.31),vec3(.63,.758,.91),(.52+.3*sun)*l)*(.37+.64*height);
     }else{
      c=part>2.5?vec3(.424,.469,.558):vec3(.129,.138,.176);
      c*=.59+.46*max(sun,0.);
     }
     gl_FragColor=vec4(mix(c*.79,vec3(.251,.318,.416),1.0-exp(-.000196*depth*depth)),1.);
    }`});for(const[n,c,f]of t){const i=s(.18,.29)*f*(e===1?1.32:1);h.scale.set(i,f,i),h.position.set(n,0,c),h.rotation.set(0,v()*tau,0),h.updateMatrix(),m.push(h.matrix.clone());const P=max(.14,i*.13);w.wall(n,c,P,P),I(n,c,i*1.76,i*1.68,0,e===1?"#18243c8f":"#0f1f3aeb"),R(q,n+2.17,c+1.24,f*.5,i*.92,.5,e===1?"#18243626":"#1a283c4f")}const o=touchDisplay?treeModels[e][4][0].mesh.geometry:treeGeometry(e,0,!0,!0)[0].band;touchDisplay&&l.shared.add(o),y.pool(m,r,M,!1,o)}}
