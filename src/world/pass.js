const passView=(()=>{const b=[-60,-32,-16,-9,-7,-5.5,0,5.5,7,9,16,32,60],m=5,l=335,v=b.length,x=new T.PlaneGeometry(1,1,v-1,l-1),z=x.attributes.position,y=new T.BufferAttribute(new Float32Array(l*v*2),2);x.setAttribute("section",y);const S={value:0},k=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{at:S,snowDensity:beamUniforms.snowDensity},vertexShader:`
   attribute vec2 section;
   varying vec2 road;
   varying vec3 pos;
   void main(){
    road=section;
    pos=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,fragmentShader:`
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
    gl_FragColor=vec4(col,fade*(1.-.73*snowDensity));
   }`}),i=mesh(x,k);i.visible=!1,i.renderOrder=-2;const p={},f={},g=[];let M,a;function B(n){M=n;const{first:r,second:c,span:h}=n.edge.hairpins;a=Math.floor((r+c+h-m*(l-1))*.5),roadPoint(a,0,p),g.length=0;for(let t=0;t<l;t++){const e=a+t*m,u=roadHeight(e);roadPoint(e,0,f);for(let o=0;o<v;o++){const s=b[o],d=t*v+o;z.setXYZ(d,f.x-p.x+s*f.c,u+freshSnow(e,s)+hillside(e,s)-.22,p.z-f.z+s*f.s),y.setXY(d,t*m,s)}}for(let t=Math.ceil((a-firstLamp)/lampSpacing);;t++){const e=firstLamp+t*lampSpacing;if(e>a+(l-1)*m)break;lampAt(e)&&g.push({s:e,point:roadPoint(e,(t%2?-1:1)*(lampX-2.39)),height:roadHeight(e)+7.44})}y.needsUpdate=z.needsUpdate=!0}return function(n,r,c){const h=winterBlock(distance),t=h.edge.hairpins;if(i.visible=!!t&&distance>t.first-350&&distance<t.second+t.span+350,!i.visible)return;M!==h&&B(h),S.value=distance-a;const e=p.x-n.x,u=n.z-p.z;i.position.set(r*e+c*u,-chassisHeave,r*u-c*e),i.rotation.y=yaw;for(const o of g){const s=o.s-distance;if(s>=-66&&s<=130)continue;const d=o.point.x-n.x,w=n.z-o.point.z,D=Math.hypot(d,w);if(D>=255)continue;const P=(1-lampVisibility(s))*(1-smoothSnow((D-195)/60)),A=r*d+c*w,H=r*w-c*d,j=o.height-chassisHeave;aura(P*.46,A,j,H,14,14),bulb(P,A,j,H,.97,.105,.38,0,yaw-o.point.a)}}})();
