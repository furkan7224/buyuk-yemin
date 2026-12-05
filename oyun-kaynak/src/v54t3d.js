/* =====================================================================
   v54 · Harekâta gidiş: gerçek zamanlı 3D intikal sahnesi
   Deniz: görev grubu dalgalı denizde seyreder. Hava: jet kolu bulutların üstünden uçar.
   Kara / jandarma: zırhlı konvoy tozlu yolda ilerler. Özel kuvvet: gece helikopterlerle sızar.
   Gemilerde ve araçlarda oyuncunun ülkesinin bayrağı dalgalanır. three.min.js yerelden yüklenir.
   ===================================================================== */
function t3dLoad54(){return new Promise((res,rej)=>{if(window.THREE)return res();const s=document.createElement('script');s.src='three.min.js';s.onload=()=>window.THREE?res():rej();s.onerror=rej;document.head.appendChild(s)})}
function t3dOK54(){try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}}
function t3dRun54(kind,host,flagSvg,onCap){
const V=(x,y,z)=>new THREE.Vector3(x,y,z),rnd=(a,b)=>a+Math.random()*(b-a);let seed=7;const srnd=()=>(seed=seed*16807%2147483647)/2147483647;
const W0=host.clientWidth||innerWidth,H0=host.clientHeight||innerHeight;
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setSize(W0,H0);host.appendChild(renderer.domElement);
renderer.outputEncoding=THREE.sRGBEncoding;
const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(W0<H0?62:46,W0/H0,1,30000);
const night=kind==='ozel';
const SUN=new THREE.Vector3();{const el=THREE.MathUtils.degToRad(night?28:9),az=THREE.MathUtils.degToRad(215);SUN.setFromSphericalCoords(1,Math.PI/2-el,az)}
/* gökyüzü kubbesi */
const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{uSun:{value:SUN},uN:{value:night?1:0}},
 vertexShader:`varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 uSun;uniform float uN;varying vec3 vD;void main(){float y=vD.y;float s=max(dot(normalize(vD),uSun),0.);
  vec3 day=mix(vec3(1.25,.72,.42),vec3(.18,.32,.55),smoothstep(-.02,.45,y));day+=vec3(1.6,.9,.45)*pow(s,8.)*.9+vec3(4.,2.6,1.4)*pow(s,900.);
  vec3 nt=mix(vec3(.06,.08,.13),vec3(.01,.02,.05),smoothstep(0.,.6,y))+vec3(.8,.85,.95)*pow(s,2000.)*6.+vec3(.1,.12,.18)*pow(s,20.);
  vec3 c=mix(day,nt,uN);if(y<0.)c=mix(c,c*.35,smoothstep(0.,-.2,y));gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
 #include <encodings_fragment>
 }`});
const sky=new THREE.Mesh(new THREE.SphereGeometry(15000,32,16),skyMat);scene.add(sky);
const cubeRT=new THREE.WebGLCubeRenderTarget(128,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});const cubeCam=new THREE.CubeCamera(1,30000,cubeRT);scene.add(cubeCam);cubeCam.update(renderer,scene);
const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromCubemap(cubeRT.texture).texture;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=night?.55:.34;
scene.fog=new THREE.FogExp2(new THREE.Color(night?'#0b1018':'#8f7a6a'),night?.0006:.00026);
scene.add(new THREE.HemisphereLight(night?'#6c80a8':'#a9bedb',night?'#101014':'#2a2a2e',night?.35:.45));
const sunL=new THREE.DirectionalLight(night?'#9fb4e0':'#ffd6a8',night?1.2:3.2);sunL.position.copy(SUN).multiplyScalar(500);scene.add(sunL);
/* ülke bayrağı dokusu */
const flagCv=document.createElement('canvas');flagCv.width=240;flagCv.height=160;const flagNAT=new THREE.CanvasTexture(flagCv);flagNAT.encoding=THREE.sRGBEncoding;
{const im=new Image();im.onload=()=>{flagCv.getContext('2d').drawImage(im,0,0,240,160);flagNAT.needsUpdate=true};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="240" height="160" preserveAspectRatio="none">${flagSvg||'<rect width="30" height="20" fill="#e30a17"/>'}</svg>`)}

/* ================= DENİZ ================= */
const WV=[[1,.25,1.1,95,.9,0],[.6,-.8,.6,48,1.25,1.3],[-.35,1,.35,26,1.75,2.1],[.95,.45,.18,13,2.6,.7],[.2,-1,.1,7,3.6,1.9]];
WV.forEach(w=>{const l=Math.hypot(w[0],w[1]);w[0]/=l;w[1]/=l;w[6]=2*Math.PI/w[3]});
function waveH(x,z,t){let h=0;for(const w of WV)h+=w[2]*Math.sin(w[6]*(w[0]*x+w[1]*z)-w[4]*t+w[5]);return h}
const glW=WV.map(w=>`f=${w[6].toFixed(5)}*(${w[0].toFixed(4)}*p.x+${w[1].toFixed(4)}*p.z)-${w[4].toFixed(3)}*uT+${w[5].toFixed(3)};a=${w[2].toFixed(3)}*fd;h+=a*sin(f);dx+=a*${(w[6]*w[0]).toFixed(5)}*cos(f);dz+=a*${(w[6]*w[1]).toFixed(5)}*cos(f);`).join('');
function makeNormalTex(N=256){const hgt=new Float32Array(N*N);for(let o=0;o<5;o++){const f=2**(o+1),amp=1/(o+1.3);const ph=[...Array(8)].map(()=>[srnd()*6.28,srnd()*6.28,1+Math.floor(srnd()*3),Math.floor(srnd()*3)-1]);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0;for(const p of ph)v+=Math.sin((x/N*f*p[2]+y/N*f*p[3])*6.2832+p[0])*Math.cos((y/N*f*p[2]-x/N*f*p[3])*6.2832+p[1]);hgt[y*N+x]+=v*amp*.12}}
 const d=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;const dx=hgt[y*N+(x+1)%N]-hgt[y*N+(x+N-1)%N],dy=hgt[((y+1)%N)*N+x]-hgt[((y+N-1)%N)*N+x];const n=V(-dx*5,-dy*5,1).normalize();d[i*4]=(n.x*.5+.5)*255;d[i*4+1]=(n.y*.5+.5)*255;d[i*4+2]=(n.z*.5+.5)*255;d[i*4+3]=255}
 const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
const nTex=makeNormalTex();
function polarGrid(){const A=200,RR=170,pos=[],idx=[];const rad=i=>i===0?0:2*Math.pow(1.052,i)-1.6;for(let r=0;r<=RR;r++)for(let a=0;a<A;a++){const rr=rad(r),th=a/A*Math.PI*2;pos.push(Math.cos(th)*rr,0,Math.sin(th)*rr)}
 for(let r=0;r<RR;r++)for(let a=0;a<A;a++){const i=r*A+a,j=r*A+(a+1)%A,k=(r+1)*A+a,l=(r+1)*A+(a+1)%A;idx.push(i,k,j,j,k,l)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);return g}
const oceanMat=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{uT:{value:0},uSun:{value:SUN},uCam:{value:new THREE.Vector3()},uEnv:{value:cubeRT.texture},uN:{value:nTex},uFog:{value:scene.fog.color}},
 vertexShader:`uniform float uT;uniform vec3 uCam;varying vec3 vP,vN;varying float vH,vD;void main(){vec3 p=(modelMatrix*vec4(position,1.)).xyz;float d=length(p.xz-uCam.xz);float fd=1.-smoothstep(300.,1600.,d);float h=0.,dx=0.,dz=0.,f,a;${glW}p.y+=h;vH=h;vD=d;vP=p;vN=normalize(vec3(-dx,1.,-dz));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform vec3 uSun,uCam,uFog;uniform samplerCube uEnv;uniform sampler2D uN;uniform float uT;varying vec3 vP,vN;varying float vH,vD;
 void main(){vec3 v=normalize(uCam-vP);float fd=1.-smoothstep(60.,1500.,vD);
  vec3 n1=texture2D(uN,vP.xz/34.+vec2(uT*.018,uT*.011)).xyz*2.-1.;vec3 n2=texture2D(uN,vP.xz/11.-vec2(uT*.03,-uT*.021)).xyz*2.-1.;vec3 n3=texture2D(uN,vP.xz/160.+vec2(uT*.006,0.)).xyz*2.-1.;
  vec3 dn=(n1+n2*.6)*fd+n3*(.35+.4*fd);vec3 n=normalize(vN+vec3(dn.x,0.,dn.y)*.5);
  float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.);vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 sky=textureCube(uEnv,r).rgb;
  vec3 deep=vec3(.004,.028,.045),sss=vec3(.03,.2,.19);float crest=clamp(vH*.45+.35,0.,1.);float back=pow(max(dot(-v,uSun),0.),3.)*.6+.3;
  vec3 base=deep+sss*crest*back;vec3 c=mix(base,sky,fr*.9);
  float rs=max(dot(r,uSun),0.);float sp=pow(rs,1200.)*220.+pow(rs,90.)*2.4+pow(rs,12.)*.12;c+=vec3(1.,.8,.55)*sp*mix(.35,1.,fd);
  float foam=smoothstep(1.0,1.55,vH+dn.x*.5);c=mix(c,vec3(.8,.82,.82),foam*.45*fd);
  float fogf=1.-exp(-pow(vD*.00024,2.));c=mix(c,uFog,fogf*.6);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
 #include <encodings_fragment>
 }`});
const ocean=new THREE.Mesh(polarGrid(),oceanMat);ocean.frustumCulled=false;ocean.receiveShadow=false;scene.add(ocean);

/* köpük izi (kurdele) */
const foamTex=(()=>{const N=128,d=new Uint8Array(N*N*4);for(let i=0;i<N*N;i++){const x=i%N,y=(i/N)|0;let v=0;for(let k=0;k<6;k++)v+=Math.sin(x*.0491*(k+1)*2+k*1.7+Math.sin(y*.0491*(k+1)*2))*Math.cos(y*.0491*(k+1)*2-k);v=v*.18+.5;d[i*4]=d[i*4+1]=d[i*4+2]=255;d[i*4+3]=Math.max(0,Math.min(255,(v-.3)*500))}const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.needsUpdate=true;return t})();
const wakeMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uF:{value:foamTex},uT:{value:0}},
 vertexShader:`attribute vec2 aA;varying vec2 vA;varying vec3 vW;void main(){vA=aA;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
 fragmentShader:`uniform sampler2D uF;uniform float uT;varying vec2 vA;varying vec3 vW;void main(){float age=vA.y;float side=abs(vA.x);float f=texture2D(uF,vW.xz/9.+uT*.01).a;float f2=texture2D(uF,vW.xz/3.).a;float core=1.-smoothstep(.15,.8,side);float edge=smoothstep(.6,.9,side)*(1.-smoothstep(.93,1.,side));float a=(core*(1.-age*.6)+edge*.8)*(1.-age)*(.3+.7*f)*(.55+.45*f2);gl_FragColor=vec4(vec3(1.25),a*.75);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
 }`});
class Wake{constructor(v,w0,spread){this.v=v;this.w0=w0;this.sp=spread;this.pts=[];this.N=140;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(this.N*2*3),3));g.setAttribute('aA',new THREE.BufferAttribute(new Float32Array(this.N*2*2),2));const idx=[];for(let i=0;i<this.N-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(idx);this.g=g;this.m=new THREE.Mesh(g,wakeMat);this.m.frustumCulled=false;this.m.renderOrder=2;scene.add(this.m)}
 update(){const v=this.v,life=16;const st=(v.m.userData.stern||V(0,0,10)).clone().multiplyScalar(v.m.scale.x).applyAxisAngle(V(0,1,0),v.yaw).add(v.m.position);const last=this.pts[this.pts.length-1];
  if(v.m.visible&&v.spd>1.5&&(!last||Math.hypot(st.x-last.x,st.z-last.z)>2.4))this.pts.push({x:st.x,z:st.z,t:simT,s:Math.min(1,v.spd/30)});
  while(this.pts.length&&(simT-this.pts[0].t>life||this.pts.length>this.N))this.pts.shift();
  const P=this.g.attributes.position.array,A=this.g.attributes.aA.array;const n=this.pts.length;
  for(let i=0;i<n;i++){const p=this.pts[i],q=this.pts[Math.min(n-1,i+1)],o=this.pts[Math.max(0,i-1)];let dx=q.x-o.x,dz=q.z-o.z;const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;const age=(simT-p.t)/life;const w=(this.w0+Math.sqrt(age)*this.sp)*(.5+p.s*.5);
   const lx=p.x-dz*w,lz=p.z+dx*w,rx=p.x+dz*w,rz=p.z-dx*w;P.set([lx,waveH(lx,lz,simT)+.3,lz,rx,waveH(rx,rz,simT)+.3,rz],i*6);A.set([-1,age,1,age],i*4)}
  this.g.setDrawRange(0,Math.max(0,(n-1)*6));this.g.attributes.position.needsUpdate=true;this.g.attributes.aA.needsUpdate=true}
 dispose(){scene.remove(this.m);this.g.dispose()}}

/* ================= MALZEMELER ================= */
const S=(c,r=.6,m=.25,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:r,metalness:m,envMapIntensity:1},o));
const MAT={hull:S('#737d84',.5,.35),hullD:S('#6c767c',.55,.35),deck:S('#454b4f',.9,.15,{side:THREE.DoubleSide}),dark:S('#1c2024',.45,.45),glass:S('#0a1820',.06,.9),white:S('#d9dde0',.42,.2),rubber:S('#262a28',.9,0),olive:S('#4d5536',.85,.1),concrete:S('#6f6c62',.92,.05),red:S('#a3221c',.6,.1),tankG:S('#5b6141',.8,.2)};
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
const soft=canvasTex(64,64,(g)=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
const smokeT=canvasTex(128,128,(g)=>{for(let i=0;i<40;i++){const x=64+rnd(-28,28),y=64+rnd(-28,28),r=rnd(10,34);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.22)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}});
function flag(tex,h=8,sz=3){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,h,8),MAT.white);p.position.y=h/2;g.add(p);const f=new THREE.Mesh(new THREE.PlaneGeometry(sz,sz*.66,10,4),new THREE.MeshStandardMaterial({map:tex,side:THREE.DoubleSide,roughness:.8}));f.position.set(sz/2+.1,h-sz*.4,0);g.add(f);g.userData.cloth=f;g.userData.sz=sz;return g}
const textPlate=(txt,w,h,col='#eef0f0')=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({transparent:true,roughness:.7,map:canvasTex(256,Math.round(256*h/w),(c,W,H)=>{c.font=`bold ${H*.82}px "Barlow Condensed","Arial Narrow",sans-serif`;c.fillStyle=col;c.textBaseline='middle';c.fillText(txt,4,H/2)})}));

/* ================= GEOMETRİ YARDIMCILARI ================= */
function mesh(geo,mat,x=0,y=0,z=0,p,cast=true){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;if(p)p.add(m);return m}
function stealth(w,h,d,inset=.12){const g=new THREE.CylinderGeometry(Math.SQRT1_2*(1-inset),Math.SQRT1_2,h,4,1);g.rotateY(Math.PI/4);g.scale(w,1,d);return g.toNonIndexed(),g}
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
const cylG=(a,b,h,s=16)=>new THREE.CylinderGeometry(a,b,h,s);
function lathe(prof,seg=20){return new THREE.LatheGeometry(prof.map(p=>new THREE.Vector2(p[0],p[1])),seg)}
function flatG(g){const n=g.toNonIndexed();n.computeVertexNormals();return n}
/* gemi gövdesi: istasyonlar boyunca kesitlerden örülür (pruva -z) */
function hullGeo(L,B,free,draft,o={}){const N=48,pts=[],idx=[],col=[];const sec=[];const flare=o.flare??1.08,sheer=o.sheer??2.2,transom=o.transom??.84;
 for(let i=0;i<=N;i++){const s=i/N;const z=L/2-s*L;
  let hb=s<.55?transom+(1-transom)*Math.min(1,s/.35):Math.sqrt(Math.max(0,1-Math.pow((s-.55)/.45,2.1)));hb=Math.max(hb,.002);
  const bd=B/2*hb,bw=bd/flare;const yd=free+sheer*Math.pow(Math.max(0,s-.45)/.55,1.6);const dk=s>.9?draft*(1-(s-.9)/.1*.7):s<.06?draft*.75:draft;
  const ring=[[bd,yd],[bd*.985,yd-.9],[bw*1.002,.75],[bw,.5],[bw*.86,-dk*.45],[bw*.45,-dk*.9],[0,-dk]];sec.push({z,ring})}
 const R=sec[0].ring.length;for(let i=0;i<=N;i++){const {z,ring}=sec[i];for(const side of [-1,1])for(let k=0;k<R;k++){const [x,y]=ring[k];pts.push(side*x,y,z);col.push(...(y<.6?[.32,.1,.09]:[1,1,1]))}}
 const ci=(i,side,k)=>i*2*R+(side>0?R:0)+k;
 for(let i=0;i<N;i++)for(const side of [-1,1])for(let k=0;k<R-1;k++){const a=ci(i,side,k),b=ci(i+1,side,k),c=ci(i,side,k+1),d=ci(i+1,side,k+1);if(side>0)idx.push(a,b,c,b,d,c);else idx.push(a,c,b,b,c,d)}
 const base=pts.length/3;for(let k=0;k<R;k++){pts.push(sec[0].ring[k][0],sec[0].ring[k][1],L/2,-sec[0].ring[k][0],sec[0].ring[k][1],L/2);const c=sec[0].ring[k][1]<.6?[.32,.1,.09]:[1,1,1];col.push(...c,...c)}
 for(let k=0;k<R-1;k++){const a=base+k*2,b=base+k*2+1,c=base+k*2+2,d=base+k*2+3;idx.push(a,b,c,b,d,c)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 const dp=[],di=[];for(let i=0;i<=N;i++){const [x,y]=sec[i].ring[0];dp.push(-x+.05,y+.02,sec[i].z,x-.05,y+.02,sec[i].z);if(i<N){const a=i*2;di.push(a,a+2,a+1,a+1,a+2,a+3)}}
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.Float32BufferAttribute(dp,3));dg.setIndex(di);dg.computeVertexNormals();
 const at=zz=>sec[Math.max(0,Math.min(N,Math.round((L/2-zz)/L*N)))].ring[0];
 return {hull:g,deck:dg,deckY:zz=>at(zz)[1],halfB:zz=>at(zz)[0]}}
function rail(g,hd,z0,z1,y=1){const pts=[];for(const side of [-1,1]){for(let z=z0;z>z1;z-=2){const x=hd.halfB(z)*side*.97,yy=hd.deckY(z)+y;const x2=hd.halfB(z-2)*side*.97,y2=hd.deckY(z-2)+y;pts.push(x,yy,z,x2,y2,z-2,x,yy,z,x,yy-y,z)}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));g.add(new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:'#9aa3a8',transparent:true,opacity:.6})))}

/* ================= MODELLER ================= */
const hullVC=S('#6f7980',.5,.35,{vertexColors:true,side:THREE.DoubleSide});
function frigate(num='F-517',scale=1){const g=new THREE.Group();const L=64;const hd=hullGeo(L,9.4,3.3,3.4);
 mesh(hd.hull,hullVC,0,0,0,g);mesh(hd.deck,MAT.deck,0,0,0,g,false);
 const tur=new THREE.Group();tur.position.set(0,hd.deckY(-19)+.1,-19);g.add(tur);mesh(flatG(stealth(3.2,1.5,3.6,.3)),MAT.hull,0,.75,0,tur);mesh(cylG(1.9,2,.3,20),MAT.hullD,0,.05,0,tur);const bar=mesh(cylG(.16,.2,4.6,10),MAT.dark,0,1,-3.3,tur);bar.rotation.x=Math.PI/2-.06;g.userData.turret=tur;
 const vls=new THREE.Group();vls.position.set(0,hd.deckY(-12)+.08,-12.5);g.add(vls);mesh(box(3.2,.3,5.8),MAT.hullD,0,0,0,vls);for(let i=0;i<2;i++)for(let j=0;j<4;j++)mesh(box(1.25,.1,1.25),MAT.dark,(i-.5)*1.4,.16,(j-1.5)*1.38,vls,false);
 const sy=hd.deckY(-4);mesh(flatG(stealth(8,3.2,18,.1)),MAT.hull,0,sy+1.6,0,g);
 mesh(flatG(stealth(7,2.6,8,.14)),MAT.hull,0,sy+4.5,-4.5,g);
 const win=mesh(box(5.4,.7,.12),MAT.glass,0,sy+4.85,-8.32,g,false);win.rotation.x=-.24;
 for(const i of [-1,1]){const w=mesh(box(.12,.7,3),MAT.glass,i*3.12,sy+4.85,-6.6,g,false);w.rotation.z=i*.2}
 mesh(flatG(stealth(4.2,9,4.2,.42)),MAT.hull,0,sy+10.3,-2,g);
 for(let a=0;a<4;a++){const ang=a*Math.PI/2;const pn=mesh(new THREE.BoxGeometry(1.9,2.1,.12),MAT.dark,Math.sin(ang)*1.78,sy+10.6,-2+Math.cos(ang)*1.78,g,false);pn.rotation.order='YXZ';pn.rotation.y=ang;pn.rotation.x=.2}
 mesh(cylG(.12,.12,4,6),MAT.white,0,sy+16.5,-2,g);mesh(new THREE.SphereGeometry(.9,16,10),MAT.white,0,sy+15.2,-2,g);
 const rad=new THREE.Group();rad.position.set(0,sy+18.6,-2);g.add(rad);mesh(box(3.6,.55,.35),MAT.dark,0,0,0,rad);g.userData.radar=rad;
 for(const i of [-1,1])mesh(cylG(.05,.05,5,4),MAT.white,i*1.2,sy+17,-1.4,g,false);
 mesh(flatG(stealth(3.4,3,4.6,.2)),MAT.hullD,0,sy+4.4,6,g);mesh(box(2.6,.3,3.4),MAT.dark,0,sy+5.95,6,g,false);
 const ciws=new THREE.Group();ciws.position.set(0,sy+3.6,11.6);g.add(ciws);mesh(cylG(.9,1,1.2,14),MAT.white,0,.6,0,ciws);mesh(new THREE.SphereGeometry(.85,14,10,0,6.3,0,1.6),MAT.white,0,1.2,0,ciws);
 for(const i of [-1,1])for(let k=0;k<2;k++){const c=mesh(box(.7,.7,4.2),MAT.hullD,i*(2.2+k*.85),sy+3.75,2.5,g);c.rotation.x=.32}
 mesh(flatG(stealth(7.6,3.6,9,.06)),MAT.hull,0,hd.deckY(16)+1.8,15.5,g);mesh(box(5,3,.1),MAT.hullD,0,hd.deckY(16)+1.6,20.03,g,false);
 const pad=new THREE.Mesh(new THREE.PlaneGeometry(8,10),new THREE.MeshStandardMaterial({roughness:.9,map:canvasTex(128,160,(c)=>{c.fillStyle='#43494d';c.fillRect(0,0,128,160);c.strokeStyle='#e9e3c9';c.lineWidth=3;c.beginPath();c.arc(64,80,40,0,7);c.stroke();c.strokeStyle='#e0b23a';c.beginPath();c.moveTo(64,10);c.lineTo(64,150);c.stroke();c.font='bold 44px sans-serif';c.fillStyle='#e9e3c9';c.textAlign='center';c.fillText('H',64,96)})}));pad.rotation.x=-Math.PI/2;pad.position.set(0,hd.deckY(26)+.06,26);pad.receiveShadow=true;g.add(pad);
 for(const i of [-1,1]){const b=mesh(lathe([[0,-2.2],[.6,-1.8],[.8,0],[.6,1.8],[0,2.2]],10),S('#d8833a',.6,.1),i*4.3,sy+1.4,8,g);b.rotation.x=Math.PI/2;b.scale.set(1,1,.6)}
 for(const i of [-1,1]){const t=textPlate(num,6.5,2.1);t.position.set(i*(hd.halfB(-22)+.35),2.3,-22);t.rotation.y=i>0?Math.PI/2+.06:-Math.PI/2-.06;g.add(t)}
 const fl=flag(flagNAT,5,2.6);fl.position.set(0,hd.deckY(31),31);fl.rotation.y=Math.PI/2;g.add(fl);
 rail(g,hd,30,-28,1.1);
 g.userData.vls=V(0,hd.deckY(-12)+.4,-12.5);g.userData.stern=V(0,0,L/2+1);g.userData.len=L;g.userData.pad=V(0,hd.deckY(26)+1.5,26);g.scale.setScalar(scale);return g}
function lhd(){const g=new THREE.Group();const L=150;const hd=hullGeo(L,28,8,6,{flare:1.12,sheer:1,transom:.97});mesh(hd.hull,hullVC,0,0,0,g);
 const fd=hd.deckY(0)+.5;mesh(box(27,.8,L*.9),MAT.deck,0,fd,-2,g);
 const ramp=mesh(new THREE.BoxGeometry(13,1,20),MAT.deck,-6,fd+2,-L/2+12,g);ramp.rotation.x=.2;
 const lines=new THREE.Mesh(new THREE.PlaneGeometry(26,L*.88),new THREE.MeshStandardMaterial({transparent:true,map:canvasTex(64,256,(c)=>{c.strokeStyle='rgba(240,236,214,.75)';c.lineWidth=1.5;c.setLineDash([8,6]);c.beginPath();c.moveTo(20,0);c.lineTo(20,256);c.stroke();c.setLineDash([]);for(let i=0;i<6;i++){c.beginPath();c.arc(20,30+i*40,7,0,7);c.stroke()}})}));lines.rotation.x=-Math.PI/2;lines.position.set(0,fd+.42,0);g.add(lines);
 mesh(flatG(stealth(7,12,34,.08)),MAT.hull,10,fd+6.4,10,g);mesh(flatG(stealth(6,6,14,.16)),MAT.hull,10,fd+15,6,g);mesh(box(.12,1,6),MAT.glass,6.8,fd+15.6,6,g,false);
 mesh(flatG(stealth(3.4,10,3.4,.45)),MAT.hull,10,fd+22,4,g);const rad=new THREE.Group();rad.position.set(10,fd+28,4);g.add(rad);mesh(box(5,.8,.4),MAT.dark,0,0,0,rad);g.userData.radar=rad;
 for(let i=0;i<4;i++){const j=jet(false);j.position.set(-6,fd+1.7,-40+i*15);j.rotation.y=-.5;g.add(j)}
 for(let i=0;i<3;i++){const h=heli(true);h.position.set(-5,fd+1.8,24+i*15);h.rotation.y=.4;g.add(h)}
 for(const s of [-1,1]){const t=textPlate('L-400',12,4);t.position.set(s*(hd.halfB(-48)+.1),4.6,-48);t.rotation.y=s>0?Math.PI/2+.04:-Math.PI/2-.04;g.add(t)}
 const fl=flag(flagNAT,7,4);fl.position.set(0,fd,L/2-4);fl.rotation.y=Math.PI/2;g.add(fl);
 g.userData.stern=V(0,0,L/2+1);g.userData.len=L;g.userData.vls=null;return g}
function submarine(){const g=new THREE.Group();const b=mesh(lathe([[0,-30],[1.6,-28.5],[3.1,-24],[3.4,-14],[3.4,14],[2.8,22],[1.2,28],[.2,31],[0,31]],22),MAT.dark,0,0,0,g);b.rotation.x=Math.PI/2;
 mesh(flatG(stealth(2,5.6,9,.12)),MAT.dark,0,4.6,-10,g);mesh(box(7,.25,2),MAT.dark,0,5.4,-10,g);mesh(box(.25,5,3),MAT.dark,0,0,29,g);mesh(box(5,.25,3),MAT.dark,0,0,29,g);
 mesh(cylG(.12,.12,4,6),MAT.dark,0,8.6,-11,g);g.userData.len=60;g.userData.stern=V(0,0,30);return g}
function heli(parked){const g=new THREE.Group();const m=S('#6d777d',.5,.35);const b=mesh(lathe([[0,-3.4],[.9,-3.1],[1.25,-1.8],[1.3,1],[.9,2.6],[.35,4],[.25,7.2],[0,7.4]],14),m,0,0,0,g);b.rotation.x=Math.PI/2;
 mesh(box(1.9,.9,1.6),MAT.glass,0,.35,-2.4,g,false);mesh(box(.12,1.9,1.3),m,0,1.1,7.4,g);mesh(box(2.6,.1,.6),m,0,.3,6.6,g);
 for(const i of [-1,1]){const w=mesh(cylG(.25,.25,.25,10),MAT.dark,i*1.2,-1.25,-1.5,g);w.rotation.z=Math.PI/2}
 const rot=new THREE.Group();rot.position.y=1.65;g.add(rot);mesh(cylG(.25,.3,.5,8),MAT.dark,0,-.2,0,rot);
 if(parked){for(let i=0;i<4;i++){const bl=mesh(box(7,.05,.4),MAT.dark,0,0,0,rot);bl.rotation.y=i*Math.PI/2+.4}}
 else{for(let i=0;i<4;i++){const bl=mesh(box(15,.06,.42),MAT.dark,0,0,0,rot);bl.rotation.y=i*Math.PI/4}const disc=new THREE.Mesh(new THREE.CircleGeometry(7.6,32),new THREE.MeshBasicMaterial({color:'#3a3f44',transparent:true,opacity:.16,depthWrite:false}));disc.rotation.x=-Math.PI/2;rot.add(disc)}
 g.userData.rot=rot;const cone=new THREE.Mesh(new THREE.ConeGeometry(9,46,24,1,true),new THREE.MeshBasicMaterial({color:'#ffeccc',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));cone.position.set(0,-23,-2);g.add(cone);g.userData.cone=cone;return g}
function jet(fly=true){const g=new THREE.Group();const m=S('#6a747c',.42,.5);const f=mesh(lathe([[0,-8],[.55,-6.5],[.95,-3],[1.05,3],[.9,6],[.7,6.6],[0,6.7]],14),m,0,0,0,g);f.rotation.x=Math.PI/2;
 const sh=new THREE.Shape();sh.moveTo(0,-1.5);sh.lineTo(5.2,2.2);sh.lineTo(5.2,3.2);sh.lineTo(0,3.6);sh.lineTo(-5.2,3.2);sh.lineTo(-5.2,2.2);sh.closePath();const w=mesh(new THREE.ExtrudeGeometry(sh,{depth:.18,bevelEnabled:false}),m,0,-.1,0,g);w.rotation.x=Math.PI/2;
 for(const i of [-1,1]){const t=mesh(box(.14,2.2,2.2),m,i*.9,1.3,5.2,g);t.rotation.z=i*.35}mesh(box(.9,.5,2.2),MAT.glass,0,.85,-3.4,g,false);
 if(fly){const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:soft,color:new THREE.Color(4,2,.8),blending:THREE.AdditiveBlending,depthWrite:false}));fl.position.z=7.4;fl.scale.setScalar(2.4);g.add(fl)}return g}
function craft(withTank){const g=new THREE.Group();const c=S('#5a6468',.7,.25);mesh(box(7,2.2,16),c,0,.7,0,g);mesh(box(6,.3,13),MAT.deck,0,1.9,.3,g);mesh(box(7,2.8,.4),c,0,2.3,-7.8,g);mesh(box(2,2,2.4),c,2.2,3.3,6.6,g);
 if(withTank){const t=tank();t.position.set(0,2,0);t.scale.setScalar(.8);g.add(t);g.userData.tank=t}else for(let i=0;i<12;i++){const s=soldierMesh();s.position.set((i%3-1)*1.4,2,-4+(i/3|0)*2);g.add(s)}g.userData.stern=V(0,0,8.5);g.userData.len=16;return g}
function tank(){const g=new THREE.Group();mesh(box(3.6,1.1,7),MAT.tankG,0,.9,0,g);mesh(flatG(stealth(3.4,.7,6.4,.15)),MAT.tankG,0,1.8,0,g);for(const i of [-1,1])mesh(box(.9,1.1,7.2),MAT.rubber,i*2,.55,0,g);
 const tu=new THREE.Group();tu.position.set(0,2.5,.3);g.add(tu);mesh(flatG(stealth(2.6,.9,3.2,.2)),MAT.tankG,0,0,0,tu);const b=mesh(cylG(.13,.15,5,8),MAT.dark,0,.1,-3.6,tu);b.rotation.x=Math.PI/2;return g}
function rhib(){const g=new THREE.Group();const hd=hullGeo(10,3.4,.8,.6,{flare:1,sheer:.4,transom:.9});mesh(hd.hull,S('#3c4246',.6,.3,{side:THREE.DoubleSide}),0,0,0,g);for(const i of [-1,1]){const tb=mesh(cylG(.42,.42,9,10),MAT.rubber,i*1.55,.75,0,g);tb.rotation.x=Math.PI/2}
 mesh(box(1.2,.9,1),MAT.dark,0,1.2,.6,g);for(let i=0;i<6;i++){const s=soldierMesh();s.scale.setScalar(.8);s.position.set(i%2?.7:-.7,.9,-2.5+i*.9);g.add(s)}g.userData.stern=V(0,0,5.2);g.userData.len=10;return g}
function soldierMesh(){const g=new THREE.Group();mesh(cylG(.28,.34,1.15,7),MAT.olive,0,.6,0,g);mesh(new THREE.SphereGeometry(.26,8,6),S('#38402a',.8,.1),0,1.38,0,g);return g}

/* ================= ARAÇ YÖNETİMİ ================= */
const vessels=[],wakes=[];
function addV(m,x,z,o={}){m.position.set(x,0,z);scene.add(m);m.rotation.order='YXZ';m.traverse(c=>{if(c.isMesh){c.castShadow=true;c.receiveShadow=true}});const v=Object.assign({m,spd:0,yaw:0,bob:true,depth:0},o);m.userData.v=v;vessels.push(v);const L=(m.userData.len||20)*m.scale.x;if(o.wake!==false)wakes.push(new Wake(v,o.w0||L*.07,o.spread||L*.2));return v}
const tasks=[];let simT=0,speedMul=1;
const task=fn=>new Promise(res=>tasks.push({fn,res}));
const wait=s=>{const e=simT+s;return task(()=>simT>=e)};
const later=(s,fn)=>{const e=simT+s;tasks.push({fn:()=>{if(simT>=e){fn();return true}},res:()=>{}})};
const ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,smooth=k=>k*k*(3-2*k);
function sail(v,tx,tz,dur,e=ease){const sx=v.m.position.x,sz=v.m.position.z;let t=0;return task(dt=>{t+=dt;const k=Math.min(1,t/dur),q=e(k);const nx=sx+(tx-sx)*q,nz=sz+(tz-sz)*q;const dx=nx-v.m.position.x,dz=nz-v.m.position.z,d=Math.hypot(dx,dz);v.spd=d/Math.max(dt,1e-4);if(d>1e-3){const y=Math.atan2(-dx,-dz);v.yaw+=(((y-v.yaw+Math.PI*3)%(Math.PI*2))-Math.PI)*Math.min(1,dt*2.5)}v.m.position.x=nx;v.m.position.z=nz;if(k>=1)v.spd=0;return k>=1})}
function fly(o,path,dur,bank=true){let t=0;const c=new THREE.CatmullRomCurve3(path);let prevY=null;return task(dt=>{t+=dt;const k=Math.min(1,t/dur),q=ease(k);const p=c.getPoint(q),a=c.getPoint(Math.min(1,q+.004));o.position.copy(p);if(a.distanceTo(p)>.01){o.lookAt(a);o.rotateY(Math.PI);if(bank){const y=o.rotation.y;if(prevY!=null)o.rotateZ(THREE.MathUtils.clamp((((y-prevY+9.42)%6.283)-3.1416)*-30,-.7,.7));prevY=y}}return k>=1})}
function stepV(dt){for(const v of vessels){const p=v.m.position;const Lr=(v.m.userData.len||20)*v.m.scale.x;if(v.bob){const L=Lr*.38,W=Lr*.08;const s=Math.sin(v.yaw),c=Math.cos(v.yaw);const hb=waveH(p.x-s*L,p.z-c*L,simT),hs=waveH(p.x+s*L,p.z+c*L,simT),hp=waveH(p.x-c*W,p.z+s*W,simT),hr=waveH(p.x+c*W,p.z-s*W,simT);const damp=Math.min(1,14/Lr);p.y=(hb+hs+hp+hr)/4*.85-v.depth;v.m.rotation.x=Math.atan2(hb-hs,2*L)*.9;v.m.rotation.z=Math.atan2(hr-hp,2*W)*.35*damp+Math.sin(simT*.7+p.x)*.01}v.m.rotation.y=v.yaw;
  if(v.spd>10&&v.m.visible&&v.depth<1&&Math.random()<dt*Math.min(20,Lr*.3)){const bow=V(0,0,-Lr*.46).applyAxisAngle(V(0,1,0),v.yaw).add(p);const sgn=Math.random()<.5?1:-1;const side=V(Math.cos(v.yaw),0,-Math.sin(v.yaw)).multiplyScalar(sgn);spawn({pos:bow.clone().add(side.clone().multiplyScalar(Lr*.04)).add(V(0,1,0)),vel:side.multiplyScalar(rnd(4,9)).add(V(0,rnd(3,7),0)),life:1.4,s0:Lr*.04,s1:Lr*.11,col:'#e8f0f2',o0:.5,o1:0,g:9})}}
 for(const w of wakes)w.update()}


/* ================= PARÇACIK ================= */
function pool(n,add,tex){const a=[];for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.visible=false;scene.add(s);a.push({s})}return a}
const PN=pool(700,false,smokeT),PA=pool(320,true,soft);let pi=0,pa=0;
function spawn(o){const A=o.add?PA:PN;const p=A[o.add?(pa=(pa+1)%A.length):(pi=(pi+1)%A.length)];p.s.visible=true;p.s.position.copy(o.pos);p.v=(o.vel||V(0,0,0)).clone();p.a=0;p.l=o.life||1;p.s0=o.s0||1;p.s1=o.s1??p.s0;p.o0=o.o0??1;p.o1=o.o1??0;p.g=o.g||0;p.dr=o.drag||0;p.s.material.color.copy(o.col instanceof THREE.Color?o.col:new THREE.Color(o.col||'#fff'));p.s.material.rotation=rnd(0,6);p.fl=o.floor;return p}
function stepP(dt){for(const A of [PN,PA])for(const p of A){if(!p.s.visible)continue;p.a+=dt;const k=p.a/p.l;if(k>=1){p.s.visible=false;continue}p.v.y-=p.g*dt;p.v.multiplyScalar(1-p.dr*dt);p.s.position.addScaledVector(p.v,dt);if(p.fl!=null&&p.s.position.y<p.fl)p.s.position.y=p.fl;const s=p.s0+(p.s1-p.s0)*Math.sqrt(k);p.s.scale.set(s,s,1);p.s.material.opacity=p.o0+(p.o1-p.o0)*k}}
const FIRE=new THREE.Color(5,2.2,.6),FIRE2=new THREE.Color(7,4.5,1.6);
const lights=[0,1,2].map(()=>{const l=new THREE.PointLight('#ffb35a',0,420,2);scene.add(l);return l});let li=0;
function flash(pos,i=40){const l=lights[li=(li+1)%3];l.position.copy(pos);l.intensity=i}
let shake=0;
function explode(pos,sc=1){flash(pos.clone().add(V(0,6,0)),60*sc);shake=Math.max(shake,1.1*sc);
 for(let i=0;i<18*sc;i++)spawn({add:true,pos:pos.clone().add(V(rnd(-3,3),rnd(0,4),rnd(-3,3))),vel:V(rnd(-12,12),rnd(5,20),rnd(-12,12)).multiplyScalar(sc),life:rnd(.4,.9),s0:7*sc,s1:20*sc,col:i%3?FIRE:FIRE2,o0:1,o1:0,drag:2.4});
 for(let i=0;i<26*sc;i++)spawn({pos:pos.clone().add(V(rnd(-4,4),rnd(1,6),rnd(-4,4))),vel:V(rnd(-5,5),rnd(6,15),rnd(-5,5)),life:rnd(3,6),s0:8*sc,s1:34*sc,col:i%2?'#26211e':'#4a4440',o0:.9,o1:0,drag:.7});
 for(let i=0;i<14*sc;i++)spawn({add:true,pos:pos.clone().add(V(0,2,0)),vel:V(rnd(-20,20),rnd(14,30),rnd(-20,20)),life:1.6,s0:1,s1:.4,col:FIRE2,o0:1,o1:.2,g:26,floor:pos.y})}
const smokeCols=[];



/* ================= ARAZİ (kara sahneleri) ================= */
function hsh(x,z){const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)}
function vn(x,z){const xi=Math.floor(x),zi=Math.floor(z),xf=x-xi,zf=z-zi,u=xf*xf*(3-2*xf),v=zf*zf*(3-2*zf);return (hsh(xi,zi)*(1-u)+hsh(xi+1,zi)*u)*(1-v)+(hsh(xi,zi+1)*(1-u)+hsh(xi+1,zi+1)*u)*v}
function fbm(x,z){let s=0,a=.5,f=1;for(let i=0;i<5;i++){s+=a*vn(x*f,z*f);a*=.5;f*=2.03}return s}
const roadX=z=>Math.sin(z*.004)*40;
function landH(x,z){const d=Math.abs(x-roadX(z));const hill=Math.pow(fbm(x*.004,z*.004),1.4)*(night?260:180)+fbm(x*.03,z*.03)*8;return hill*THREE.MathUtils.smoothstep(d,14,120)}
function terrain(){const g=new THREE.PlaneGeometry(1600,3400,160,340).rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i)-1300;p.setZ(i,z);const h=landH(x,z);p.setY(i,h);const n=fbm(x*.05,z*.05);const d=Math.abs(x-roadX(z));
  if(d<7)c.setRGB(.32,.29,.25);else if(d<16)c.setRGB(.55,.47,.34);else if(h<40)c.setRGB(.42,.37,.24).lerp(new THREE.Color(.25,.3,.15),n);else if(h<120)c.setRGB(.24,.27,.16).lerp(new THREE.Color(.4,.36,.26),n*.7);else c.setRGB(.5,.47,.43).multiplyScalar(.85+n*.3);
  if(night)c.multiplyScalar(.55);col.push(c.r,c.g,c.b)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0,envMapIntensity:.35}));scene.add(m);
 const tg=new THREE.ConeGeometry(2.2,7,6);tg.translate(0,3.5,0);const N=2400;const im=new THREE.InstancedMesh(tg,new THREE.MeshStandardMaterial({color:'#1d2a16',roughness:.95}),N);const dm=new THREE.Object3D();let k=0;
 for(let t=0;t<20000&&k<N;t++){const x=rnd(-700,700),z=rnd(-2900,350);if(Math.abs(x-roadX(z))<22)continue;const h=landH(x,z);if(h>150||fbm(x*.02,z*.02)<.47)continue;dm.position.set(x,h-.4,z);const s=rnd(.8,1.8);dm.scale.set(s,s*rnd(.9,1.4),s);dm.updateMatrix();im.setMatrixAt(k++,dm.matrix)}im.count=k;scene.add(im);return m}
function apc(){const g=new THREE.Group();const c=S('#55603f',.75,.25);mesh(box(3.4,1.8,7.4),c,0,1.5,0,g);mesh(flatG(stealth(3.2,1,6.6,.25)),c,0,2.9,-.2,g);for(let i=0;i<4;i++)for(const sd of [-1,1]){const w=mesh(cylG(.6,.6,.5,12),MAT.rubber,sd*1.75,.6,-2.6+i*1.75,g);w.rotation.z=Math.PI/2}
 const t=new THREE.Group();t.position.set(0,3.5,-.6);g.add(t);mesh(box(1.4,.6,1.6),c,0,0,0,t);const b=mesh(cylG(.07,.08,2.6,6),MAT.dark,0,.1,-1.8,t);b.rotation.x=Math.PI/2;return g}
function antennaFlag(g,y,z,s=1.2){const f=flag(flagNAT,2.4*s,1.4*s);f.position.set(-1.1,y,z);f.rotation.y=Math.PI/2;g.add(f);g.userData.flags=(g.userData.flags||[]).concat(f);return f}

/* ================= SAHNE KURULUMU ================= */
const flags=[];let camFn=null,dur=10,caps=[];
if(kind==='deniz'){
 const L=lhd();addV(L,-60,40);const fl=[[frigate('F-517'),30,-40],[frigate('F-512'),110,60],[frigate('F-514'),-150,-30],[frigate('F-515'),160,160],[frigate('F-521',.78),-110,170],[frigate('F-522',.78),40,200]];
 fl.forEach(([m,x,z])=>addV(m,x,z));const sub=submarine();addV(sub,80,-110,{depth:3.6,wake:false});
 scene.traverse(o=>{if(o.userData&&o.userData.cloth)flags.push(o)});
 const lead=vessels[1];const spd=24;vessels.forEach(v=>{v.spd=spd});
 tasks.push({fn:dt=>{vessels.forEach(v=>{v.m.position.z-=spd*dt;v.spd=spd});return false},res:()=>{}});
 caps=[[0,'Görev grubu limandan çıktı'],[3.4,'Harekât bölgesine seyir'],[6.8,'Hedef kıyı ufukta']];
 camFn=t=>{const c=lead.m.position;if(t<3.4){const k=t/3.4;return [V(c.x+38-k*10,7+k*3,c.z-40+k*10),V(c.x,6,c.z+10)]}
  if(t<6.8){const k=(t-3.4)/3.4;return [V(c.x-170+k*90,95-k*30,c.z+180-k*90),V(c.x-30,0,c.z-80)]}
  const k=(t-6.8)/3.2;return [V(c.x+50-k*20,28-k*8,c.z+110-k*30),V(c.x-20,4,c.z-260)]};
}else if(kind==='hava'){
 scene.remove(ocean);terrain();const js=[];for(let i=0;i<4;i++){const j=jet();j.scale.setScalar(1.2);const fp=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.85),new THREE.MeshStandardMaterial({map:flagNAT,side:THREE.DoubleSide,roughness:.7}));fp.position.set(.9,1.5,5.4);fp.rotation.y=Math.PI/2;j.add(fp);const fp2=fp.clone();fp2.position.x=-.97;j.add(fp2);scene.add(j);js.push(j)}
 const OFF=[[0,0,0],[-16,-1,14],[16,-1,14],[-32,-2,28]];const base=V(0,240,300);let tt=0;
 tasks.push({fn:dt=>{tt+=dt;const z=base.z-tt*95;js.forEach((j,i)=>{const o=OFF[i];j.position.set(roadX(z)*.5+o[0]+Math.sin(tt*.8+i)*1.2,base.y+o[1]+Math.sin(tt*1.1+i)*1.5,z+o[2]);j.rotation.set(0,0,Math.sin(tt*.6)*.12)});
  if(Math.random()<dt*20)js.forEach(j=>spawn({pos:j.position.clone().add(V(0,0,9)),life:1.2,s0:1.5,s1:5,col:'#e2e5e8',o0:.3,o1:0}));return false},res:()=>{}});
 const clouds=[];for(let i=0;i<70;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeT,color:'#f4e3d0',transparent:true,opacity:.55,depthWrite:false}));s.position.set(rnd(-500,500),rnd(150,215),rnd(-2600,300));s.scale.setScalar(rnd(80,200));scene.add(s);clouds.push(s)}
 caps=[[0,'Filo kalkış yaptı'],[3.4,'Harekât bölgesine uçuş'],[6.8,'Hedef bölgesine giriliyor']];
 camFn=t=>{const c=js[0].position;if(t<3.4){const k=t/3.4;return [V(c.x+14-k*6,c.y+4,c.z+34-k*8),V(c.x,c.y,c.z-20)]}
  if(t<6.8){const k=(t-3.4)/3.4;return [V(c.x-60+k*20,c.y+20,c.z-20+k*40),V(c.x,c.y,c.z+10)]}
  const k=(t-6.8)/3.2;return [V(c.x+30,c.y-6,c.z-120+k*40),V(c.x,c.y,c.z)]};
}else{
 scene.remove(ocean);terrain();const conv=[];const isOz=kind==='ozel',isJan=kind==='jan';
 if(!isOz){for(let i=0;i<9;i++){const m=(i%3===1&&!isJan)?tank():apc();m.scale.setScalar(1.3);antennaFlag(m,3.5,2.6);scene.add(m);conv.push({m,off:i*26})}}
 scene.traverse(o=>{if(o.userData&&o.userData.cloth)flags.push(o)});
 const hs=[];for(let i=0;i<(isOz?3:2);i++){const h=heli(false);h.scale.setScalar(1.2);const fp=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),new THREE.MeshStandardMaterial({map:flagNAT,side:THREE.DoubleSide}));fp.position.set(1.32,.4,1);fp.rotation.y=Math.PI/2;h.add(fp);scene.add(h);hs.push(h)}
 let tt=0;const spd=isOz?0:16;
 tasks.push({fn:dt=>{tt+=dt;conv.forEach(c=>{const z=40-tt*spd-c.off,x=roadX(z),x2=roadX(z-2);c.m.position.set(x,landH(x,z)+.2,z);c.m.rotation.y=Math.atan2(-(x2-x),2);if(Math.random()<dt*6)spawn({pos:c.m.position.clone().add(V(rnd(-2,2),1,5)),vel:V(rnd(-1,1),rnd(1,3),rnd(1,3)),life:2.5,s0:3,s1:12,col:night?'#3a3a3a':'#a59478',o0:.45,o1:0})});
  hs.forEach((h,i)=>{const z=(isOz?60:20)-tt*(isOz?42:18)-i*40,x=roadX(z)+(i-1)*28;h.position.set(x,landH(x,z)+(isOz?35:55)+Math.sin(tt+i)*2,z);h.rotation.set(-.12,0,Math.sin(tt*.7+i)*.06);h.userData.rot.rotation.y+=dt*26});return false},res:()=>{}});
 caps=isOz?[[0,'Tim helikopterlere bindi'],[3.4,'Gece alçak uçuş · dağların arasından'],[6.8,'İniş noktasına yaklaşılıyor']]:isJan?[[0,'Zırhlı araçlar yola çıktı'],[3.4,'Dağ yolunda intikal'],[6.8,'Harekât bölgesine yaklaşılıyor']]:[[0,'Zırhlı birlik yola çıktı'],[3.4,'Harekât bölgesine intikal'],[6.8,'Hedef bölgesi ufukta']];
 camFn=t=>{const c=(conv[2]||{m:hs[0]}).m.position;const cy=c.y;if(t<3.4){const k=t/3.4;return [V(c.x+16,cy+5,c.z-26+k*6),V(c.x,cy+2,c.z+12)]}
  if(t<6.8){const k=(t-3.4)/3.4;return [V(c.x-90+k*30,cy+70,c.z+120-k*30),V(c.x,cy,c.z-40)]}
  const k=(t-6.8)/3.2;return [V(c.x+10,cy+(isOz?8:3),c.z-60+k*12),V(c.x,cy+4,c.z+40)]};
}
/* ================= DÖNGÜ ================= */
let last=performance.now(),alive=true,ci=-1;const cpos=new THREE.Vector3(),cat=new THREE.Vector3();let first=true;
function frame(now){if(!alive)return;const dt=Math.min((now-last)/1000,.05);last=now;simT+=dt;
 for(let i=tasks.length-1;i>=0;i--){const t=tasks[i];if(t.fn(dt)){tasks.splice(i,1);t.res()}}
 if(kind==='deniz'){oceanMat.uniforms.uT.value=simT;wakeMat.uniforms.uT.value=simT;oceanMat.uniforms.uCam.value.copy(camera.position);ocean.position.set(camera.position.x,0,camera.position.z);stepV(dt);for(const v of vessels)if(v.m.userData.radar)v.m.userData.radar.rotation.y+=dt*2.2}
 stepP(dt);
 for(const f of flags){const c=f.userData.cloth;if(!c)continue;const p=c.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)+(f.userData.sz||2)/2;p.setZ(i,Math.sin(x*2.2-simT*7)*.12*x)}p.needsUpdate=true}
 const [wp,wa]=camFn(simT);if(first){cpos.copy(wp);cat.copy(wa);first=false}else{const k=1-Math.pow(.02,dt);cpos.lerp(wp,k);cat.lerp(wa,k)}
 if(kind==='deniz'){const wy=waveH(cpos.x,cpos.z,simT)+3;if(cpos.y<wy)cpos.y=wy}else{const gy=landH(cpos.x,cpos.z)+3;if(cpos.y<gy)cpos.y=gy}
 camera.position.copy(cpos);camera.lookAt(cat);sky.position.copy(camera.position);
 const nc=caps.reduce((a,c,i)=>simT>=c[0]?i:a,0);if(nc!==ci){ci=nc;onCap&&onCap(caps[nc][1],nc,caps.length)}
 renderer.render(scene,camera);if(simT<dur)requestAnimationFrame(frame);else{alive=false;host.dispatchEvent(new Event('t3done'))}}
requestAnimationFrame(frame);
const onRs=()=>{const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.fov=w<h?62:46;camera.updateProjectionMatrix()};addEventListener('resize',onRs);
return {stop(){alive=false;removeEventListener('resize',onRs);try{renderer.dispose();renderer.forceContextLoss()}catch(e){}},dur}}

/* ---------- oyun bağlantısı: intikal 3D, değilse görsel geçiş ---------- */
async function transit54(){const o=S.op;if(!o)return;const key=S.day+'|'+o.id;if(o._tr53===key)return;
 const def=OPS.find(x=>x.id===o.id);let g=o.g;if(!g){try{g=grp51(def)}catch(e){g='kara'}}
 let k=brK53();if(g==='deniz')k='deniz';else if(g==='hava')k='hava';
 if(g==='masa'||!t3dOK54())return transit53();
 o._tr53=key;try{save()}catch(e){}
 const el=document.createElement('div');el.className='tr53 t3d54';el.innerHTML=`<div class="t3host"></div>${flag53()}<div class="tr53c"><small>Harekât ${esc(o.code||'')} · ${esc((o.city&&o.city[0])||'')}</small><b id="tr53b">${esc((CAP53[k]||CAP53.kara).int)}</b><div class="tr53p"><i></i><i></i><i></i></div><em>Geçmek için dokun</em></div><div class="t3load">…</div>`;
 document.body.appendChild(el);let run=null,gone=false;
 const end=()=>{if(gone)return;gone=true;el.classList.add('out');setTimeout(()=>{try{run&&run.stop()}catch(e){}el.remove()},500)};
 el.addEventListener('click',end);
 try{await t3dLoad54();if(gone)return;const host=el.querySelector('.t3host');
  run=t3dRun54(k,host,typeof flagInner==='function'?flagInner(S.nation):'',(txt,i,n)=>{const b=el.querySelector('#tr53b');if(b)b.textContent=txt;el.querySelectorAll('.tr53p i').forEach((d,j)=>d.classList.toggle('on',j<=i))});
  const ld=el.querySelector('.t3load');if(ld)ld.remove();host.addEventListener('t3done',end)}
 catch(e){el.remove();o._tr53=null;transit53()}}
(function(){const st=document.createElement('style');st.textContent=`.t3d54{background:#000}.t3d54 .t3host{position:absolute;inset:0}.t3d54 .t3host canvas{display:block;width:100%;height:100%}.t3d54::after{z-index:0}.t3d54 .tr53c,.t3d54 .flag53{z-index:2}.t3load{position:absolute;inset:0;display:grid;place-items:center;color:var(--acc);font:700 22px var(--font-c);letter-spacing:.3em}`;document.head.appendChild(st)})();
i18Add(`
Görev grubu limandan çıktı|The task group has left port|任務部隊が出港|El grupo de combate zarpó|Le groupe naval a quitté le port|Der Kampfverband hat den Hafen verlassen
Harekât bölgesine seyir|Sailing to the operation area|作戦海域へ航行|Rumbo a la zona de operaciones|Cap sur la zone d'opération|Kurs auf das Einsatzgebiet
Hedef kıyı ufukta|The target coast is on the horizon|目標の海岸が水平線に|La costa objetivo en el horizonte|La côte cible à l'horizon|Die Zielküste am Horizont
Filo kalkış yaptı|The squadron has taken off|飛行隊が離陸|El escuadrón despegó|L'escadron a décollé|Die Staffel ist gestartet
Harekât bölgesine uçuş|Flying to the operation area|作戦空域へ飛行|Vuelo a la zona de operaciones|Vol vers la zone d'opération|Flug ins Einsatzgebiet
Hedef bölgesine giriliyor|Entering the target area|目標空域へ進入|Entrando en la zona objetivo|Entrée dans la zone cible|Einflug ins Zielgebiet
Tim helikopterlere bindi|The team has boarded the helicopters|チームがヘリに搭乗|El equipo subió a los helicópteros|L'équipe a embarqué dans les hélicoptères|Das Team ist in die Hubschrauber gestiegen
Gece alçak uçuş · dağların arasından|Low night flight · through the mountains|夜間低空飛行 · 山間を抜けて|Vuelo nocturno bajo · entre montañas|Vol de nuit à basse altitude · entre les montagnes|Nächtlicher Tiefflug · durch die Berge
İniş noktasına yaklaşılıyor|Approaching the landing zone|降下地点に接近中|Cerca de la zona de aterrizaje|Approche de la zone d'atterrissage|Annäherung an die Landezone
Zırhlı araçlar yola çıktı|The armored vehicles have set off|装甲車が出発|Los blindados se pusieron en marcha|Les blindés sont partis|Die Panzerfahrzeuge sind aufgebrochen
Dağ yolunda intikal|Moving along the mountain road|山道を移動中|Avance por la carretera de montaña|Progression sur la route de montagne|Verlegung auf der Bergstraße
Harekât bölgesine yaklaşılıyor|Approaching the operation area|作戦地域に接近中|Cerca de la zona de operaciones|Approche de la zone d'opération|Annäherung an das Einsatzgebiet
Zırhlı birlik yola çıktı|The armored unit has set off|機甲部隊が出発|La unidad blindada se puso en marcha|L'unité blindée est partie|Die Panzereinheit ist aufgebrochen
Harekât bölgesine intikal|Moving to the operation area|作戦地域へ移動|Despliegue a la zona de operaciones|Mouvement vers la zone d'opération|Verlegung ins Einsatzgebiet
Hedef bölgesi ufukta|The target area is on the horizon|目標地域が水平線に|La zona objetivo en el horizonte|La zone cible à l'horizon|Das Zielgebiet am Horizont
`);
