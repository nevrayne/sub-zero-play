function stationX(r){return route(r)+vergeShift}const pumpIslands=Array.from({length:4},(r,e)=>{const A=e%2?16.65:9.35,h=e<2?4.7:-4.7;return{x:A,z:h,w:1.65,d:4.98,pumpZ:h+.68,number:e+1,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043E\u0441\u0442\u0440\u043E\u0432\u043A\u043E\u043C \u0410\u0417\u0421"}}),priceTower={x:16.65,z:14.9,w:2.28,d:1.18,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u0442\u0435\u043B\u043E\u0439 \u0410\u0417\u0421"},shopFront=22.3,stationRoofs=[{width:16.2,length:21},{width:17,length:20},{width:16.7,length:19}];function canopyExposure(){const r=stationPose();if(!r)return 1;const{width:e,length:A}=stationRoofs[winterBlock(distance).chain],h=max(abs(r.x-13)-e*.5,abs(r.z)-A*.5);return smoothSnow((h+2.5)/3)}const stationSolids=[...pumpIslands,priceTower,{x:shopFront+2.25,z:0,w:5.2,d:16,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u043E\u043C \u0410\u0417\u0421"}];function stationPose(){const r=winterBlock(distance).station,e=distance-r;if(abs(e)>36)return null;const A=heading(r),h=cos(A),m=sin(A),g=route(distance)+offset-stationX(r);return{x:g*h-e*m,z:-g*m-e*h,c:h,s:m,angle:yaw-A}}const stationBrands=[{name:"\u041B\u0423\u041A\u041E\u0419\u041B",price:76.9,color:"#cb1025",stripe:"#ff2635",ink:"#ff382f",shop:"\u041C\u0418\u041D\u0418\u041C\u0410\u0420\u041A\u0415\u0422"},{name:"\u0411\u0410\u0428\u041D\u0415\u0424\u0422\u042C",price:75.4,color:"#00874b",stripe:"#c50264",ink:"#6dff9d",shop:"\u043C\u0430\u0440\u043A\u0435\u0442"},{name:"\u0413\u0410\u0417\u041F\u0420\u041E\u041C\u041D\u0415\u0424\u0422\u042C",price:76.2,color:"#0054b5",stripe:"#0083e0",ink:"#eafaff",shop:"Drive Caf\xE9"}];function stationAtlas(r){const e=surface(2048,2048),A={},h=stationBrands[r],{color:m,stripe:g,ink:G}=h,u="#f6f7fa",Z="#151921";function i(t,o,a,c,l){e.fillStyle=l,e.fillRect(t,o,a,c)}function b(t,...o){e.fillStyle=t,e.beginPath();for(let a=0;a<o.length;a+=2)e.lineTo(o[a],o[a+1]);e.fill()}function d(t,o,a,c,l,p,I="bold Arial"){const D=I.indexOf(" ");e.font=I.slice(0,D)+" "+c+"px "+I.slice(D+1),e.textAlign="center",e.textBaseline="middle",e.fillStyle=l,e.save(),e.translate(o,a),e.scale(min(1.3,p/e.measureText(t).width),1),e.fillText(t,0,0),e.restore()}function v(t,o,a,c,l,p){e.save(),e.translate(o,a),e.beginPath(),e.rect(0,0,c,l),e.clip(),p(c,l),e.restore(),A[t]=[(o+1)/2048,1-(a+l-1)/2048,(c-2)/2048,(l-2)/2048]}function C(t,o,a){e.save(),e.translate(t,o),e.scale(a/100,a/100),r===0?(i(-50,-50,100,100,m),e.lineWidth=10,e.lineCap="round",e.lineJoin="round",e.strokeStyle=u,e.stroke(new Path2D("M-37 -34V24Q-37 37 -24 37H38L18 -2L36 -35 M-17 -34V6C-17 21 5 21 5 6V-35"))):r===1?(disk(e,0,0,49,"#00bf61"),e.beginPath(),e.arc(0,0,49,0,tau),e.clip(),b("#ec0082",-50,-50,50,-50,50,-25,0,9,-50,-25),b("#c0e79d",-50,-28,0,2,0,27,-50,-3),b(u,0,2,50,-29,50,-4,0,27)):(e.fillStyle=m,e.fill(new Path2D("M0 -50Q22 -19 0 7Q10 -15 0 -29Q-10 -15 0 7Q-22 -19 0 -50 M-4 9Q-25 43 7 28L-4 16L8 4H36V42H4Q-38 42 -35 10V-3H-4Z"))),e.restore()}function P(t,o,a,c,l){r===0?(d("\u041B\u0423\u041A",t-a*.25,o,c,l,a*.49,"900 Arial"),d("\u0419\u041B",t+a*.335,o,c,l,a*.32,"900 Arial"),e.save(),e.translate(t+a*.08,o),e.scale(a*.00144,c*.009),e.fillStyle=l,e.fill(new Path2D("M0 -49C-13 -21 -50 -7 -50 12C-50 52 50 52 50 12C50 -7 13 -21 0 -49M-7 30Q-45 18 -15 -10Q-27 12 -7 30Z"),"evenodd"),e.restore()):(C(t-a*.43,o,c*1.08),d(h.name,t+a*.07,o,c*.84,l,a*.84,"900 Arial"))}function z(t){if(r===0){if(i(0,0,2048,144,t?m:"#d2d6d9"),t)i(72,77,1170,5,u);else for(const a of[-1,1])for(let c=0;c<3;c++){const l=1024+a*(958-c*49);b(m,l,24,l-21*a,24,l-52*a,72,l-21*a,120,l,120,l-30*a,72)}P(t?1640:1040,75,t?535:632,113,t?u:"#eb0c1a")}else if(r===1)i(0,0,2048,144,"#30363a"),b(m,816,0,2048,0,2048,144,743,144),b(g,1520,0,2048,0,2048,144,1447,144),b("#54ffa0",744,140,810,1,1522,1,1514,12,818,12,754,140),i(1520,0,528,9,"#ff62b3"),P(378,75,647,102,u);else{i(0,0,2048,144,m),i(0,0,859,144,u);for(let a=0;a<4;a++)for(let c=0;c<5;c++){const l=780+c*58+a*16,p=a*36;b((c+a)%3?"#0071cd":u,l,p,l+44,p,l+66,p+31,l+22,p+31)}P(392,71,694,105,m)}for(let a=0;a<2048;a+=144)i(a,0,1.8,144,"#10172851");i(0,134,2048,10,"#00000042")}v("front",0,0,2048,144,()=>z(!1)),v("side",0,160,2048,144,()=>z(!0));const w=["98","95","92","\u0414\u0422"],x=[h.price.toFixed(2),"65.40","60.80","73.50"];v("totem",0,328,448,1680,()=>{i(0,0,448,1680,r===1?"#242c30":u),r===0&&i(0,0,448,422,m),C(224,207,r===0?398:298),d(h.name,224,484,76,r===1?u:m,406,"900 Arial"),r===1&&b("#00bf63",0,755,448,553,448,1388,0,1388),i(22,570,404,103,r===1?"#1f252b":"#dce4ec"),d(["\u042D\u041A\u0422\u041E","ATUM","G-Drive"][r],222,626,78,r===1?u:"#1284c9",372,"italic Arial"),w.forEach((t,o)=>{const a=712+147*o;e.fillStyle="#0c131b",e.beginPath(),e.roundRect(15,a,418,126,r===0?42:9),e.fill(),d(t,84,a+65,62,"#dbe1ec",110),e.shadowColor=G,e.shadowBlur=9,d(x[o],281,a+66,89,G,271,"bold monospace"),e.shadowBlur=0}),i(0,1340,448,146,r===1?g:m),d("24 \u0447   \u2022   \u041A\u0410\u0424\u0415",224,1415,54,u,401),i(0,1494,448,186,"#32383f"),d("\u2192",224,1570,154,u,304)}),v("pump",464,328,640,768,()=>{i(0,0,640,768,"#c7cace"),i(14,14,612,380,Z);for(let t=0;t<3;t++)i(207,45+t*110,358,89,"#a5baa2"),d(["\u0421\u0423\u041C\u041C\u0410","\u041B\u0418\u0422\u0420\u042B","\u0426\u0415\u041D\u0410"][t],106,87+t*110,30,u,152),d(t===2?x[0]:"0.00",389,92+t*110,67,Z,310,"bold monospace");i(15,419,610,101,m),w.forEach((t,o)=>{const a=48+147*o;i(a,555,105,159,"#353844"),i(a+12,570,81,75,[g,"#269448","#2b75b6","#15171b"][o]),d(t,a+52,608,40,u,75),i(a+27,668,52,19,"#9b9e8e")}),d(h.name,320,473,53,u,567)});for(let t=0;t<4;t++)v("number"+t,464+386*t,1112,370,208,()=>{i(0,0,370,208,m),i(0,159,370,49,"#151921"),d(String(t+1),95,80,144,u,138),d("\u0415\u0412\u0420\u041E 5",251,79,40,u,176),d("98    95    92    \u0414\u0422",185,183,31,u,339)});v("shop",464,1340,1536,185,()=>{i(0,0,1536,185,r===1?g:m),d(h.shop,464,95,120,u,821),d("24   |   \u041A\u0410\u0424\u0415",1214,95,68,u,530)}),v("panel",1120,328,896,768,()=>{if(i(0,0,896,768,"#ccd5de"),r===1)b(m,0,574,896,8,896,768,0,768),b(g,361,768,896,442,896,768);else if(r===2)for(let t=0;t<3;t++)b(m,130+t*196,734,289+t*196,734,450+t*196,573,298+t*196,573);C(452,361,263)}),v("shelves",464,1544,1568,488,()=>{const t=rng(6432+r);i(0,0,1568,488,gradient(e,0,488,"#f3d9a8","#967a51","#3a2a27"));for(let o=0;o<11;o++){const a=o*144,c=o<3||o===8;if(i(a+12,24,121,7,"#fffada"),o===5||o===6){i(a,107,142,87,"#412c20"),d(o===5?"\u041A\u041E\u0424\u0415":"\u0412\u042B\u041F\u0415\u0427\u041A\u0410",a+71,133,18,"#ffecb3",130);for(let p=0;p<3;p++)i(a+15,153+12*p,55+t()*65,3,"#c09876");i(a,282,144,177,"#643c24"),i(a,276,144,12,"#ba9b79"),i(a+18,238,56,38,"#261e20");continue}const l=c?66:175+Math.floor(t()*42);i(a,l,137,455-l,"#292929"),i(a+5,l+5,126,37,c?"#d8fbff":m);for(let p=438;p>l+80;p-=55){const I=~~(t()*360);i(a+4,p,130,6,"#a69b90");for(let D=0;D<8;D++){const V=21+t()*24,s=a+7+15.7*D;i(s,p-V,13,V,"hsl("+(I+t()*32)+",49%,"+(23+t()*39)+"%)"),i(s,p-V*.78,12,6,"#fff7e29a"),i(s+1,p+1,8,4,"#ffe6ae"),c&&i(s+3,p-V-5,6,6,"#aeb4b6")}}c&&i(a+4,l+46,3,382-l,"#efffff")}});const N=tex(e);return N.anisotropy=8,{map:N,areas:A}}function stationMesh(r,e){const A=[],h=[],m=[],g=[],G=[],u=new T.BoxGeometry,Z=new T.PlaneGeometry,i=new T.CylinderGeometry(1,1,1,12),b=new T.Object3D,d=new T.Matrix3,v=new T.Vector3,C=new T.Color,{color:P,stripe:z}=stationBrands[r],w="#8a9197",x="#e1e4e6",N="#11151c",t="#383e48",o=1,a=2,c=3,l=4,p=5,I=6,D=7;function V(n,f,L,O,y,F,R,S,k=0,M=null,j=0){const oe=A.length/3,Y=n.attributes;b.position.set(f,L,O),b.scale.set(y,F,R),b.rotation.set(0,j,0),b.updateMatrix(),d.getNormalMatrix(b.matrix),C.set(S).convertLinearToSRGB();const J=M&&e[M];for(let H=0;H<Y.position.count;H++)v.fromBufferAttribute(Y.position,H).applyMatrix4(b.matrix),A.push(v.x,v.y,v.z),v.fromBufferAttribute(Y.normal,H).applyMatrix3(d).normalize(),h.push(v.x,v.y,v.z),m.push(C.r,C.g,C.b,k),J?g.push(J[0]+Y.uv.getX(H)*J[2],J[1]+Y.uv.getY(H)*J[3]):g.push(0,0);for(const H of n.index.array)G.push(oe+H)}const s=(...n)=>V(u,...n),Q=(n,f,L,O,y,F,R=0,S=I)=>V(Z,n,f,L,O,y,1,x,S,F,R),K=-Math.PI/2;function $(n,f,L){const O=new T.CatmullRomCurve3(n.map(F=>new T.Vector3(...F))),y=new T.TubeGeometry(O,n.length*2,f,6,!1);V(y,0,0,0,1,1,1,L,o)}const{width:U,length:q}=stationRoofs[r],E=13;s(E,4.87,0,U,.19,q,x,c),s(E,5.04,0,U+.07,.11,q+.07,t,o),s(E,5.55,0,U,.96,q,r===1?t:w,o),s(E,6.06,0,U+.06,.07,q+.06,w,o),s(E,6.14,0,U,.11,q,"#98a8b8",p);function ee(n,f,L,O,y){const F=new T.PlaneGeometry(1,1,1,10),R=F.attributes.position;if(r===2)for(let S=0;S<R.count;S++)R.setZ(S,.19*(1-4*R.getY(S)**2));F.computeVertexNormals(),V(F,n,5.55,f,L,1.01,1,x,I,y,O)}for(const n of[-1,1])ee(E,n*(q/2+.011),U,n===1?0:Math.PI,"front"),ee(E+n*(U/2+.011),0,q,n*Math.PI/2,"side");for(const n of[-7.3,-2.5,2.5,7.3])for(const f of[6.9,13,19.1])s(f,4.77,n,.59,.056,.61,t),s(f,4.731,n,.43,.042,.46,"#effaff",a);const{x:_,z:X}=priceTower;s(_,.26,X,priceTower.w,.6,priceTower.d,w),s(_,.59,X,2.3,.09,1.19,x,p),s(_,4.02,X,1.92,7.06,.53,r===1?t:P,o);for(const n of[-1,1])Q(_,4.04,X+n*.27,1.84,6.94,"totem",n===1?0:Math.PI),s(_+n*.954,4.04,X,.026,6.96,.07,r===1?"#48f580":z,a);s(_,7.59,X,1.98,.11,.63,x,p);function te({x:n,z:f,w:L,d:O,pumpZ:y,number:F}){const R=F-1;s(n,.09,f,L,.24,O,w,o),s(n,.222,f,1.57,.035,4.91,"#575b60");for(const k of[-1,1]){const M=f+k*2.39;$([[n-.7,.22,M-k*.35],[n-.7,.52,M-k*.35],[n-.55,.56,M],[n+.55,.56,M],[n+.7,.52,M-k*.35],[n+.7,.22,M-k*.35]],.044,r===1?z:P)}const S=f-1.08;s(n,2.48,S,.78,4.7,.78,x,o);for(const k of[-1,1])s(n+k*.38,2.5,S,.058,4.49,.81,P,o);s(n,.5,S,.85,.58,.86,t,o),s(n,4.65,S,.93,.27,.92,w,o),r===1&&(s(n,3.55,y-.73,.87,2.43,3.02,x),Q(n-.44,3.55,y-.73,3.02,2.43,"panel",K,D),s(n,1.26,y+.66,.86,2.17,.25,z),Q(n,2.5,y+.79,.85,4.48,"panel",0,D)),s(n,3.28,S+.44,1.12,.65,.13,t),Q(n,3.28,S+.51,1.08,.61,"number"+R),Q(n-.456,3.19,S,.97,.55,"number"+R,K),s(n,1.11,y,.85,1.78,1.22,x,o),s(n,.41,y,.9,.35,1.29,t,o),s(n,2.16,y,.94,.33,1.58,P,o),s(n,2.34,y,.96,.042,1.61,w,o),Q(n,1.2,y+.613,.826,1.39,"panel",0,D);for(const k of[-1,1])Q(n+k*.43,1.38,y,1.03,1.15,"pump",k*Math.PI/2,D),s(n+k*.44,1.975,y,.058,.035,1.12,t,o);for(let k=0;k<4;k++){const M=n-.309+k*.203,j=y+.66+k*.027;s(M,1.53,j,.17,.74,.13,N),s(M,1.54,j+.074,.087,.33,.083,[z,"#268759","#2454ab","#262527"][k],o),$([[M,2.08,j],[M+.045,1.86,j+.094],[M+.055,.52,j+.25],[M,.335,j+.29],[M-.073,.49,j+.32],[M-.069,1.19,j+.26],[M,1.45,j+.14]],.021,N)}V(i,n-.44,.61,f+1.79,.139,.77,.139,"#b31a10",o),V(i,n-.44,.99,f+1.79,.073,.1,.073,w,o),s(n-.44,1.04,f+1.79,.19,.085,.067,N),s(n-.44,.72,f+1.925,.146,.204,.014,x)}pumpIslands.forEach(te);const B=shopFront;s(B+2.42,1.93,0,4.7,4.05,16,w),s(B+2.31,4.08,0,5.31,.28,16.42,t,o),s(B+2.31,4.28,0,5.35,.17,16.47,x,p),s(B-.18,3.54,0,.47,.86,16.26,r===1?t:P),Q(B-.421,3.53,0,7.12,.84,"shop",K),Q(B+2.23,3.53,8.018,4.48,.67,"shop");for(let n=-5;n<=5;n++){const f=n*1.35;s(B-.22,1.7,f,.044,2.65,1.33,"#87a0b0",l),s(B-.26,.38,f,.18,.16,1.34,w,o),(n===-3||n===4)&&Q(B-.29,1.49,f,.75,.93,"panel",K,D),s(B-.26,1.71,f-.66,.11,2.74,.073,t,o),s(B-.26,2.47,f,.11,.053,1.33,t,o),s(B-.32,3.04,f,.2,.04,.84,"#ffe9bd",a)}for(const n of[-.35,.35])s(B-.32,1.52,n,.052,.7,.038,w,o);const W=new T.BufferGeometry;for(const[n,f,L]of[["position",A,3],["normal",h,3],["paint",m,4],["uv",g,2]])W.setAttribute(n,new T.Float32BufferAttribute(f,L));return W.setIndex(G),W.computeBoundingSphere(),W}const serviceArea=(()=>{const r=[],e=new T.Mesh,A=new T.Vector4,h=new T.Vector3,m=new T.Vector2;uniforms.stationOrigin={value:A},uniforms.stationAxes={value:m},uniforms.stationTint={value:h};const g=surface(256,128),G=tex(g),u=new T.Vector2;G.generateMipmaps=!1,G.minFilter=T.LinearFilter;let Z;function i(C){const P=fuel.meter;if(!P||P.station!==C){u.set(0,0);return}const z=pumpIslands[P.number-1];u.set(z.x+.43*P.side,z.pumpZ);const w=fuel.amount;Z!==w&&(Z=w,g.fillStyle="#a5baa2",g.fillRect(0,0,256,128),g.font="bold 43px monospace",g.textAlign="right",g.textBaseline="middle",g.fillStyle="#151921",g.fillText(w,240,32),g.fillText(P.litres.toFixed(2),240,96),G.needsUpdate=!0)}const b={...beamUniforms,pumpFace:{value:u},pumpLCD:{value:G},atlas:{value:null},grain:{value:noise},stationOrigin:uniforms.stationOrigin,stationTint:uniforms.stationTint},d=new T.ShaderMaterial({...horizonBlend,uniforms:b,vertexShader:`
   attribute vec4 paint;
   varying vec3 local,world,nor,eye,roadNormal;
   varying vec2 tile;
   varying vec4 pigment;
   void main(){
    local=position;world=(modelMatrix*vec4(position,1.)).xyz;
    nor=normal;eye=(cameraPosition-world)*mat3(modelMatrix);
    roadNormal=mat3(modelMatrix)*normal;
    pigment=paint;tile=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }`,fragmentShader:headlightsGLSL+`
   uniform sampler2D atlas,grain,pumpLCD;
   uniform vec2 pumpFace;
   uniform vec4 stationOrigin;
   uniform vec3 stationTint;
   varying vec3 local,world,nor,eye,roadNormal;
   varying vec2 tile;
   varying vec4 pigment;
   float randomAt(vec2 st){return texture2D(grain,st/512.).r;}
   float sq(float t){return t*t;}
   void main(){
    vec3 n=normalize(nor),v=normalize(eye);
    vec2 st=abs(n.y)>.6?local.xz:abs(n.x)>.6?local.zy:local.xy;
    float grit=randomAt(st*162.),streak=randomAt(st*vec2(34.,1.4));
    float grime=.82+.17*streak+.1*grit;
    float kind=pigment.w;
    vec3 base=pigment.rgb;
    vec3 led=vec3(0.),spec=vec3(0.);
    float gloss=.025;
    if(kind>5.5){
     vec3 ink=texture2D(atlas,tile).rgb;
     if(pumpFace.x>0.&&abs(local.x-pumpFace.x)<.01&&abs(local.z-pumpFace.y)<.52){
      vec2 px=vec2(tile.x,1.-tile.y)*2048.-vec2(464.,328.);
      float y=px.y-45.;
      if(px.x>=207.&&px.x<565.&&y>=0.&&y<199.&&mod(y,110.)<89.){
       float row=floor(y/110.)+mod(y,110.)/89.;
       ink=texture2D(pumpLCD,vec2((px.x-207.)/358.,1.-row*.5)).rgb;
      }
     }
     base=ink;
     if(kind<6.5){
      float bright=max(ink.r,max(ink.g,ink.b));
      float sat=bright-min(ink.r,min(ink.g,ink.b));
      float source=smoothstep(.78,.97,bright);
      if(local.y>5.&&local.z<12.)source*=.85+.15*smoothstep(.16,.41,sat);
      led=ink*(.19+.83*source);
      gloss=.11;
     }else if(tile.x<.54&&tile.y>.61&&local.y>1.38){
      led=ink*.51;
     }
    }else if(kind>4.5){
     base*=.59+.36*grit;
     led=vec3(.09,.11,.14);
    }else if(kind>3.5){
     // Parallax through the glass. Recessed rows of packages, cool
     // refrigerators, the dark door opening and reflections of the forecourt.
     vec2 room=local.zy-v.zy*(1.15/max(.21,-v.x));
     vec2 shopUV=clamp(vec2(.5+room.x/21.,room.y/3.35),.003,.997);
     vec3 store=texture2D(atlas,(vec2(464.,16.)+shopUV*vec2(1568.,488.))/2048.).rgb;
     float door=step(abs(local.z),.66);
     vec3 back=store*mix(1.,.61,door);
     vec3 ray=reflect(-v,n);
     float bars=pow(max(0.,cos(ray.z*23.)),24.);
     led=back*.72+vec3(.16,.18,.22)*bars+stationTint*.19*sq(max(0.,ray.y));
     base=vec3(.07,.1,.13);gloss=.67;
    }else if(kind>2.5){
     float seam=abs(fract(local.x*4.)-.5);
     base*=.72+.28*smoothstep(.0,.075,seam+fwidth(local.x));
    }else if(kind>1.5){
     led=base*1.35;
    }else if(kind>.5)gloss=.32;
    float occlusion=.48+.52*smoothstep(.13,.74,local.y);
    float belowRoof=1.-smoothstep(4.79,4.96,local.y);
    float under=belowRoof*(1.-smoothstep(9.,13.,abs(local.z)));
    vec3 energy=vec3(.007,.009,.016)+under*vec3(.019,.024,.033);
    vec3 beam=headlampLight(world)*crestShadow(world);
    vec3 surfaceNormal=normalize(roadNormal);
    vec3 towardLamps=normalize(vec3(0.,.648,-1.91)*signalFrame-world);
    energy+=beam*beam*(.12+.88*max(dot(towardLamps,surfaceNormal),0.));
    energy+=signals(world,surfaceNormal,vec3(0.),0.,1.);
    // Three rows of four fixtures. Keep highlights local to brushed
    // metal, wet paint and the shop windows, not the entire structure.
    if(under>0.){
     for(int i=0;i<3;i++)for(int j=0;j<4;j++){
      vec3 l=vec3(6.9+6.1*float(i),4.7,(float(j)-1.5)*4.88)-local;
      float fall=1./(1.+dot(l,l)*.24);
      vec3 light=normalize(l),halfway=normalize(light+v);
      float diffuse=max(0.,dot(n,light));
      energy+=vec3(.42,.459,.51)*diffuse*fall*under;
      spec+=vec3(.8,.87,1.)*pow(max(0.,dot(n,halfway)),40.)*fall*gloss*under*6.;
     }
     if(kind>2.5&&kind<3.5){
      vec2 d=vec2(mod(local.x-3.85,6.1)-3.05,mod(local.z,4.88)-2.44);
      energy+=vec3(.023,.026,.031)+.35*exp(-dot(d,d)*1.95);
     }
    }
    energy+=stationTint*stationTint*.092*exp(-2.*abs(local.y-5.22));
    if(kind<1.5){
     // Cladding joints, road grime and a narrow grazing reflection.
     float joint=1.-smoothstep(.0,.018+fwidth(local.y),abs(fract(local.y*.78)-.5));
     base*=1.-.24*joint;
     spec+=vec3(.21,.26,.33)*gloss*pow(1.-abs(dot(n,v)),3.);
    }
    float salt=(1.-smoothstep(.15,1.15,local.y))*(.12+.25*streak)*grit;
    base=mix(base,vec3(.5,.46,.39),salt);
    vec3 result=sqrt(base*base*energy*grime*occlusion+led*led+spec);
    float d=length(eye);
    float fog=exp(-(.0026+.008*snowDensity)*d);
    result=mix(vec3(.038,.052,.084),result,fog);
    gl_FragColor=vec4(result,stationOrigin.w);
   }`});e.material=d,e.visible=!1,e.renderOrder=1,scene.add(e);let v=-1;return{model:e,place(C,P,z){const w=winterBlock(distance),x=w.station,N=x-distance,t=lampVisibility(N);if(A.w=t,e.visible=t>0,!t)return 0;i(x);const o=w.chain;if(v!==o){if(!r[o]){const{map:c,areas:l}=stationAtlas(o);r[o]={map:c,geo:stationMesh(o,l)}}e.geometry=r[o].geo,b.atlas.value=r[o].map,e.name=stationBrands[o].name,h.fromArray([[1,.07,.045],[.07,1,.34],[.035,.39,1]][o]),v=o}const a=stationX(x)-C-offset;e.position.set(a*P-N*z,roadHeight(x)-chassisHeave,-N*P-a*z),e.rotation.y=yaw-heading(x),e.updateMatrix(),A.set(e.position.x,e.position.y,e.position.z,t),m.set(cos(e.rotation.y),sin(e.rotation.y));for(let c=0;c<2;c++){const l=lamps[c].set(6.9,4.71,c?7.3:-7.3).applyMatrix4(e.matrix);lampPower[c]=.21*t,aura(t*.15,l.x,l.y,l.z,5,5)}return 2}}})();
