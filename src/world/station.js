const pumpIslands=Array.from({length:4},(s,n)=>{const V=n%2?16.65:9.35,x=n<2?4.7:-4.7;return{x:V,z:x,w:1.65,d:4.98,pumpZ:x+.68,number:n+1,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043E\u0441\u0442\u0440\u043E\u0432\u043A\u043E\u043C \u0410\u0417\u0421"}}),priceTower={x:16.65,z:14.9,w:2.28,d:1.18,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u0442\u0435\u043B\u043E\u0439 \u0410\u0417\u0421"},shopFront=22.3,stationRoofs=[{width:16.2,length:21},{width:17,length:20},{width:16.7,length:19}];function canopyExposure(){const s=stationPose();if(!s)return 1;const{width:n,length:V}=stationRoofs[winterBlock(distance).chain],x=max(abs(s.x-13)-n*.5,abs(s.z)-V*.5);return smoothSnow((x+2.5)/3)}const stationSolids=[...pumpIslands,priceTower,{x:shopFront+2.25,z:0,w:5.2,d:16,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u043E\u043C \u0410\u0417\u0421"}];function stationPose(){const s=winterBlock(distance).station,n=distance-s;return abs(n)>36?null:{x:offset-vergeShift,z:-n,angle:yaw-heading(s)}}const stationBrands=[{network:"lukoil",name:"\u041B\u0423\u041A\u041E\u0419\u041B",grade:100,quality:100,price:1.8,color:"#cb1025",stripe:"#ff2635",ink:"#ff382f",shop:"\u041C\u0418\u041D\u0418\u041C\u0410\u0420\u041A\u0415\u0422"},{network:"bashneft",name:"\u0411\u0410\u0428\u041D\u0415\u0424\u0422\u042C",grade:95,quality:85,price:1.2,color:"#00874b",stripe:"#c50264",ink:"#6dff9d",shop:"\u043C\u0430\u0440\u043A\u0435\u0442"},{network:"gazprom",name:"\u0413\u0410\u0417\u041F\u0420\u041E\u041C\u041D\u0415\u0424\u0422\u042C",grade:98,quality:95,price:1.5,color:"#0054b5",stripe:"#0083e0",ink:"#eafaff",shop:"\u041A\u0410\u0424\u0415"}];function stationAtlas(s){const n=surface(2048,2048),V={},x=stationBrands[s],{color:v,stripe:M,ink:N}=x,u="#f6f7fa",$="#151921";function l(o,a,t,f,i){n.fillStyle=i,n.fillRect(o,a,t,f)}function y(o,...a){n.fillStyle=o,n.beginPath();for(let t=0;t<a.length;t+=2)n.lineTo(a[t],a[t+1]);n.fill()}function d(o,a,t,f,i,p,C="bold Frost"){const F=min(p,f*.73*o.length);gridText(n,o,a-F/2,t-.4*f,F,f*.8,i)}function P(o,a,t,f,i,p){n.save(),n.translate(a,t),n.beginPath(),n.rect(0,0,f,i),n.clip(),p(f,i),n.restore(),V[o]=[(a+1)/2048,1-(t+i-1)/2048,(f-2)/2048,(i-2)/2048]}function Q(o,a,t){n.save(),n.translate(o,a),n.scale(t/100,t/100),s===0?(l(-50,-50,100,100,v),n.lineWidth=10,n.lineCap="round",n.lineJoin="round",n.strokeStyle=u,n.stroke(new Path2D("M-37 -34V24Q-37 37 -24 37H38L18 -2L36 -35 M-17 -34V6C-17 21 5 21 5 6V-35"))):s===1?(disk(n,0,0,49,"#00bf61"),n.beginPath(),n.arc(0,0,49,0,tau),n.clip(),y("#ec0082",-50,-50,50,-50,50,-25,0,9,-50,-25),y("#c0e79d",-50,-28,0,2,0,27,-50,-3),y(u,0,2,50,-29,50,-4,0,27)):(n.fillStyle=v,n.fill(new Path2D("M0 -50Q22 -19 0 7Q10 -15 0 -29Q-10 -15 0 7Q-22 -19 0 -50 M-4 9Q-25 43 7 28L-4 16L8 4H36V42H4Q-38 42 -35 10V-3H-4Z"))),n.restore()}function S(o,a,t,f,i){s===0?(d("\u041B\u0423\u041A",o-t*.25,a,f,i,t*.49,"900 Frost"),d("\u0419\u041B",o+t*.335,a,f,i,t*.32,"900 Frost"),n.save(),n.translate(o+t*.08,a),n.scale(t*.00144,f*.009),n.fillStyle=i,n.fill(new Path2D("M0 -49C-13 -21 -50 -7 -50 12C-50 52 50 52 50 12C50 -7 13 -21 0 -49M-7 30Q-45 18 -15 -10Q-27 12 -7 30Z"),"evenodd"),n.restore()):(Q(o-t*.43,a,f*1.08),d(x.name,o+t*.07,a,f*.84,i,t*.84,"900 Frost"))}function z(o){if(s===0){if(l(0,0,2048,144,o?v:"#d2d6d9"),o)l(72,77,1170,5,u);else for(const t of[-1,1])for(let f=0;f<3;f++){const i=1024+t*(958-f*49);y(v,i,24,i-21*t,24,i-52*t,72,i-21*t,120,i,120,i-30*t,72)}S(o?1640:1040,75,o?535:632,113,o?u:"#eb0c1a")}else if(s===1)l(0,0,2048,144,"#30363a"),y(v,816,0,2048,0,2048,144,743,144),y(M,1520,0,2048,0,2048,144,1447,144),y("#54ffa0",744,140,810,1,1522,1,1514,12,818,12,754,140),l(1520,0,528,9,"#ff62b3"),S(378,75,647,102,u);else{l(0,0,2048,144,v),l(0,0,859,144,u);for(let t=0;t<4;t++)for(let f=0;f<5;f++){const i=780+f*58+t*16,p=t*36;y((f+t)%3?"#0071cd":u,i,p,i+44,p,i+66,p+31,i+22,p+31)}S(392,71,694,105,v)}for(let t=0;t<2048;t+=144)l(t,0,1.8,144,"#10172851");l(0,134,2048,10,"#00000042")}P("front",0,0,2048,144,()=>z(!1)),P("side",0,160,2048,144,()=>z(!0));const b=[String(x.grade),"92","\u0414\u0422","\u0413\u0410\u0417"],g=["$"+x.price.toFixed(2),"$1.10","$1.30","$0.80"];P("totem",0,328,448,1680,()=>{l(0,0,448,1680,s===1?"#242c30":u),s===0&&l(0,0,448,422,v),Q(224,207,s===0?398:298),d(x.name,224,484,76,s===1?u:v,406,"900 Frost"),s===1&&y("#00bf63",0,755,448,553,448,1388,0,1388),l(22,570,404,103,s===1?"#1f252b":"#dce4ec"),d("\u0410\u0418-"+x.grade,222,626,78,s===1?u:"#1284c9",372,"italic Frost"),b.forEach((o,a)=>{const t=712+147*a;n.fillStyle="#0c131b",n.beginPath(),n.roundRect(15,t,418,126,s===0?42:9),n.fill(),d(o,84,t+65,62,"#dbe1ec",110),n.shadowColor=N,n.shadowBlur=9,d(g[a],281,t+66,89,N,271,"bold Frost"),n.shadowBlur=0}),l(0,1340,448,146,s===1?M:v),d("24 \u0447   \u2022   \u041A\u0410\u0424\u0415",224,1415,54,u,401),l(0,1494,448,186,"#32383f"),d("\u2192",224,1570,154,u,304)}),P("pump",464,328,640,768,()=>{l(0,0,640,768,"#c7cace"),l(14,14,612,380,$);for(let o=0;o<3;o++)l(207,45+o*110,358,89,"#a5baa2"),d(["\u0421\u0423\u041C\u041C\u0410","\u041B\u0418\u0422\u0420\u042B","\u0426\u0415\u041D\u0410"][o],106,87+o*110,30,u,152),d(o===2?g[0]:o?"0.00":"$0.00",389,92+o*110,67,$,310,"bold Frost");l(15,419,610,101,v),b.forEach((o,a)=>{const t=48+147*a;l(t,555,105,159,"#353844"),l(t+12,570,81,75,[M,"#269448","#2b75b6","#15171b"][a]),d(o,t+52,608,40,u,75),l(t+27,668,52,19,"#9b9e8e")}),d(x.name,320,473,53,u,567)});for(let o=0;o<4;o++)P("number"+o,464+386*o,1112,370,208,()=>{l(0,0,370,208,v),l(0,159,370,49,"#151921"),d(String(o+1),95,80,144,u,138),d("\u0415\u0412\u0420\u041E 5",251,79,40,u,176),d("\u0410\u0418-"+x.grade+"    92    \u0414\u0422    \u0413\u0410\u0417",185,183,31,u,339)});P("shop",464,1340,1536,185,()=>{l(0,0,1536,185,s===1?M:v),d(x.shop,464,95,120,u,821),d("24   |   \u041A\u0410\u0424\u0415",1214,95,68,u,530)}),P("panel",1120,328,896,768,()=>{if(l(0,0,896,768,"#ccd5de"),s===1)y(v,0,574,896,8,896,768,0,768),y(M,361,768,896,442,896,768);else if(s===2)for(let o=0;o<3;o++)y(v,130+o*196,734,289+o*196,734,450+o*196,573,298+o*196,573);Q(452,361,263)}),P("shelves",464,1544,1568,488,()=>{const o=rng(6432+s);l(0,0,1568,488,gradient(n,0,488,"#f3d9a8","#967a51","#3a2a27"));for(let a=0;a<11;a++){const t=a*144,f=a<3||a===8;if(l(t+12,24,121,7,"#fffada"),a===5||a===6){l(t,107,142,87,"#412c20"),d(a===5?"\u041A\u041E\u0424\u0415":"\u0412\u042B\u041F\u0415\u0427\u041A\u0410",t+71,133,18,"#ffecb3",130);for(let p=0;p<3;p++)l(t+15,153+12*p,55+o()*65,3,"#c09876");l(t,282,144,177,"#643c24"),l(t,276,144,12,"#ba9b79"),l(t+18,238,56,38,"#261e20");continue}const i=f?66:175+Math.floor(o()*42);l(t,i,137,455-i,"#292929"),l(t+5,i+5,126,37,f?"#d8fbff":v);for(let p=438;p>i+80;p-=55){const C=~~(o()*360);l(t+4,p,130,6,"#a69b90");for(let F=0;F<8;F++){const A=21+o()*24,r=t+7+15.7*F;l(r,p-A,13,A,"hsl("+(C+o()*32)+",49%,"+(23+o()*39)+"%)"),l(r,p-A*.78,12,6,"#fff7e29a"),l(r+1,p+1,8,4,"#ffe6ae"),f&&l(r+3,p-A-5,6,6,"#aeb4b6")}}f&&l(t+4,i+46,3,382-i,"#efffff")}});const L=tex(n);return L.anisotropy=8,{map:L,areas:V}}function stationMesh(s,n){const V=[],x=[],v=[],M=[],N=[],u=new T.BoxGeometry,$=new T.PlaneGeometry,l=new T.CylinderGeometry(1,1,1,12),y=new T.Object3D,d=new T.Matrix3,P=new T.Vector3,Q=new T.Color,{color:S,stripe:z}=stationBrands[s],b="#8a9197",g="#e1e4e6",L="#11151c",o="#383e48",a=1,t=2,f=3,i=4,p=5,C=6,F=7;function A(e,c,q,Z,w,O,H,B,K=0,h=null,k=0){const j=V.length/3,_=e.attributes;y.position.set(c,q,Z),y.scale.set(w,O,H),y.rotation.set(0,k,0),y.updateMatrix(),d.getNormalMatrix(y.matrix),Q.set(B).convertLinearToSRGB();const X=h&&n[h];for(let I=0;I<_.position.count;I++)P.fromBufferAttribute(_.position,I).applyMatrix4(y.matrix),V.push(P.x,P.y,P.z),P.fromBufferAttribute(_.normal,I).applyMatrix3(d).normalize(),x.push(P.x,P.y,P.z),v.push(Q.r,Q.g,Q.b,K),X?M.push(X[0]+_.uv.getX(I)*X[2],X[1]+_.uv.getY(I)*X[3]):M.push(0,0);if(e.index)for(const I of e.index.array)N.push(j+I);else for(let I=0;I<_.position.count;I++)N.push(j+I)}const r=(...e)=>A(u,...e),E=(e,c,q,Z,w,O,H=0,B=C)=>A($,e,c,q,Z,w,1,g,B,O,H),ee=-Math.PI/2;function te(e,c,q){const Z=new T.CatmullRomCurve3(e.map(O=>new T.Vector3(...O))),w=new T.TubeGeometry(Z,e.length*2,c,6,!1);A(w,0,0,0,1,1,1,q,a)}const{width:D,length:G}=stationRoofs[s],R=13;r(R,4.87,0,D,.19,G,g,f),r(R,5.04,0,D+.07,.11,G+.07,o,a),r(R,5.55,0,D,.96,G,s===1?o:b,a),r(R,6.06,0,D+.06,.07,G+.06,b,a),r(R,6.14,0,D,.11,G,"#98a8b8",p);for(let e=0;e<17;e++){const c=.14+.095*sin(e*1.35+s)+.044*cos(e*2.7);r(R-D/2+.5*D/17+e*D/17,6.13-c*.26,G/2,.99*D/17,c,.42,"#dfeaff",p)}function oe(e,c,q,Z,w){const O=new T.PlaneGeometry(1,1,1,5),H=O.attributes.position;if(s===2)for(let B=0;B<H.count;B++)H.setZ(B,.19*(1-4*H.getY(B)**2));O.computeVertexNormals(),A(O,e,5.55,c,q,1.01,1,g,C,w,Z)}for(const e of[-1,1])oe(R,e*(G/2+.011),D,e===1?0:Math.PI,"front"),oe(R+e*(D/2+.011),0,G,e*Math.PI/2,"side"),r(R,4.935,e*(G/2+.012),D,.051,.035,z,t),r(R+e*(D/2+.012),4.935,0,.035,.051,G,z,t),r(R+e*3.65,4.69,0,.47,.21,G-.44,b,a),r(R+e*3.65,4.586,0,.34,.037,G-.47,o,a);for(const e of[-7.3,-2.5,2.5,7.3])for(const c of[6.9,13,19.1])r(c,4.77,e,.59,.056,.61,o),r(c,4.731,e,.43,.042,.46,"#effaff",t);const{x:U,z:W}=priceTower;r(U,.26,W,priceTower.w,.6,priceTower.d,b),r(U,.59,W,2.3,.09,1.19,g,p),r(U,4.02,W,1.92,7.06,.53,s===1?o:S,a);for(const e of[-1,1])E(U,4.04,W+e*.27,1.84,6.94,"totem",e===1?0:Math.PI),r(U+e*.954,4.04,W,.026,6.96,.07,s===1?"#48f580":z,t);r(U,7.59,W,1.98,.11,.63,g,p);const Y=new T.Shape;Y.moveTo(-.5,-.4);for(const[e,c]of[[-.31,-.5],[.31,-.5],[.5,-.4],[.5,.4],[.31,.5],[-.31,.5],[-.5,.4]])Y.lineTo(e,c);Y.closePath();const ae=new T.ExtrudeGeometry(Y,{depth:1,bevelEnabled:!1}).rotateX(-Math.PI/2).center();function ne({x:e,z:c,w:q,d:Z,pumpZ:w,number:O}){const H=O-1;A(ae,e,.09,c,q,.24,Z,b,a),A(ae,e,.222,c,1.57,.035,4.91,"#575b60");for(const h of[-1,1]){const k=c+h*2.39;te([[e-.7,.22,k-h*.35],[e-.7,.52,k-h*.35],[e-.55,.56,k],[e+.55,.56,k],[e+.7,.52,k-h*.35],[e+.7,.22,k-h*.35]],.044,s===1?z:S)}const B=c-1.08;r(e,2.48,B,.78,4.7,.78,g,a);for(const h of[-1,1])r(e+h*.38,2.5,B,.058,4.49,.81,S,a);r(e,.5,B,.85,.58,.86,o,a),r(e,4.54,B,1.04,.22,1.12,b,a),r(e,4.43,B,.9,.07,.94,o),s===1&&(r(e,3.55,w-.73,.87,2.43,3.02,g),E(e-.44,3.55,w-.73,3.02,2.43,"panel",ee,F),r(e,1.26,w+.66,.86,2.17,.25,z),E(e,2.5,w+.79,.85,4.48,"panel",0,F));const K=s===1?w+.87:B+.44;r(e,3.28,K,1.12,.65,.13,o),E(e,3.28,K+.07,1.08,.61,"number"+H);for(const h of[-1,1])E(e+h*.456,3.19,B,.97,.55,"number"+H,h*Math.PI/2);r(e,1.11,w,.85,1.78,1.22,g,a),r(e,.41,w,.9,.35,1.29,o,a),r(e,2.16,w,.94,.33,1.58,S,a),r(e,2.34,w,.96,.042,1.61,b,a),E(e,1.2,w+.613,.826,1.39,"panel",0,F);for(const h of[-1,1])E(e+h*.43,1.38,w,1.03,1.15,"pump",h*Math.PI/2,F),r(e+h*.44,1.975,w,.058,.035,1.12,o,a);for(let h=0;h<4;h++){const k=e-.309+h*.203,j=w+.66+h*.027;r(k,1.53,j,.17,.74,.13,L),r(k,1.54,j+.074,.087,.33,.083,[z,"#268759","#2454ab","#262527"][h],a),r(k,1.64,j+.117,.115,.126,.092,o),r(k,1.42,j+.115,.062,.17,.061,b,a),te([[k,2.08,j],[k+.045,1.86,j+.094],[k+.055,.52,j+.25],[k,.335,j+.29],[k-.073,.49,j+.32],[k-.069,1.19,j+.26],[k,1.45,j+.14]],.021,L)}A(l,e-.44,.61,c+1.79,.139,.77,.139,"#b31a10",a),A(l,e-.44,.99,c+1.79,.073,.1,.073,b,a),r(e-.44,1.04,c+1.79,.19,.085,.067,L),r(e-.44,.72,c+1.925,.146,.204,.014,g)}pumpIslands.forEach(ne);const m=shopFront;r(m+2.42,1.93,0,4.7,4.05,15.58,b),r(m+2.31,4.08,0,5.31,.28,16.42,o,a),r(m+2.31,4.28,0,5.35,.17,16.47,g,p),r(m-.18,3.54,0,.47,.86,16.26,s===1?o:S),E(m-.421,3.53,0,7.12,.84,"shop",ee),r(m+2.33,3.54,7.88,4.77,.86,.24,S),E(m+2.33,3.53,8.018,4.48,.67,"shop"),r(m+2.46,4.67,-3,2.38,.67,3.84,o,a),r(m+2.46,5.04,-3,2.43,.107,3.9,g,p);for(let e=0;e<5;e++)r(m+1.24,4.46+e*.113,-3,.084,.05,3.75,b,a);for(const e of[-1,1]){r(m-.11,1.59,e*7.68,.67,3.18,.59,o,a),r(m-.46,1.64,e*7.69,.048,2.67,.119,z,t),r(m+2.33,1.52,e*7.81,4.77,3.13,.052,o,a),r(m+2.33,3.09,e*7.87,4.85,.068,.12,"#ffdea7",t);for(let c=0;c<17;c++)r(m+.19+c*.164,1.71,e*7.9,.074,2.63,.18,s===1?"#af835c":b,a);r(m+3.72,1.28,e*7.85,1.24,2.56,.075,b,a),r(m+3.31,1.24,e*7.92,.21,.057,.091,o,a),r(m-.41,1.47,e*.76,.37,2.94,.17,o,a),r(m-.41,1.25,e*.67,.21,.053,1.29,g),r(m-.42,1.25,e*.67,.21,.032,1.28,S)}r(m-.39,2.92,0,.51,.23,1.71,o,a),r(m-.39,2.79,0,.41,.035,1.4,"#ffe2ac",t),r(m-.37,1.5,0,.16,2.71,.055,o,a),r(m-.27,.155,0,.71,.32,14.95,"#706c68");for(let e=-5;e<=5;e++){const c=e*1.35;r(m-.22,1.7,c,.044,2.65,1.33,"#87a0b0",i),r(m-.26,.38,c,.18,.16,1.34,b,a),(e===-3||e===4)&&E(m-.29,1.49,c,.75,.93,"panel",ee,F),r(m-.26,1.71,c-.66,.11,2.74,.073,o,a),r(m-.26,2.47,c,.11,.053,1.33,o,a),r(m-.32,3.04,c,.2,.04,.84,"#ffe9bd",t)}for(const e of[-.19,.19])r(m-.46,1.46,e,.052,.71,.047,b,a);const J=new T.BufferGeometry;for(const[e,c,q]of[["position",V,3],["normal",x,3],["paint",v,4],["uv",M,2]])J.setAttribute(e,new T.Float32BufferAttribute(c,q));return J.setIndex(N),J.computeBoundingSphere(),J}const serviceArea=(()=>{const s=[],n=new T.Mesh,V=new T.Vector4,x=new T.Vector3,v=new T.Vector2;uniforms.stationOrigin={value:V},uniforms.stationAxes={value:v},uniforms.stationTint={value:x};const M=surface(256,128),N=tex(M),u=new T.Vector2;N.generateMipmaps=!1,N.minFilter=T.LinearFilter;let $,l;function y(S){const z=fuel.meter;if(!z||z.station!==S){u.set(0,0);return}const b=pumpIslands[z.number-1];u.set(b.x+.43*z.side,b.pumpZ);const g=fuel.amount,L=z.litres.toFixed(2);$===g&&l===L||($=g,l=L,M.fillStyle="#a5baa2",M.fillRect(0,0,256,128),M.font="bold 43px Frost",M.textAlign="right",M.textBaseline="middle",M.fillStyle="#151921",pixelLabel(M,"$"+g,240,32),pixelLabel(M,L,240,96),N.needsUpdate=!0)}const d={...beamUniforms,pumpFace:{value:u},pumpLCD:{value:N},atlas:{value:null},grain:{value:noise},stationOrigin:uniforms.stationOrigin,stationTint:uniforms.stationTint},P=new T.ShaderMaterial({...horizonBlend,uniforms:d,vertexShader:`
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
     float frost=smoothstep(.33,.51,abs(fract(local.z/1.35+.5)-.5)+.07*streak);
     vec3 back=store*mix(1.,.64,door)*(.91+.14*streak);
     vec3 ray=reflect(-v,n);
     // Project the reflected ray onto the nearer row of canopy supports
     // and the ceiling. Reflections follow the car as it passes the glass.
     vec2 hit=local.zy+ray.zy*(16.65-local.x)/min(-.08,ray.x);
     float post=1.-smoothstep(.32,.68,abs(abs(hit.x+1.08)-4.7));
     vec2 ceiling=local.xz+ray.xz*(4.71-local.y)/max(.04,ray.y);
     vec2 bulbs=vec2(ceiling.x-13.-6.1*clamp(round((ceiling.x-13.)/6.1),-1.,1.),
      abs(ceiling.y)-(abs(ceiling.y)>4.9?7.3:2.5));
     float shine=exp(-dot(bulbs,bulbs)*5.)*step(.04,ray.y);
     float fresnel=.09+.46*sq(1.-abs(dot(v,n)));
     vec3 reflection=vec3(.09,.13,.19)+.36*stationTint*post*step(.0,hit.y)*step(hit.y,4.79)+vec3(1.35)*shine;
     led=mix(back*.93,reflection,fresnel)+vec3(.047,.06,.073)*frost;
     base=vec3(.045,.067,.085);gloss=.19;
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
    if(local.x>21.6){
     float endWall=smoothstep(7.5,7.92,abs(local.z));
     energy+=vec3(.99,.74,.49)*endWall*exp(-1.51*abs(3.08-local.y));
     energy+=vec3(.38,.31,.25)*exp(-1.73*abs(3.-local.y));
    }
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
    result=mix(vec3(.159,.216,.297),result,fog);
    gl_FragColor=vec4(result,stationOrigin.w);
   }`});n.material=P,n.visible=!1,n.renderOrder=1,scene.add(n);let Q=-1;return{model:n,place(S,z,b){let g=winterBlock(distance);lampVisibility(g.end-distance)>0&&(g=winterBlock(g.end));const L=g.station,o=L-distance,a=lampVisibility(o);if(V.w=a,n.visible=a>0,!a)return 0;y(L);const t=g.chain;if(Q!==t){if(!s[t]){const{map:C,areas:F}=stationAtlas(t);s[t]={map:C,geo:stationMesh(t,F)}}n.geometry=s[t].geo,d.atlas.value=s[t].map,n.name=stationBrands[t].name,x.fromArray([[1,.07,.045],[.07,1,.34],[.035,.39,1]][t]),Q=t}const f=roadPoint(L,vergeShift),i=f.x-S.x,p=f.z-S.z;n.position.set(i*z-p*b,roadHeight(L)-chassisHeave,-p*z-i*b),n.rotation.y=yaw-heading(L),n.updateMatrix(),V.set(n.position.x,n.position.y,n.position.z,a),v.set(cos(n.rotation.y),sin(n.rotation.y));for(let C=0;C<2;C++){const F=lamps[C].set(6.9,4.71,C?7.3:-7.3).applyMatrix4(n.matrix);lampPower[C]=.21*a,aura(a*.15,F.x,F.y,F.z,5,5)}return 2}}})();
