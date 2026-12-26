const passView=(()=>{const z=[-60,-32,-16,-9,-7,-5.5,0,5.5,7,9,16,32,60],f=5,n=335,v=z.length,y=new T.PlaneGeometry(1,1,v-1,n-1),S=y.attributes.position,x=new T.BufferAttribute(new Float32Array(n*v*2),2);y.setAttribute("section",x);const M={value:0},D={value:0},U=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{at:M,visibility:D,snowDensity:beamUniforms.snowDensity},vertexShader:`
   attribute vec2 section;
   varying vec2 road;
   varying vec3 pos;
   void main(){
    road=section;
    pos=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,fragmentShader:`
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
    gl_FragColor=vec4(col,fade*(1.-.73*snowDensity));
   }`}),r=mesh(y,U);r.visible=!1,r.renderOrder=-2;const h={},m={},w=[];let P,c;function X(i){P=i;const{first:d,second:l,span:s}=i.edge.hairpins;c=Math.floor((d+l+s-f*(n-1))*.5),roadPoint(c,0,h),w.length=0;for(let t=0;t<n;t++){const e=c+t*f,u=roadHeight(e);roadPoint(e,0,m);for(let a=0;a<v;a++){const o=z[a],p=t*v+a;S.setXYZ(p,m.x-h.x+o*m.c,u+freshSnow(e,o)+hillside(e,o)-.22,h.z-m.z+o*m.s),x.setXY(p,t*f,o)}}for(let t=Math.ceil((c-firstLamp)/lampSpacing);;t++){const e=firstLamp+t*lampSpacing;if(e>c+(n-1)*f)break;lampAt(e)&&w.push({s:e,point:roadPoint(e,(t%2?-1:1)*(lampX-2.39)),height:roadHeight(e)+7.44})}x.needsUpdate=S.needsUpdate=!0}return function(i,d,l){const s=winterBlock(distance),t=s.edge.hairpins,e=t?smoothSnow(min(distance-max(s.start,t.first-350),min(s.end,t.second+t.span+350)-distance)/90):0;if(D.value=e,r.visible=e>0,!r.visible)return;P!==s&&X(s),M.value=distance-c;const u=h.x-i.x,a=i.z-h.z;r.position.set(d*u+l*a,-chassisHeave,d*a-l*u),r.rotation.y=yaw;for(const o of w){const p=o.s-distance;if(p>=-66&&p<=130)continue;const b=o.point.x-i.x,g=i.z-o.point.z,A=Math.hypot(b,g);if(A>=255)continue;const H=e*(1-lampVisibility(p))*(1-smoothSnow((A-195)/60)),j=d*b+l*g,k=d*g-l*b,B=o.height-chassisHeave;aura(H*.46,j,B,k,14,14),bulb(H,j,B,k,.97,.105,.38,0,yaw-o.point.a)}}})();
