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
    float timber=sign(sin(29.*local.y))*(1.-smoothstep(45.,115.,d));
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
   }`}))}function addVillage(l,le){villageMaterials();const q=[],Y=[],V=[],X=[],E=[],$=l.scale,fe=l.x-l.i*atlasSize,ce=l.j*atlasSize-l.z;function H(e,[o,a,t]){e.push(fe+$*(o*l.c+t*l.s),l.base+1.3+a,ce+$*(o*l.s-t*l.c))}function f(e,o,a,t,i){const n=q.length/3;for(const m of i?[o,a,t,i]:[o,a,t])H(q,m),Y.push(Math.round(255*e[0]),Math.round(255*e[1]),Math.round(255*e[2]));V.push(n,n+1,n+2),i&&V.push(n,n+2,n+3)}function d(e,o,a,t,i,n,m){for(const P of[-1,1]){const g=o+t*P,h=a+i*P;f(e,[o-t,n,h],[o+t,n,h],[o+t,m,h],[o-t,m,h]),f(e,[g,n,a-i],[g,n,a+i],[g,m,a+i],[g,m,a-i])}}const b=[.17,.213,.286],p=[.041,.033,.029],z=[.015,.019,.027],w=rng(l.code^398028),de=[.123,.133,.154];for(const{u:e,v:o,side:a,w:t,d:i,h:n,roof:m,lit:P,warm:g,paint:h}of l.plots){const oe=h<.22?[.055,.124,.147]:h>.8?[.115,.102,.093]:[.089+.085*h,.058,.043],L=w()<.39,x=n+m*(L?.81:1),S=t+.49,v=i+.52,N=L?.27*i:v,c=n-.14,te=e+(w()<.5?-1:1)*.39*t,ne=o+(w()-.5)*i;d(oe,e,o,t,i,-.5,n),d(z,e,o,t+.06,i+.06,-.45,.42),d(p,te,ne,.28,.32,n,x+.53),d(b,te,ne,.35,.39,x+.53,x+.68);for(const r of[-1,1]){let R=function(s,I,D,F,ie){const U=F?.66:0,G=F?0:.66;function _(ue,y,ae,re,se){const W=s+(F?0:r*se),Z=I+(F?r*se:0);f(ue,[W-U*y,D+ae,Z-G*y],[W+U*y,D+ae,Z+G*y],[W+U*y,D+re,Z+G*y],[W-U*y,D+re,Z-G*y])}_(de,1.13,-.11,1.32,.047),_(b,1.21,-.135,-.025,.132),_(ie?[.58+.32*w(),.66*g,.34*g]:z,.94,0,1.23,.085),ie&&(_(p,.072,0,1.23,.123),_(p,.96,.78,.855,.119),H(X,[s+(F?0:.25*r),D+.66,I+(F?.25*r:0)]),E.push(g,.33))};var me=R;const A=e+r*S,B=o+r*i,M=o+r*v,pe=o+r*N;if(f(b,[A,c,o-v],[A,c,o+v],[e,x,o+N],[e,x,o-N]),f(p,[A,c-.22,o-v],[A,c-.22,o+v],[A,c,o+v],[A,c,o-v]),L)f(b,[e-S,c,M],[e+S,c,M],[e,x,pe]),f(p,[e-S,c-.22,M],[e+S,c-.22,M],[e+S,c,M],[e-S,c,M]);else{f(oe,[e-t,n,B],[e+t,n,B],[e,x,B]);const s=B+.06*r;f(z,[e-.36,n+.21,s],[e+.36,n+.21,s],[e+.36,n+.89,s],[e-.36,n+.89,s])}for(const s of n>5?[.92,3.55]:[.92]){for(const I of[-.54,.54])R(e+I*t,B,s,!0,P&&w()<.81);R(e+t*r,o+.19*i,s,!1,P&&w()<.61)}const u=o-a*(i+3),C=e+t*r;d(p,C,u,.078,.09,0,1.12),f(b,[C,1.05,u],[e+r,1.05,u],[e+r,1.15,u],[C,1.15,u]);for(const s of[.46,.88])f(p,[C,s,u],[e+r,s,u],[e+r,s+.17,u],[C,s+.17,u])}const j=o-a*i,Q=j-a*1.72;d(z,e,j,.57,.11,0,2.25);for(const r of[-1,1])d(p,e+r*.91,Q,.073,.073,0,2.18);f(b,[e-1.19,2.55,j],[e+1.19,2.55,j],[e+1.19,2.18,Q],[e-1.19,2.18,Q])}const J=l.rowCount*10;for(let e=-J;e<=J&&(d(p,e,4,.125,.125,-.4,7.6),d(b,e,3.54,.18,.67,6.65,6.85),H(X,[e,6.6,3]),E.push(.77,1.41),!(e+36>J));e+=36)for(let o=0;o<6;o++){const a=e+6*o,t=7.4-.74*sin(o*Math.PI/6),i=7.4-.74*sin((o+1)*Math.PI/6);f(z,[a,t,4],[a+6,i,4],[a+6,i+.041,4],[a,t+.041,4])}const k=new T.BufferGeometry,K=new T.BufferGeometry;k.setAttribute("position",new T.Float32BufferAttribute(q,3)),k.setAttribute("finish",new T.Uint8BufferAttribute(Y,3,!0)),k.setIndex(V),K.setAttribute("position",new T.Float32BufferAttribute(X,3)),K.setAttribute("lamp",new T.Float32BufferAttribute(E,2));const ee=mesh(k,houseMaterial),O=new T.Points(K,windowMaterial);ee.renderOrder=-7,O.renderOrder=-6,O.frustumCulled=!1,scene.add(O),le.push(ee,O)}
