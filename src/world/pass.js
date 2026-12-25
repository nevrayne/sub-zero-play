const passView=(()=>{const z=[-60,-32,-16,-9,-7,-5.5,0,5.5,7,9,16,32,60],f=5,n=335,v=z.length,x=new T.PlaneGeometry(1,1,v-1,n-1),S=x.attributes.position,y=new T.BufferAttribute(new Float32Array(n*v*2),2);x.setAttribute("section",y);const M={value:0},D={value:0},B=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...solar.u,at:M,visibility:D,snowDensity:beamUniforms.snowDensity},vertexShader:`
   attribute vec2 section;
   varying vec2 road;
   varying vec3 pos;
   void main(){
    road=section;
    pos=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,fragmentShader:sunGLSL+`
   uniform float at,snowDensity,visibility;
   varying vec2 road;
   varying vec3 pos;
   void main(){
    float d=road.x-at,r=length(pos.xz);
    if((d>-64.&&d<202.)||r>260.)discard;
    float fade=max(smoothstep(64.,87.,-d),smoothstep(202.,237.,d));
    fade*=1.-smoothstep(192.,260.,r);
    fade*=visibility*smoothstep(0.,48.,min(road.x,${f*(n-1)}.-road.x));
    fade*=1.-smoothstep(32.,60.,abs(road.y));
    if(fade<.001)discard;
    float pavement=1.-smoothstep(4.,6.,abs(road.y));
    float snow=.5+.5*cos(.48*road.x+.12*road.y);
    vec3 col=vec3(.059,.073,.098)*(.9+.12*snow-.23*pavement);
    col=mix(col,solMist*(.87+.08*snow-.12*pavement),solData.x);
    gl_FragColor=vec4(col,fade*(1.-.73*snowDensity));
   }`}),r=mesh(x,B);r.visible=!1,r.renderOrder=-2;const m={},h={},w=[];let P,c;function U(s){P=s;const{first:d,second:l,span:i}=s.edge.hairpins;c=Math.floor((d+l+i-f*(n-1))*.5),roadPoint(c,0,m),w.length=0;for(let t=0;t<n;t++){const e=c+t*f,u=roadHeight(e);roadPoint(e,0,h);for(let a=0;a<v;a++){const o=z[a],p=t*v+a;S.setXYZ(p,h.x-m.x+o*h.c,u+freshSnow(e,o)+hillside(e,o)-.22,m.z-h.z+o*h.s),y.setXY(p,t*f,o)}}for(let t=Math.ceil((c-firstLamp)/lampSpacing);;t++){const e=firstLamp+t*lampSpacing;if(e>c+(n-1)*f)break;lampAt(e)&&w.push({s:e,point:roadPoint(e,(t%2?-1:1)*(lampX-2.39)),height:roadHeight(e)+7.44})}y.needsUpdate=S.needsUpdate=!0}return function(s,d,l){const i=winterBlock(distance),t=i.edge.hairpins,e=t?smoothSnow(min(distance-max(i.start,t.first-350),min(i.end,t.second+t.span+350)-distance)/90):0;if(D.value=e,r.visible=e>0,!r.visible)return;P!==i&&U(i),M.value=distance-c;const u=m.x-s.x,a=s.z-m.z;r.position.set(d*u+l*a,-chassisHeave,d*a-l*u),r.rotation.y=yaw;for(const o of w){const p=o.s-distance;if(p>=-66&&p<=130)continue;const b=o.point.x-s.x,g=s.z-o.point.z,A=Math.hypot(b,g);if(A>=255)continue;const H=e*(1-lampVisibility(p))*(1-smoothSnow((A-195)/60)),L=d*b+l*g,j=d*g-l*b,k=o.height-chassisHeave;solar.lamps>0&&aura(solar.lamps*H*.46,L,k,j,14,14),bulb(H,L,k,j,.97,.105,.38,0,yaw-o.point.a)}}})();
