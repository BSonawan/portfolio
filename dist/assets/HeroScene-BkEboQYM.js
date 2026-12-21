import{j as e,a as n}from"./motion-vendor-BvcHthhF.js";import{C as g,u as h,a as y,b as v,A as b,M as j}from"./three-vendor-O7azgKBQ.js";const M=`
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  varying float vPhase;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.55 + aPhase + p.x) * 0.045;
    p.x += cos(uTime * 0.38 + aPhase + p.z) * 0.025;
    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * (16.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vPhase = aPhase;
  }
`,P=`
  uniform float uTime;
  varying float vPhase;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float pulse = 0.72 + 0.28 * sin(uTime * 1.8 + vPhase);
    float alpha = smoothstep(0.5, 0.12, d) * pulse;
    vec3 color = mix(vec3(0.77, 0.38, 0.23), vec3(0.66, 0.73, 0.63), pulse);
    gl_FragColor = vec4(color, alpha);
  }
`;function S({compact:s}){const t=n.useRef(),a=n.useRef(),r=s?420:900,{positions:u,sizes:m,phases:c}=n.useMemo(()=>{const i=new Float32Array(r*3),l=new Float32Array(r),d=new Float32Array(r);for(let o=0;o<r;o+=1){const p=2.1+Math.random()*2.8,x=Math.random()*Math.PI*2,f=Math.acos(2*Math.random()-1);i[o*3]=p*Math.sin(f)*Math.cos(x),i[o*3+1]=p*Math.cos(f),i[o*3+2]=p*Math.sin(f)*Math.sin(x),l[o]=.45+Math.random()*1.35,d[o]=Math.random()*Math.PI*2}return{positions:i,sizes:l,phases:d}},[r]);return h(({clock:i,mouse:l})=>{t.current&&(t.current.rotation.y=i.elapsedTime*.018+l.x*.09,t.current.rotation.x=l.y*.055),a.current&&(a.current.uniforms.uTime.value=i.elapsedTime)}),e.jsxs("points",{ref:t,children:[e.jsxs("bufferGeometry",{children:[e.jsx("bufferAttribute",{attach:"attributes-position",args:[u,3]}),e.jsx("bufferAttribute",{attach:"attributes-aSize",args:[m,1]}),e.jsx("bufferAttribute",{attach:"attributes-aPhase",args:[c,1]})]}),e.jsx("shaderMaterial",{ref:a,vertexShader:M,fragmentShader:P,uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,blending:b})]})}function T(){const s=n.useRef(),t=n.useRef();return h(({clock:a,mouse:r})=>{s.current&&(s.current.rotation.y=a.elapsedTime*.13+r.x*.18,s.current.rotation.x=-.12+r.y*.11),t.current&&(t.current.rotation.z=a.elapsedTime*-.07)}),e.jsxs("group",{ref:s,children:[e.jsxs("mesh",{children:[e.jsx("icosahedronGeometry",{args:[1.32,2]}),e.jsx("meshPhysicalMaterial",{color:"#1f3a2e",emissive:"#5b7b5a",emissiveIntensity:.28,roughness:.16,metalness:.84,transparent:!0,opacity:.34,side:v,wireframe:!0})]}),e.jsxs("mesh",{scale:.68,ref:t,children:[e.jsx("icosahedronGeometry",{args:[1.32,1]}),e.jsx("meshBasicMaterial",{color:"#a9bba0",transparent:!0,opacity:.28,wireframe:!0})]}),[[.34,.42,"#c4623a",1.72],[-.55,-.22,"#a9bba0",1.56],[.18,-.68,"#e8dcc4",1.88]].map(([a,r,u,m],c)=>e.jsxs("mesh",{rotation:[a,r,c*.72],children:[e.jsx("torusGeometry",{args:[m,c===1?.018:.026,8,160]}),e.jsx("meshStandardMaterial",{color:u,emissive:u,emissiveIntensity:1.8,roughness:.2,metalness:.68})]},c)),e.jsxs("mesh",{children:[e.jsx("dodecahedronGeometry",{args:[.48,0]}),e.jsx("meshPhysicalMaterial",{color:"#c4623a",emissive:"#74351f",emissiveIntensity:.9,roughness:.12,metalness:.38,clearcoat:1,clearcoatRoughness:.12})]})]})}function w(){const s=n.useRef();return h(({clock:t,mouse:a})=>{s.current&&(s.current.position.y=-1.78+Math.sin(t.elapsedTime*1.1)*.07,s.current.rotation.z=-.05+a.x*.06)}),e.jsxs("group",{ref:s,position:[0,-1.78,0],children:[e.jsxs("mesh",{children:[e.jsx("cylinderGeometry",{args:[1.42,1.72,.12,64]}),e.jsx("meshStandardMaterial",{color:"#1f3a2e",emissive:"#c4623a",emissiveIntensity:.12,metalness:.64,roughness:.3})]}),e.jsxs("mesh",{position:[0,.07,0],children:[e.jsx("cylinderGeometry",{args:[1.04,1.04,.025,64]}),e.jsx("meshBasicMaterial",{color:"#a9bba0",transparent:!0,opacity:.2})]}),[-.9,-.45,0,.45,.9].map((t,a)=>e.jsxs("mesh",{position:[t,.19+a%2*.04,0],rotation:[0,0,0],children:[e.jsx("boxGeometry",{args:[.035,.12+a%3*.08,.035]}),e.jsx("meshBasicMaterial",{color:a%2?"#a9bba0":"#c4623a",transparent:!0,opacity:.72})]},t))]})}function G(){const s=typeof window<"u"&&window.matchMedia("(max-width: 620px)").matches;return e.jsx(g,{camera:{position:[0,.15,6.1],fov:43},dpr:[1,s?1.5:2],gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},children:e.jsx(z,{compact:s})})}function z({compact:s}){const t=n.useRef();return h(({clock:a,mouse:r})=>{t.current&&(t.current.position.x=j.lerp(t.current.position.x,r.x*.16,.035),t.current.position.y=j.lerp(t.current.position.y,r.y*.1+Math.sin(a.elapsedTime*.45)*.08,.035))}),e.jsxs(e.Fragment,{children:[e.jsx("fog",{attach:"fog",args:["#faf6ee",5.5,10]}),e.jsx("ambientLight",{intensity:.7}),e.jsx("directionalLight",{position:[4,6,5],intensity:2.1,color:"#faf6ee"}),e.jsx("pointLight",{position:[-4,1,3],intensity:2.2,color:"#c4623a"}),e.jsx("pointLight",{position:[4,-2,2],intensity:1.7,color:"#a9bba0"}),e.jsxs("group",{ref:t,children:[e.jsx(T,{}),e.jsx(w,{}),e.jsx(S,{compact:s})]}),e.jsx(y,{enableZoom:!1,enablePan:!1,enableDamping:!0,dampingFactor:.04,autoRotate:!0,autoRotateSpeed:.22})]})}export{G as default};
