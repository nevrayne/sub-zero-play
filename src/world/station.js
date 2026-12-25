function stationX(r){return route(r)+vergeShift}const pumpIslands=Array.from({length:4},(r,e)=>{const A=e%2?16.65:9.35,d=e<2?4.7:-4.7;return{x:A,z:d,w:1.65,d:4.98,pumpZ:d+.68,number:e+1,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043E\u0441\u0442\u0440\u043E\u0432\u043A\u043E\u043C \u0410\u0417\u0421"}}),priceTower={x:16.65,z:14.9,w:2.28,d:1.18,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u0442\u0435\u043B\u043E\u0439 \u0410\u0417\u0421"},shopFront=22.3,stationRoofs=[{width:16.2,length:21},{width:17,length:20},{width:16.7,length:19}];function canopyExposure(){const r=stationPose();if(!r)return 1;const{width:e,length:A}=stationRoofs[winterBlock(distance).chain],d=max(abs(r.x-13)-e*.5,abs(r.z)-A*.5);return smoothSnow((d+2.5)/3)}const stationSolids=[...pumpIslands,priceTower,{x:shopFront+2.25,z:0,w:5.2,d:16,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u043E\u043C \u0410\u0417\u0421"}];function stationPose(){const r=winterBlock(distance).station,e=distance-r;if(abs(e)>36)return null;const A=heading(r),d=cos(A),m=sin(A),b=route(distance)+offset-stationX(r);return{x:b*d-e*m,z:-b*m-e*d,c:d,s:m,angle:yaw-A}}const stationBrands=[{name:"\u041B\u0423\u041A\u041E\u0419\u041B",grade:100,quality:100,price:1.8,color:"#cb1025",stripe:"#ff2635",ink:"#ff382f",shop:"\u041C\u0418\u041D\u0418\u041C\u0410\u0420\u041A\u0415\u0422"},{name:"\u0411\u0410\u0428\u041D\u0415\u0424\u0422\u042C",grade:95,quality:85,price:1.2,color:"#00874b",stripe:"#c50264",ink:"#6dff9d",shop:"\u043C\u0430\u0440\u043A\u0435\u0442"},{name:"\u0413\u0410\u0417\u041F\u0420\u041E\u041C\u041D\u0415\u0424\u0422\u042C",grade:98,quality:95,price:1.5,color:"#0054b5",stripe:"#0083e0",ink:"#eafaff",shop:"\u041A\u0410\u0424\u0415"}];function stationAtlas(r){const e=surface(2048,2048),A={},d=stationBrands[r],{color:m,stripe:b,ink:G}=d,u="#f6f7fa",H="#151921";function i(t,o,a,c,s){e.fillStyle=s,e.fillRect(t,o,a,c)}function h(t,...o){e.fillStyle=t,e.beginPath();for(let a=0;a<o.length;a+=2)e.lineTo(o[a],o[a+1]);e.fill()}function g(t,o,a,c,s,p,q="bold Arial"){const V=q.indexOf(" ");e.font=q.slice(0,V)+" "+c+"px "+q.slice(V+1),e.textAlign="center",e.textBaseline="middle",e.fillStyle=s,e.save(),e.translate(o,a),e.scale(min(1.3,p/e.measureText(t).width),1),e.fillText(t,0,0),e.restore()}function v(t,o,a,c,s,p){e.save(),e.translate(o,a),e.beginPath(),e.rect(0,0,c,s),e.clip(),p(c,s),e.restore(),A[t]=[(o+1)/2048,1-(a+s-1)/2048,(c-2)/2048,(s-2)/2048]}function C(t,o,a){e.save(),e.translate(t,o),e.scale(a/100,a/100),r===0?(i(-50,-50,100,100,m),e.lineWidth=10,e.lineCap="round",e.lineJoin="round",e.strokeStyle=u,e.stroke(new Path2D("M-37 -34V24Q-37 37 -24 37H38L18 -2L36 -35 M-17 -34V6C-17 21 5 21 5 6V-35"))):r===1?(disk(e,0,0,49,"#00bf61"),e.beginPath(),e.arc(0,0,49,0,tau),e.clip(),h("#ec0082",-50,-50,50,-50,50,-25,0,9,-50,-25),h("#c0e79d",-50,-28,0,2,0,27,-50,-3),h(u,0,2,50,-29,50,-4,0,27)):(e.fillStyle=m,e.fill(new Path2D("M0 -50Q22 -19 0 7Q10 -15 0 -29Q-10 -15 0 7Q-22 -19 0 -50 M-4 9Q-25 43 7 28L-4 16L8 4H36V42H4Q-38 42 -35 10V-3H-4Z"))),e.restore()}function S(t,o,a,c,s){r===0?(g("\u041B\u0423\u041A",t-a*.25,o,c,s,a*.49,"900 Arial"),g("\u0419\u041B",t+a*.335,o,c,s,a*.32,"900 Arial"),e.save(),e.translate(t+a*.08,o),e.scale(a*.00144,c*.009),e.fillStyle=s,e.fill(new Path2D("M0 -49C-13 -21 -50 -7 -50 12C-50 52 50 52 50 12C50 -7 13 -21 0 -49M-7 30Q-45 18 -15 -10Q-27 12 -7 30Z"),"evenodd"),e.restore()):(C(t-a*.43,o,c*1.08),g(d.name,t+a*.07,o,c*.84,s,a*.84,"900 Arial"))}function z(t){if(r===0){if(i(0,0,2048,144,t?m:"#d2d6d9"),t)i(72,77,1170,5,u);else for(const a of[-1,1])for(let c=0;c<3;c++){const s=1024+a*(958-c*49);h(m,s,24,s-21*a,24,s-52*a,72,s-21*a,120,s,120,s-30*a,72)}S(t?1640:1040,75,t?535:632,113,t?u:"#eb0c1a")}else if(r===1)i(0,0,2048,144,"#30363a"),h(m,816,0,2048,0,2048,144,743,144),h(b,1520,0,2048,0,2048,144,1447,144),h("#54ffa0",744,140,810,1,1522,1,1514,12,818,12,754,140),i(1520,0,528,9,"#ff62b3"),S(378,75,647,102,u);else{i(0,0,2048,144,m),i(0,0,859,144,u);for(let a=0;a<4;a++)for(let c=0;c<5;c++){const s=780+c*58+a*16,p=a*36;h((c+a)%3?"#0071cd":u,s,p,s+44,p,s+66,p+31,s+22,p+31)}S(392,71,694,105,m)}for(let a=0;a<2048;a+=144)i(a,0,1.8,144,"#10172851");i(0,134,2048,10,"#00000042")}v("front",0,0,2048,144,()=>z(!1)),v("side",0,160,2048,144,()=>z(!0));const w=[String(d.grade),"92","\u0414\u0422","\u0413\u0410\u0417"],x=["$"+d.price.toFixed(2),"$1.10","$1.30","$0.80"];v("totem",0,328,448,1680,()=>{i(0,0,448,1680,r===1?"#242c30":u),r===0&&i(0,0,448,422,m),C(224,207,r===0?398:298),g(d.name,224,484,76,r===1?u:m,406,"900 Arial"),r===1&&h("#00bf63",0,755,448,553,448,1388,0,1388),i(22,570,404,103,r===1?"#1f252b":"#dce4ec"),g("\u0410\u0418-"+d.grade,222,626,78,r===1?u:"#1284c9",372,"italic Arial"),w.forEach((t,o)=>{const a=712+147*o;e.fillStyle="#0c131b",e.beginPath(),e.roundRect(15,a,418,126,r===0?42:9),e.fill(),g(t,84,a+65,62,"#dbe1ec",110),e.shadowColor=G,e.shadowBlur=9,g(x[o],281,a+66,89,G,271,"bold monospace"),e.shadowBlur=0}),i(0,1340,448,146,r===1?b:m),g("24 \u0447   \u2022   \u041A\u0410\u0424\u0415",224,1415,54,u,401),i(0,1494,448,186,"#32383f"),g("\u2192",224,1570,154,u,304)}),v("pump",464,328,640,768,()=>{i(0,0,640,768,"#c7cace"),i(14,14,612,380,H);for(let t=0;t<3;t++)i(207,45+t*110,358,89,"#a5baa2"),g(["\u0421\u0423\u041C\u041C\u0410","\u041B\u0418\u0422\u0420\u042B","\u0426\u0415\u041D\u0410"][t],106,87+t*110,30,u,152),g(t===2?x[0]:t?"0.00":"$0.00",389,92+t*110,67,H,310,"bold monospace");i(15,419,610,101,m),w.forEach((t,o)=>{const a=48+147*o;i(a,555,105,159,"#353844"),i(a+12,570,81,75,[b,"#269448","#2b75b6","#15171b"][o]),g(t,a+52,608,40,u,75),i(a+27,668,52,19,"#9b9e8e")}),g(d.name,320,473,53,u,567)});for(let t=0;t<4;t++)v("number"+t,464+386*t,1112,370,208,()=>{i(0,0,370,208,m),i(0,159,370,49,"#151921"),g(String(t+1),95,80,144,u,138),g("\u0415\u0412\u0420\u041E 5",251,79,40,u,176),g("\u0410\u0418-"+d.grade+"    92    \u0414\u0422    \u0413\u0410\u0417",185,183,31,u,339)});v("shop",464,1340,1536,185,()=>{i(0,0,1536,185,r===1?b:m),g(d.shop,464,95,120,u,821),g("24   |   \u041A\u0410\u0424\u0415",1214,95,68,u,530)}),v("panel",1120,328,896,768,()=>{if(i(0,0,896,768,"#ccd5de"),r===1)h(m,0,574,896,8,896,768,0,768),h(b,361,768,896,442,896,768);else if(r===2)for(let t=0;t<3;t++)h(m,130+t*196,734,289+t*196,734,450+t*196,573,298+t*196,573);C(452,361,263)}),v("shelves",464,1544,1568,488,()=>{const t=rng(6432+r);i(0,0,1568,488,gradient(e,0,488,"#f3d9a8","#967a51","#3a2a27"));for(let o=0;o<11;o++){const a=o*144,c=o<3||o===8;if(i(a+12,24,121,7,"#fffada"),o===5||o===6){i(a,107,142,87,"#412c20"),g(o===5?"\u041A\u041E\u0424\u0415":"\u0412\u042B\u041F\u0415\u0427\u041A\u0410",a+71,133,18,"#ffecb3",130);for(let p=0;p<3;p++)i(a+15,153+12*p,55+t()*65,3,"#c09876");i(a,282,144,177,"#643c24"),i(a,276,144,12,"#ba9b79"),i(a+18,238,56,38,"#261e20");continue}const s=c?66:175+Math.floor(t()*42);i(a,s,137,455-s,"#292929"),i(a+5,s+5,126,37,c?"#d8fbff":m);for(let p=438;p>s+80;p-=55){const q=~~(t()*360);i(a+4,p,130,6,"#a69b90");for(let V=0;V<8;V++){const L=21+t()*24,l=a+7+15.7*V;i(l,p-L,13,L,"hsl("+(q+t()*32)+",49%,"+(23+t()*39)+"%)"),i(l,p-L*.78,12,6,"#fff7e29a"),i(l+1,p+1,8,4,"#ffe6ae"),c&&i(l+3,p-L-5,6,6,"#aeb4b6")}}c&&i(a+4,s+46,3,382-s,"#efffff")}});const N=tex(e);return N.anisotropy=8,{map:N,areas:A}}function stationMesh(r,e){const A=[],d=[],m=[],b=[],G=[],u=new T.BoxGeometry,H=new T.PlaneGeometry,i=new T.CylinderGeometry(1,1,1,12),h=new T.Object3D,g=new T.Matrix3,v=new T.Vector3,C=new T.Color,{color:S,stripe:z}=stationBrands[r],w="#8a9197",x="#e1e4e6",N="#11151c",t="#383e48",o=1,a=2,c=3,s=4,p=5,q=6,V=7;function L(n,f,D,O,y,F,R,P,k=0,M=null,j=0){const oe=A.length/3,X=n.attributes;h.position.set(f,D,O),h.scale.set(y,F,R),h.rotation.set(0,j,0),h.updateMatrix(),g.getNormalMatrix(h.matrix),C.set(P).convertLinearToSRGB();const Y=M&&e[M];for(let I=0;I<X.position.count;I++)v.fromBufferAttribute(X.position,I).applyMatrix4(h.matrix),A.push(v.x,v.y,v.z),v.fromBufferAttribute(X.normal,I).applyMatrix3(g).normalize(),d.push(v.x,v.y,v.z),m.push(C.r,C.g,C.b,k),Y?b.push(Y[0]+X.uv.getX(I)*Y[2],Y[1]+X.uv.getY(I)*Y[3]):b.push(0,0);for(const I of n.index.array)G.push(oe+I)}const l=(...n)=>L(u,...n),Q=(n,f,D,O,y,F,R=0,P=q)=>L(H,n,f,D,O,y,1,x,P,F,R),J=-Math.PI/2;function W(n,f,D){const O=new T.CatmullRomCurve3(n.map(F=>new T.Vector3(...F))),y=new T.TubeGeometry(O,n.length*2,f,6,!1);L(y,0,0,0,1,1,1,D,o)}const{width:Z,length:$}=stationRoofs[r],E=13;l(E,4.87,0,Z,.19,$,x,c),l(E,5.04,0,Z+.07,.11,$+.07,t,o),l(E,5.55,0,Z,.96,$,r===1?t:w,o),l(E,6.06,0,Z+.06,.07,$+.06,w,o),l(E,6.14,0,Z,.11,$,"#98a8b8",p);function ee(n,f,D,O,y){const F=new T.PlaneGeometry(1,1,1,10),R=F.attributes.position;if(r===2)for(let P=0;P<R.count;P++)R.setZ(P,.19*(1-4*R.getY(P)**2));F.computeVertexNormals(),L(F,n,5.55,f,D,1.01,1,x,q,y,O)}for(const n of[-1,1])ee(E,n*($/2+.011),Z,n===1?0:Math.PI,"front"),ee(E+n*(Z/2+.011),0,$,n*Math.PI/2,"side");for(const n of[-7.3,-2.5,2.5,7.3])for(const f of[6.9,13,19.1])l(f,4.77,n,.59,.056,.61,t),l(f,4.731,n,.43,.042,.46,"#effaff",a);const{x:U,z:_}=priceTower;l(U,.26,_,priceTower.w,.6,priceTower.d,w),l(U,.59,_,2.3,.09,1.19,x,p),l(U,4.02,_,1.92,7.06,.53,r===1?t:S,o);for(const n of[-1,1])Q(U,4.04,_+n*.27,1.84,6.94,"totem",n===1?0:Math.PI),l(U+n*.954,4.04,_,.026,6.96,.07,r===1?"#48f580":z,a);l(U,7.59,_,1.98,.11,.63,x,p);function te({x:n,z:f,w:D,d:O,pumpZ:y,number:F}){const R=F-1;l(n,.09,f,D,.24,O,w,o),l(n,.222,f,1.57,.035,4.91,"#575b60");for(const k of[-1,1]){const M=f+k*2.39;W([[n-.7,.22,M-k*.35],[n-.7,.52,M-k*.35],[n-.55,.56,M],[n+.55,.56,M],[n+.7,.52,M-k*.35],[n+.7,.22,M-k*.35]],.044,r===1?z:S)}const P=f-1.08;l(n,2.48,P,.78,4.7,.78,x,o);for(const k of[-1,1])l(n+k*.38,2.5,P,.058,4.49,.81,S,o);l(n,.5,P,.85,.58,.86,t,o),l(n,4.65,P,.93,.27,.92,w,o),r===1&&(l(n,3.55,y-.73,.87,2.43,3.02,x),Q(n-.44,3.55,y-.73,3.02,2.43,"panel",J,V),l(n,1.26,y+.66,.86,2.17,.25,z),Q(n,2.5,y+.79,.85,4.48,"panel",0,V)),l(n,3.28,P+.44,1.12,.65,.13,t),Q(n,3.28,P+.51,1.08,.61,"number"+R),Q(n-.456,3.19,P,.97,.55,"number"+R,J),l(n,1.11,y,.85,1.78,1.22,x,o),l(n,.41,y,.9,.35,1.29,t,o),l(n,2.16,y,.94,.33,1.58,S,o),l(n,2.34,y,.96,.042,1.61,w,o),Q(n,1.2,y+.613,.826,1.39,"panel",0,V);for(const k of[-1,1])Q(n+k*.43,1.38,y,1.03,1.15,"pump",k*Math.PI/2,V),l(n+k*.44,1.975,y,.058,.035,1.12,t,o);for(let k=0;k<4;k++){const M=n-.309+k*.203,j=y+.66+k*.027;l(M,1.53,j,.17,.74,.13,N),l(M,1.54,j+.074,.087,.33,.083,[z,"#268759","#2454ab","#262527"][k],o),W([[M,2.08,j],[M+.045,1.86,j+.094],[M+.055,.52,j+.25],[M,.335,j+.29],[M-.073,.49,j+.32],[M-.069,1.19,j+.26],[M,1.45,j+.14]],.021,N)}L(i,n-.44,.61,f+1.79,.139,.77,.139,"#b31a10",o),L(i,n-.44,.99,f+1.79,.073,.1,.073,w,o),l(n-.44,1.04,f+1.79,.19,.085,.067,N),l(n-.44,.72,f+1.925,.146,.204,.014,x)}pumpIslands.forEach(te);const B=shopFront;l(B+2.42,1.93,0,4.7,4.05,16,w),l(B+2.31,4.08,0,5.31,.28,16.42,t,o),l(B+2.31,4.28,0,5.35,.17,16.47,x,p),l(B-.18,3.54,0,.47,.86,16.26,r===1?t:S),Q(B-.421,3.53,0,7.12,.84,"shop",J),Q(B+2.23,3.53,8.018,4.48,.67,"shop");for(let n=-5;n<=5;n++){const f=n*1.35;l(B-.22,1.7,f,.044,2.65,1.33,"#87a0b0",s),l(B-.26,.38,f,.18,.16,1.34,w,o),(n===-3||n===4)&&Q(B-.29,1.49,f,.75,.93,"panel",J,V),l(B-.26,1.71,f-.66,.11,2.74,.073,t,o),l(B-.26,2.47,f,.11,.053,1.33,t,o),l(B-.32,3.04,f,.2,.04,.84,"#ffe9bd",a)}for(const n of[-.35,.35])l(B-.32,1.52,n,.052,.7,.038,w,o);const K=new T.BufferGeometry;for(const[n,f,D]of[["position",A,3],["normal",d,3],["paint",m,4],["uv",b,2]])K.setAttribute(n,new T.Float32BufferAttribute(f,D));return K.setIndex(G),K.computeBoundingSphere(),K}const serviceArea=(()=>{const r=[],e=new T.Mesh,A=new T.Vector4,d=new T.Vector3,m=new T.Vector2;uniforms.stationOrigin={value:A},uniforms.stationAxes={value:m},uniforms.stationTint={value:d};const b=surface(256,128),G=tex(b),u=new T.Vector2;G.generateMipmaps=!1,G.minFilter=T.LinearFilter;let H;function i(C){const S=fuel.meter;if(!S||S.station!==C){u.set(0,0);return}const z=pumpIslands[S.number-1];u.set(z.x+.43*S.side,z.pumpZ);const w=fuel.amount;H!==w&&(H=w,b.fillStyle="#a5baa2",b.fillRect(0,0,256,128),b.font="bold 43px monospace",b.textAlign="right",b.textBaseline="middle",b.fillStyle="#151921",b.fillText("$"+w,240,32),b.fillText(S.litres.toFixed(2),240,96),G.needsUpdate=!0)}const h={...beamUniforms,pumpFace:{value:u},pumpLCD:{value:G},atlas:{value:null},grain:{value:noise},stationOrigin:uniforms.stationOrigin,stationTint:uniforms.stationTint},g=new T.ShaderMaterial({...horizonBlend,uniforms:h,vertexShader:`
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
   }`});e.material=g,e.visible=!1,e.renderOrder=1,scene.add(e);let v=-1;return{model:e,place(C,S,z){const w=winterBlock(distance),x=w.station,N=x-distance,t=lampVisibility(N);if(A.w=t,e.visible=t>0,!t)return 0;i(x);const o=w.chain;if(v!==o){if(!r[o]){const{map:c,areas:s}=stationAtlas(o);r[o]={map:c,geo:stationMesh(o,s)}}e.geometry=r[o].geo,h.atlas.value=r[o].map,e.name=stationBrands[o].name,d.fromArray([[1,.07,.045],[.07,1,.34],[.035,.39,1]][o]),v=o}const a=stationX(x)-C-offset;e.position.set(a*S-N*z,roadHeight(x)-chassisHeave,-N*S-a*z),e.rotation.y=yaw-heading(x),e.updateMatrix(),A.set(e.position.x,e.position.y,e.position.z,t),m.set(cos(e.rotation.y),sin(e.rotation.y));for(let c=0;c<2;c++){const s=lamps[c].set(6.9,4.71,c?7.3:-7.3).applyMatrix4(e.matrix);lampPower[c]=.21*t,aura(t*.15,s.x,s.y,s.z,5,5)}return 2}}})();
