let houseMaterial,windowMaterial;function villageMaterials(){houseMaterial||(houseMaterial=new T.ShaderMaterial({uniforms:landscapeUniforms,...horizonBlend,side:T.DoubleSide,vertexShader:landscapeProjection+`
   attribute vec3 finish;
   varying vec3 pigment,eye,local;
   void main(){
    pigment=finish;local=position;
    eye=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=landscapeClip(eye);
   }`,fragmentShader:landscapeAir+`
   varying vec3 pigment,eye,local;
   void main(){
    vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
    float d=length(eye);
    float moon=max(0.,dot(n,moonDirection))*(1.-snowDensity);
    float timber=sin(31.*local.y)*(1.-smoothstep(45.,115.,d));
    vec3 albedo=pigment*(.61+moon*.89+.084*timber);
    if(pigment.r>.35)albedo=pigment;
    if(d>=1020.)discard;
    gl_FragColor=vec4(mix(airlight(eye),albedo,haze(d)),1.-smoothstep(700.,1020.,d));
   }`}),windowMaterial=new T.ShaderMaterial({uniforms:landscapeUniforms,depthWrite:!1,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,vertexShader:landscapeProjection+landscapeAir+`
   attribute vec2 lamp;
   uniform float pixelScale;
   varying vec3 glow;
   void main(){
    vec3 eye=(modelMatrix*vec4(position,1.)).xyz;
    float d=length(eye);
    gl_Position=landscapeClip(eye);
    float power=lamp.y*haze(d);
    glow=vec3(1.,lamp.x,.47*lamp.x)*power;
    gl_PointSize=clamp(pixelScale*(6.+2000./max(48.,d)),4.,58.);
   }`,fragmentShader:`
   varying vec3 glow;
   void main(){
    float r=length(gl_PointCoord-.5);
    float bloom=exp(-134.*r*r)+.26*exp(-27.*r*r);
    gl_FragColor=vec4(glow*bloom,1.);
   }`}))}function addVillage(l,le){villageMaterials();const W=[],Y=[],Z=[],q=[],V=[],$=l.scale,fe=l.x-l.i*atlasSize,ce=l.j*atlasSize-l.z;function X(e,[o,a,t]){e.push(fe+$*(o*l.c+t*l.s),l.base+1.3+a,ce+$*(o*l.s-t*l.c))}function f(e,o,a,t,i){const n=W.length/3;for(const u of i?[o,a,t,i]:[o,a,t])X(W,u),Y.push(Math.round(255*e[0]),Math.round(255*e[1]),Math.round(255*e[2]));Z.push(n,n+1,n+2),i&&Z.push(n,n+2,n+3)}function d(e,o,a,t,i,n,u){for(const z of[-1,1]){const m=o+t*z,g=a+i*z;f(e,[o-t,n,g],[o+t,n,g],[o+t,u,g],[o-t,u,g]),f(e,[m,n,a-i],[m,n,a+i],[m,u,a+i],[m,u,a-i])}}const M=[.137,.158,.2],p=[.041,.033,.029],F=[.015,.019,.027],x=rng(l.code^398028),de=[.123,.133,.154];for(const{u:e,v:o,side:a,w:t,d:i,h:n,roof:u,lit:z,warm:m,paint:g}of l.plots){const oe=g<.22?[.071,.102,.107]:g>.8?[.115,.102,.093]:[.062+.069*g,.058,.046],J=x()<.39,y=n+u*(J?.81:1),b=t+.49,h=i+.52,K=J?.27*i:h,c=n-.14,te=e+(x()<.5?-1:1)*.39*t,ne=o+(x()-.5)*i;d(oe,e,o,t,i,-.5,n),d(F,e,o,t+.06,i+.06,-.45,.42),d(p,te,ne,.28,.32,n,y+.53),d(M,te,ne,.35,.39,y+.53,y+.68);for(const r of[-1,1]){let N=function(s,O,C,A,ie){const j=A?.66:0,I=A?0:.66;function R(ue,v,ae,re,se){const U=s+(A?0:r*se),G=O+(A?r*se:0);f(ue,[U-j*v,C+ae,G-I*v],[U+j*v,C+ae,G+I*v],[U+j*v,C+re,G+I*v],[U-j*v,C+re,G-I*v])}R(de,1.11,-.11,1.32,.047),R(ie?[.58+.32*x(),.66*m,.34*m]:F,.94,0,1.23,.085),ie&&(R(p,.072,0,1.23,.123),X(q,[s+(A?0:.25*r),C+.66,O+(A?.25*r:0)]),V.push(m,.33))};var me=N;const S=e+r*b,P=o+r*i,w=o+r*h,pe=o+r*K;if(f(M,[S,c,o-h],[S,c,o+h],[e,y,o+K],[e,y,o-K]),f(p,[S,c-.22,o-h],[S,c-.22,o+h],[S,c,o+h],[S,c,o-h]),J)f(M,[e-b,c,w],[e+b,c,w],[e,y,pe]),f(p,[e-b,c-.22,w],[e+b,c-.22,w],[e+b,c,w],[e-b,c,w]);else{f(oe,[e-t,n,P],[e+t,n,P],[e,y,P]);const s=P+.06*r;f(F,[e-.36,n+.21,s],[e+.36,n+.21,s],[e+.36,n+.89,s],[e-.36,n+.89,s])}for(const s of n>5?[.92,3.55]:[.92]){for(const O of[-.54,.54])N(e+O*t,P,s,!0,z&&x()<.81);N(e+t*r,o+.19*i,s,!1,z&&x()<.61)}const B=o-a*(i+3),Q=e+t*r;d(p,Q,B,.06,.09,0,1.12);for(const s of[.46,.88])f(p,[Q,s,B],[e+r,s,B],[e+r,s+.17,B],[Q,s+.17,B])}const k=o-a*i,L=k-a*1.72;d(F,e,k,.57,.11,0,2.25);for(const r of[-1,1])d(p,e+r*.91,L,.073,.073,0,2.18);f(M,[e-1.19,2.55,k],[e+1.19,2.55,k],[e+1.19,2.18,L],[e-1.19,2.18,L])}const E=l.rowCount*10;for(let e=-E;e<=E&&(d(p,e,4,.125,.125,-.4,7.6),d(M,e,3.54,.18,.67,6.65,6.85),X(q,[e,6.6,3]),V.push(.77,1.41),!(e+36>E));e+=36)for(let o=0;o<6;o++){const a=e+6*o,t=7.4-.74*sin(o*Math.PI/6),i=7.4-.74*sin((o+1)*Math.PI/6);f(F,[a,t,4],[a+6,i,4],[a+6,i+.041,4],[a,t+.041,4])}const D=new T.BufferGeometry,H=new T.BufferGeometry;D.setAttribute("position",new T.Float32BufferAttribute(W,3)),D.setAttribute("finish",new T.Uint8BufferAttribute(Y,3,!0)),D.setIndex(Z),H.setAttribute("position",new T.Float32BufferAttribute(q,3)),H.setAttribute("lamp",new T.Float32BufferAttribute(V,2));const ee=mesh(D,houseMaterial),_=new T.Points(H,windowMaterial);ee.renderOrder=-7,_.renderOrder=-6,_.frustumCulled=!1,scene.add(_),le.push(ee,_)}
