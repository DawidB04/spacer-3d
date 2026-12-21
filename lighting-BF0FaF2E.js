import{c as E,H as B}from"./index-BF8mo-gC.js";import{aZ as j,a_ as T,_ as q,b as O,S as A,b1 as F,M as I,b0 as H,b4 as U,b5 as G,a1 as W,b6 as K,aq as N,ap as P,b8 as V,an as x,J as $,g as J,a6 as Z}from"./three-B8H9j5NS.js";function Q(i,l){const s=matchMedia("(pointer:coarse)").matches;let c=!1;for(const[o,n,p,v]of[[4.265,1.387,-.833,new j(.728,2.411)],[5.987,1.611,-1.89,new T(.376,64)]]){const a=new E(v,{color:8749436,textureWidth:s?384:768,textureHeight:s?384:768,multisample:0,clipBias:.001});a.name="Lustro",a.position.set(o,n,p),a.rotation.y=-Math.PI/2;const m=a.onBeforeRender;a.onBeforeRender=function(g,f,u,...y){if(!(c||u.isOrthographicCamera||u.position.distanceTo(a.position)>3.6)){c=!0;try{m.call(this,g,f,u,...y)}finally{c=!1}}},l.model.getObjectByName("Dark Modern Luxury").add(a)}}function X(i){const l={value:1},s={value:0},c=new Set;return i.traverse(o=>{const n=o.material;if(!n?.isMeshStandardMaterial||n.transparent||c.has(n))return;c.add(n);const p=n.onBeforeCompile,v=n.customProgramCacheKey();n.customProgramCacheKey=()=>v+"-spill",n.onBeforeCompile=function(a,...m){p.call(this,a,...m),Object.assign(a.uniforms,{powerLED:l,flipLED:s}),a.vertexShader=`varying vec3 wpLED;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
wpLED=(modelMatrix*vec4(transformed,1.)).xyz;`),a.fragmentShader=`varying vec3 wpLED;
    uniform float powerLED,flipLED;
    float strip(vec3 p,vec3 halfspan,float spread){
     vec3 q=max(abs(p)-halfspan,vec3(0.));
     return exp(-dot(q,q)*spread);
    }
    `+a.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 p=wpLED;
    float halo=0.;
    if(p.x<3.16){
      if(p.z< -3.27){
       p.x=mix(p.x,3.15-p.x,flipLED);
       halo+=strip(p-vec3(.18,.161,-4.415),vec3(.12,0.,.854),29.)*.83;
       if(p.x<.065)halo+=strip(p-vec3(.04,1.157,-4.415),vec3(0.,.302,.61),52.)*.69;
      }else{
       halo+=strip(p-vec3(.889,1.49,-.072),vec3(.829,0.,.045),14.)*.8;
       halo+=strip(p-vec3(.12,1.49,-.823),vec3(.106,0.,.604),14.)*.85;
       halo+=strip(p-vec3(.888,.941,-.266),vec3(.791,0.,.12),16.)*.31;
      }
    }else if(p.z< -3.52){
     halo+=strip(p-vec3(5.977,1.185,-4.30),vec3(.07,0.,.71),27.)*.78;
     halo+=strip(p-vec3(4.139,.794,-6.956),vec3(.798,0.,0.),29.)*.59;
     halo+=strip(p-vec3(4.154,.072,-4.3),vec3(.14,0.,.578),21.)*.64;
    }else{
     halo+=strip(p-vec3(4.249,1.387,-1.22),vec3(0.,1.196,0.),55.)*.55;
     if(p.x>6.01)halo+=exp(-pow(abs(length(p.yz-vec2(1.611,-1.89))-.39)*9.,2.))*.71;
     halo+=strip(p-vec3(5.81,.17,-1.88),vec3(.119,.07,.29),32.)*.35;
    }
    outgoingLight+=vec3(1.,.51,.21)*powerLED*halo*(.11+diffuseColor.rgb);
    #include <opaque_fragment>`)}}),(o,n)=>{l.value=o,s.value=+n}}async function Y(i,l){const s=await new q().loadAsync("./otoczenie.webp");s.colorSpace=O;const c=new A({side:F,depthWrite:!1,uniforms:{exterior:{value:s},evening:l},vertexShader:`
   varying vec3 ray;
   void main(){
    vec4 world=modelMatrix*vec4(position,1.);
    ray=world.xyz-cameraPosition;
    gl_Position=projectionMatrix*viewMatrix*world;
   }`,fragmentShader:`
   varying vec3 ray;
   uniform sampler2D exterior;
   uniform float evening;
   void main(){
    vec3 dir=normalize(ray);
    float azimuth=atan(dir.x,-dir.z);
    float elevation=asin(clamp(dir.y,-1.,1.));
    float u=.5+azimuth*.74;
    u=1.-abs(mod(u,2.)-1.);
    u=u/(.67+.33*u);
    float v=.58-elevation*1.52;
    // The lower parts of the neighbouring blocks are outside the photograph.
    // Fade distant detail below the parapet and near the peripheral horizon.
    float lower=smoothstep(.86,1.62,v);
    float val=v;
    if(val>.985)val=.985-mod(val-.985,.274);
    val=clamp(val,0.,.985);
    vec2 l=mix(vec2(176.,119.),vec2(200.,348.),val);
    vec2 r=mix(vec2(509.,187.),vec2(502.,335.),val);
    vec2 st=vec2(u,val);
    st.y=1.-st.y;
    float lod=0.85+lower*1.75+smoothstep(.59,1.7,abs(azimuth));
    vec3 city=textureLod(exterior,st,lod).rgb;
    vec3 sky=mix(vec3(.79,.90,1.),vec3(.30,.57,.91),smoothstep(.32,1.31,elevation));
    city=mix(city,sky,1.-smoothstep(.001,.12,v));
    city=mix(city,vec3(.14,.20,.14),.82*lower);
    vec3 day=city*1.68+vec3(.12,.115,.106);
    vec3 dusk=city*vec3(.13,.21,.37)+vec3(.012,.017,.032);
    gl_FragColor=vec4(mix(day,dusk,evening),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),o=new I(new H(74,40,28),c);return o.name="Tło fotograficzne",o.position.set(2,1.65,-4),o.renderOrder=900,i.add(o),o}function ee(i){const c=new Uint8Array(327680),o=i.obstacles.filter(p=>["wall","jamb","window"].includes(p.kind));for(let p=0;p<256*320;p++){const v=(p%256+.5)*8/256-1,a=(Math.floor(p/256)+.5)*10/320-9;let m=1,g=1;for(const f of o){const u=f.distance(v,a);f.w<f.d&&(m=Math.min(m,u)),f.w>=f.d&&(g=Math.min(g,u))}c[p*4]=Math.round(255*m),c[p*4+1]=Math.round(255*g),c[p*4+3]=255}const n=new $(c,256,320);return n.minFilter=n.magFilter=J,n.needsUpdate=!0,n}function ae(i,l,s,c){i.onBeforeCompile=o=>{Object.assign(o.uniforms,{splotAO:{value:l},evening:s,openTop:c}),o.vertexShader=`varying vec3 vRoomPos;
`+o.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vRoomPos = (modelMatrix * vec4(transformed,1.)).xyz;`),o.fragmentShader=`varying vec3 vRoomPos; uniform sampler2D splotAO; uniform float evening, openTop;
`+o.fragmentShader.replace("#include <aomap_fragment>",`
   #include <aomap_fragment>
   vec3 surf = abs(inverseTransformDirection(normal,viewMatrix));
   vec2 dist = texture2D(splotAO,(vRoomPos.xz + vec2(1.,9.))/vec2(8.,10.)).rg;
   float dy = max(0.,min(vRoomPos.y,2.72-vRoomPos.y));
   vec3 falloff = exp(-vec3(dist.x,dy,dist.y)*7.0);
   float occlusion=clamp(1.0-dot(falloff*(1.0-surf),vec3(.29,.34,.29)),.45,1.);
   float reach = smoothstep(0.,6.95,-vRoomPos.z);
   float bath= smoothstep(4.29,4.41,vRoomPos.x)*(1.-smoothstep(3.42,3.54,-vRoomPos.z));
   float daylight=mix(.57+reach*.77,.55,bath);
   daylight=mix(daylight,1.05,openTop);
   reflectedLight.indirectDiffuse *= occlusion * mix(daylight, .85, evening);
   reflectedLight.indirectSpecular *= occlusion * mix(.76, .46, evening);
   `)},i.customProgramCacheKey=()=>"splot-field-v1"}async function ie(i,l,s){l.shadowMap.enabled=!0,l.shadowMap.type=U,l.shadowMap.autoUpdate=!1,l.toneMapping=G;const c=ee(s),o={value:0},n={value:0},p=new Set;s.model.traverse(r=>{if(!r.isMesh)return;const e=r.userData.role==="glass"||r.material.name.startsWith("12 ");r.material.vertexColors||(r.castShadow=!e,r.receiveShadow=!e);const t=r.material;t.vertexColors||p.has(t)||(p.add(t),t.map&&(t.map.anisotropy=Math.min(4,l.capabilities.getMaxAnisotropy())),e?(t.depthWrite=!1,t.side=W,t.forceSinglePass=!0,t.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
         float grazing=pow(1.-abs(dot(normal,normalize(vViewPosition))),4.);
         diffuseColor.a = min(.55,diffuseColor.a + grazing*.5);
         #include <opaque_fragment>`)}):t.isMeshStandardMaterial&&ae(t,c,o,n))});const v=new K(16775923,14932168,2.4),a=new N(16772046,3.1);a.position.set(-1.25,6.6,-14),a.target.position.set(3,0,-4),a.castShadow=!0,Object.assign(a.shadow.camera,{left:-5.75,right:5.75,bottom:-5.5,top:5.5,near:.1,far:23}),a.shadow.camera.updateProjectionMatrix();const m=matchMedia("(pointer:coarse)").matches?1024:2048;a.shadow.mapSize.set(m,m),a.shadow.normalBias=.006,a.shadow.bias=-9e-5,i.add(a,a.target,v);const g=[[1.49,-3.72,6.9],[4.72,-5.24,5.1],[5.22,-1.98,3.5],[2.65,-1.37,4.5]].map(([r,e,t])=>{const h=new P(16764831,0,3.65,1.75);return h.position.set(r,2.33,e),i.add(h),[h,t]}),f=await new B().loadAsync("./city.hdr").catch(()=>null);f&&(f.mapping=V,i.environment=f,i.backgroundRotation.y=i.environmentRotation.y=2.37,i.backgroundBlurriness=.055);const u=await Y(i,o).catch(()=>null),y=new x(16776180),k=new x(10202841),C=new x,R=X(s.model);Q(i,s);const b=new Set,M=new Set,S=new Set;s.model.traverse(r=>{if(!r.isMesh)return;const e=r.material;e.name==="led"&&b.add(e),e.name==="opal"&&M.add(e),["wallpaper","task"].includes(e.name)&&S.add(e)});const z=[[1.03,1.49,-.41],[5.63,1.61,-2.02],[4.14,1.27,-6.99],[5.73,1.29,-4.32],[.169,1.32,-4.4],[4.05,.23,-4.28],[3.93,1.45,-.79]].map(r=>{const e=new P(16760453,0,1.58,1.48);return e.position.set(...r),i.add(e),e}),_=(r,e)=>Z.lerp(r[Math.min(2,Math.floor(e))],r[Math.min(2,Math.floor(e))+1],e-Math.min(2,Math.floor(e)));function L(r,e){u&&(u.visible=!e);const t=d=>_(d,r),h=s.layout==="empty";o.value=t([0,.27,.937,1]),n.value=Number(e),i.background=e||!f||u?C.set(e?r>1?3157811:14276302:14214130):f,i.environmentIntensity=e?.035:t([.092,.074,.037,.011]),i.backgroundIntensity=t([2.25,1.78,.23,.09]),v.color.copy(y).lerp(k,o.value),v.intensity=e?1.99:t([2.32,1.69,1.02,.52]),a.color.setHex(16772046).lerp(new x(16751183),t([0,1,.5,0])),a.intensity=e?1.43:t([3.68,6.42,.09,0]),a.position.y=t([6.6,3.54,4.8,4.8]);const D=s.layout==="b";z[4].position.x=D?2.978:.169,R(h||e?0:t([.48,.89,1.21,.87]),D);for(const[d,w]of g)d.intensity=e?0:w*t([.25,.34,1,0]);z.forEach((d,w)=>d.intensity=e||h?0:[.24,.22,.19,.16,.12,.074,.12][w]*t([.39,.72,1.18,.59]));for(const d of b)d.emissiveIntensity=t([.68,1.38,2.1,1.12]);for(const d of M)d.emissiveIntensity=t([.17,.57,1.72,0]);for(const d of S)d.emissiveIntensity=t([.71,.59,.56,0]);l.toneMappingExposure=e?1.12:t([1.14,1.085,1.08,.94])}return L(0,!1),l.shadowMap.needsUpdate=!0,L}export{ie as lighting};
