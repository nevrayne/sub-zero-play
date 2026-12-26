function cafeModel(I,e,F,L){const y=rng(seed^Math.imul(Math.round(I),437113)),G=Math.floor(y()*3),g=[2.5,2.1,2.84][G],u=[9986111,5858399,7947829][G],d=4335899,r=2566450,S=12884327,k=15134454,Y=12683858,j=1,Q=3,h=4,x=5,a=6,R=7,A=8,l=15.7,N=-Math.PI/2,P=3.25+g,Z=[];e(l,-.61,0,8.04,1.82,12.76,8681840,A),e(l,.31,0,7.86,.09,12.59,S,a),e(l,3.19,0,7.88,.14,12.6,12750940,a),e(19.51,1.79,0,.24,2.9,12.6,u,h),e(19.35,1.76,0,.11,2.85,12.51,13141844,a),e(l,1.77,-6.18,7.79,2.94,.26,u,h),e(l,1.76,-6,7.49,2.88,.14,15187590,a);for(const t of[-1,1]){const o=-t*Math.atan2(g,4.76),c=l+t*2.38,n=Math.hypot(4.76,g);e(c,3.25+g/2,0,n+.12,.24,14.4,d,0,o),e(c,3.45+g/2,0,n+.17,.21,14.48,k,x,o),e(l+t*4.74,3.19,0,.19,.19,14.48,r);for(const i of[-1,1]){const M=i*6.28;e(c,3.2+g/2,i*7.18,n+.14,.26,.13,u,h,o),e(l+t*3.82,1.79,M,.29,3.05,.29,d),e(l+t*4.01,1.54,i*5.87,.11,3.27,.13,r)}const s=new T.BufferGeometry;s.setAttribute("position",new T.Float32BufferAttribute([-4.76*t,0,0,4.76*t,0,0,0,g,0],3)),s.setIndex([0,1,2]),s.computeVertexNormals(),L(s,l,3.21,t*6.32,1,1,1,u,h),t<0&&e(l,3.21,-6.21,7.84,.19,.24,u,h),e(l+t*2.55,2.84,6.53,.39,.18,.4,r),e(l+t*2.55,2.735,6.53,.29,.07,.29,16763778,j)}function E(t,o,c,n,s=!1){const i=cos(n),M=sin(n),f=(m,C,B,v,D,w,V,H=0)=>e(t+i*m+M*B,C,o-M*m+i*B,v,D,w,V,H,0,n),z=s?.36:.9,p=2.61;s||f(0,.59,-.1,c,.62,.23,u,h),f(0,2.94,-.1,c,.66,.23,u,h);for(const m of[-1,1])f(m*(c/2-.117),1.76,-.07,.234,2.93,.27,u,h);for(const m of[-1,1])f(m*(c/2-.23),1.75,.039,.096,1.86,.095,d),f(0,m<0?z:p,.045,c-.26,.108,.13,d);if(f(0,2.24,.037,c-.41,.051,.094,d),(G!==1||s)&&f(0,(z+p)/2,.049,.063,p-z,.096,d),s){f(0,.63,.025,c-.4,.67,.112,d),f(0,.34,.06,c,.09,.26,r);for(const m of[-1,1])f(m*.14,1.36,.14,.037,.51,.07,Y)}else f(0,.852,.073,c-.19,.11,.41,r),f(0,.925,.158,c-.16,.071,.27,k,x);Z.push([t,o,c-.41,n])}for(let t=-2;t<=2;t++)E(11.77,t*2.48,2.48,N,!t);for(let t=-1;t<=1;t++)E(l+2.55*t,6.31,2.55,0);function J(t,o,c,n,s,i){e(t,o,c,n+.14,s+.12,.17,r,0,0,i),F(t+.089*sin(i),o,c+.089*cos(i),n,s,i,Q),e(t,o+s/2+.088,c,n+.2,.066,.24,k,x,0,i)}J(l,3.96,6.56,4.04,.84,0),J(10.49,3.09,0,3.7,.74,N),e(11.3,2.83,0,1.72,.17,3.79,d,0,.12),e(11.3,2.98,0,1.75,.13,3.83,k,x,.12);for(const t of[-1,1]){e(11.46,1.4,t*1.59,.18,2.77,.18,d),e(11.46,.36,t*1.59,.32,.74,.34,9010289,A),e(11.08,2.44,t*1.59,.14,.94,.13,d,0,.91),e(11.35,2.1,t*1.59,.23,.47,.23,r),e(11.26,2.1,t*1.59,.16,.32,.18,16761456,j);for(const o of[2.48,4.96])e(11.47,2.87,t*o,.43,.15,.46,r),e(11.45,2.78,t*o,.28,.05,.33,16766104,j)}for(let t=0;t<3;t++)e(10.86+t*.31,.06*t,0,.34,.22+t*.11,3.02,10195080,A);function K(t,o,c,n){const s=new T.PlaneGeometry(c,1,16,3),i=s.attributes.position,M=roadHeight(I),f=cos(n),z=sin(n);for(let p=0;p<17;p++){const m=Math.min(1,p*.48,(16-p)*.48),C=(.26+.19*y())*m,B=.38+.66*y();for(let v=0;v<4;v++){const D=p+17*v,w=i.getX(D),V=-.09+B*v/3,H=I-(o-z*w+f*V),W=t+f*w+z*V,_=roadHeight(H)-M+freshSnow(H,W);i.setXYZ(D,w,_+C*(1-v*v/9)-.16*(v===3),V)}}s.computeVertexNormals(),L(s,t,0,o,1,1,1,k,x,0,n)}K(l,6.38,8.52,0);for(const t of[-1,1])K(11.68,t*4.25,4.98,N);const X=l+(y()<.5?-1:1)*1.58;e(X,P,-3,.72,2.4,.74,8866100,A),e(X,P+1.15,-3,.9,.13,.92,r),e(X,P+1.25,-3,.92,.09,.95,k,x);const U=new T.CylinderGeometry(.065,.24,.21,10),O=[7617582,3558216,7682089][G];function q(t,o){e(t,2.69,o,.018,.89,.018,r,a),L(U,t,2.24,o,1,1,1,Y,a),e(t,2.12,o,.31,.05,.31,16766606,j),e(t,2.09,o,.13,.105,.13,16768920,j)}for(const t of[-4.96,-2.48,2.48,4.96]){e(12.88,1.11,t,1.38,.078,.86,15381621,a),e(12.88,.74,t,.12,.76,.19,r,a);for(const c of[-1,1])e(12.88,.6,t+c*.73,1.4,.48,.51,O,a),e(12.88,1,t+c*.96,1.41,.63,.123,O,a);e(12.88,1.24,t,.19,.18,.12,k,a),q(12.88,t)}for(const t of[15.7,18.25])q(t,4.93);e(17.42,.9,-1.3,1,1.12,8.2,7685427,h),e(17.42,1.51,-1.3,1.17,.09,8.33,S,a);for(let t=0;t<3;t++){const o=-3.9+2.62*t;q(17.14,o),e(19.21,2.33,o,.1,1.19,2.38,r,a);for(let c=0;c<6;c++)e(19.15,2.73-c*.15,o,.022,.035,.68+y()*1.28,S,a);e(19.17,1.48,o,.43,.07,2.46,S,a);for(let c=0;c<8;c++)e(19.06,1.68,o-.98+c*.27,.15,.19+y()*.24,.15,y()<.5?4935984:13140284,a)}for(const[t,o,c,n]of Z)F(t,1.75,o,c,1.72,n,R)}const cafeSurfaceGLSL=`
 vec4 cafeSurface(vec3 tint,float kind,vec3 beam,vec3 V,float grainy){
  vec3 warm=vec3(1.,.69,.39);
  float bay=local.z-2.48*clamp(round(local.z/2.48),-2.,2.);
  vec3 delta=vec3(11.45,2.78,local.z-bay)-local;
  float porch=1./(1.+dot(delta,delta)*1.46);
  vec2 end=vec2(local.x-15.7,local.y-3.95);
  float gable=exp(-.31*end.x*end.x-1.6*end.y*end.y)*smoothstep(5.8,6.32,local.z);
  vec3 fixture=vec3(abs(end.x)-2.55,local.y-2.735,local.z-6.53);
  porch+=.85/(1.+dot(fixture,fixture)*1.82);
  float ao=.4+.6*smoothstep(.04,.79,local.y);
  vec3 light=vec3(.092,.123,.17)*(.82+.53*n.y)+beam*(.17+.83*max(0.,dot(n,V)));
  light+=warm*(.93*porch+.39*gable+.15*exp(-abs(local.y-1.75)));
  if(kind==1.)return vec4(tint*1.84,1.);
  if(kind==3.){
   vec3 ink=texture2D(label,tile).rgb;
   return vec4(ink*(.56+1.23*smoothstep(.55,.95,ink.g)),1.);
  }
  if(kind==7.){
   vec2 rim=min(tile,1.-tile)*vec2(2.,1.72);
   float ice=1.-smoothstep(.0,.11,min(rim.x,rim.y)+grainy*.05);
   float grazing=pow(clamp(1.-dot(n,V),0.,1.),4.);
   vec3 sky=mix(vec3(.063,.089,.129),vec3(.32,.43,.54),smoothstep(-.04,.26,reflect(-V,n).y));
   return vec4(sky+beam*.21+warm*porch+.25*ice,.09+.49*grazing+.32*ice);
  }
  if(kind==4.){
   float level=local.y*5.8;
   float plank=fract(level),width=fwidth(level);
   float line=smoothstep(.0,.085+width,min(plank,1.-plank));
   float fibre=texture2D(grain,vec2((local.x+local.z)*.011,level*.078)).r;
   tint*=mix(1.,(.66+.39*line+.13*fibre)*(.9+.15*plank),1.-smoothstep(.15,.83,width));
  }else if(kind==5.){
   ao=mix(.92,ao,smoothstep(.04,.31,local.y));
   light+=vec3(.093,.119,.162)*(.64+.36*n.y);
  }else if(kind==8.){
   vec2 courses=vec2((local.x+local.z)*2.1,local.y*5.1);
   courses.x+=.5*mod(floor(courses.y),2.);
   vec2 seam=abs(fract(courses)-.5);
   tint*=.79+.31*grainy+.29*smoothstep(.425,.49,max(seam.x,seam.y));
  }
  if(kind==6.){
   vec3 d=vec3(min(abs(local.x-12.88),abs(local.x-17.14)),local.y-2.12,bay);
   float pool=1./(1.+dot(d,d)*.83);
   light=warm*(.79+1.61*pool+.24*n.y)+vec3(.07,.08,.105);
  }
  return vec4(tint*light*(.88+.23*grainy)*ao,1.);
 }
`;
