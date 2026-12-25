const passView=(()=>{const b=[-60,-32,-16,-9,-7,-5.5,0,5.5,7,9,16,32,60],m=5,d=335,v=b.length,x=new T.PlaneGeometry(1,1,v-1,d-1),z=x.attributes.position,w=new T.BufferAttribute(new Float32Array(d*v*2),2);x.setAttribute("section",w);const S={value:0},j=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...solar.u,at:S,snowDensity:beamUniforms.snowDensity},vertexShader:`
   attribute vec2 section;
   varying vec2 road;
   varying vec3 pos;
   void main(){
    road=section;
    pos=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,fragmentShader:sunGLSL+`
   uniform float at,snowDensity;
   varying vec2 road;
   varying vec3 pos;
   void main(){
    float d=road.x-at,r=length(pos.xz);
    if((d>-64.&&d<202.)||r>260.)discard;
    float fade=max(smoothstep(64.,87.,-d),smoothstep(202.,237.,d));
    fade*=1.-smoothstep(192.,260.,r);
    float pavement=1.-smoothstep(4.,6.,abs(road.y));
    float snow=.5+.5*cos(.48*road.x+.12*road.y);
    vec3 col=vec3(.059,.073,.098)*(.9+.12*snow-.23*pavement);
    col=mix(col,solMist*(.87+.08*snow-.12*pavement),solData.x);
    gl_FragColor=vec4(col,fade*(1.-.73*snowDensity));
   }`}),n=mesh(x,j);n.visible=!1,n.renderOrder=-2;const p={},f={},y=[];let M,i;function k(a){M=a;const{first:r,second:c,span:h}=a.edge.hairpins;i=Math.floor((r+c+h-m*(d-1))*.5),roadPoint(i,0,p),y.length=0;for(let t=0;t<d;t++){const e=i+t*m,u=roadHeight(e);roadPoint(e,0,f);for(let o=0;o<v;o++){const s=b[o],l=t*v+o;z.setXYZ(l,f.x-p.x+s*f.c,u+freshSnow(e,s)+hillside(e,s)-.22,p.z-f.z+s*f.s),w.setXY(l,t*m,s)}}for(let t=Math.ceil((i-firstLamp)/lampSpacing);;t++){const e=firstLamp+t*lampSpacing;if(e>i+(d-1)*m)break;lampAt(e)&&y.push({s:e,point:roadPoint(e,(t%2?-1:1)*(lampX-2.39)),height:roadHeight(e)+7.44})}w.needsUpdate=z.needsUpdate=!0}return function(a,r,c){const h=winterBlock(distance),t=h.edge.hairpins;if(n.visible=!!t&&distance>t.first-350&&distance<t.second+t.span+350,!n.visible)return;M!==h&&k(h),S.value=distance-i;const e=p.x-a.x,u=a.z-p.z;n.position.set(r*e+c*u,-chassisHeave,r*u-c*e),n.rotation.y=yaw;for(const o of y){const s=o.s-distance;if(s>=-66&&s<=130)continue;const l=o.point.x-a.x,g=a.z-o.point.z,D=Math.hypot(l,g);if(D>=255)continue;const P=(1-lampVisibility(s))*(1-smoothSnow((D-195)/60)),A=r*l+c*g,H=r*g-c*l,L=o.height-chassisHeave;solar.lamps>0&&aura(solar.lamps*P*.46,A,L,H,14,14),bulb(P,A,L,H,.97,.105,.38,0,yaw-o.point.a)}}})();
