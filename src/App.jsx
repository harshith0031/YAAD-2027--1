import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles, Text, RoundedBox, Environment, Stars } from "@react-three/drei";
import * as THREE from "three";
import { Volume2, VolumeX, ChevronLeft, ChevronRight, Plus, RotateCcw, Share2, X, Sparkles as SparkleIcon } from "lucide-react";

const chapters = [
  { id:"welcome", eyebrow:"ACT 00 · THE ROOFTOP", title:"One more year. A thousand memories.", subtitle:"Your anime time-traveller has a little time machine. Ready to revisit the chaos?", line:"Hehe! Happy New Year 2027! I'm your memory guide. Let's revisit the chaos!", color:"#ffb56b" },
  { id:"lockdown", eyebrow:"CHAPTER 01 · 2020—2021", title:"Camera off. Game on.", subtitle:"“Mummy, class chal rahi hai!” Meanwhile, the squad is waiting.", line:"Shhh! Mom thinks online class is happening. But the real attendance is in the squad!", color:"#66d8ff" },
  { id:"hostel", eyebrow:"CHAPTER 02 · 11:47 PM", title:"Chai, Maggi & no sleep.", subtitle:"One kettle. Six stories. Zero plans for tomorrow morning.", line:"One more chai, one more story… and suddenly it's 3 AM!", color:"#ffc47b" },
  { id:"internet", eyebrow:"CHAPTER 03 · THE GROUP CHAT", title:"The unofficial group was the real syllabus.", subtitle:"Board-exam countdowns, forwarded memes and 347 unread messages.", line:"Official group: silent. Unofficial group: breaking news every 4 seconds!", color:"#c4a4ff" },
  { id:"cricket", eyebrow:"CHAPTER 04 · BLUE HEARTS", title:"Some nights stay with us.", subtitle:"Two finals. Two unforgettable feelings. One billion heartbeats.", line:"That silence in 2023… and then the roar in 2024. Cricket is an emotion!", color:"#ffd45e" },
  { id:"college", eyebrow:"CHAPTER 05 · THE REAL ONES", title:"Six people. One attendance shortage.", subtitle:"Three boys, three girls, canteen plans and group projects at 11:58 PM.", line:"The assignment was a group effort. Somehow only one person opened the document!", color:"#ff9fbb" },
  { id:"finale", eyebrow:"ACT 06 · HELLO, 2027", title:"We made it. Together.", subtitle:"Pin a memory. Keep the people. Take the next chapter.", line:"You survived every plot twist. Happy New Year 2027! Let's make this one count!", color:"#ffd17a" }
];

function Guide({ chapter, mood }) {
  const root = useRef();
  const head = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const pointer = useRef(new THREE.Vector2(0, 0));
  const [blink, setBlink] = useState(false);
  const [gesture, setGesture] = useState(0);
  const [tapText, setTapText] = useState("Tap me!");
  const reactions = ["Hehe!", "Over here!", "Let's go!", "You remembered!", "Yatta!"];
  useEffect(() => {
    const timer = setInterval(() => setBlink(v => !v), 2600);
    return () => clearInterval(timer);
  }, []);
  useFrame((state, delta) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    root.current.position.y = -0.72 + Math.sin(t * 2.2) * 0.065;
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, pointer.current.x * .28, 5, delta);
    root.current.rotation.z = THREE.MathUtils.damp(root.current.rotation.z, -pointer.current.x * .07, 5, delta);
    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, pointer.current.x * .22, 7, delta);
      head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -pointer.current.y * .12, 7, delta);
      head.current.rotation.z = Math.sin(t * 1.5) * .025;
    }
    const wave = Math.sin(t * 4.5) * .16;
    const poses = [[-.18 + wave, .45 + wave], [.25, -.9 + wave], [-1.05 + wave, .95], [.65, -.75 + wave], [-.9 + wave, .85], [.9, -.9 + wave], [-1.15 + wave, 1.15]];
    const pose = poses[chapter] || poses[0];
    const excited = gesture > 0;
    if (leftArm.current) leftArm.current.rotation.z = THREE.MathUtils.damp(leftArm.current.rotation.z, excited ? -1.45 + wave : pose[0], 7, delta);
    if (rightArm.current) rightArm.current.rotation.z = THREE.MathUtils.damp(rightArm.current.rotation.z, excited ? 1.45 - wave : pose[1], 7, delta);
  });
  useEffect(() => {
    setTapText(["Tap me!", "Psst… secret!", "Chai time!", "New meme!", "Six!", "Squad goals!", "Make a wish!"][chapter] || "Tap me!");
    setGesture(0);
  }, [chapter]);
  const react = (e) => {
    e.stopPropagation();
    setGesture(v => v + 1);
    setTapText(reactions[gesture % reactions.length]);
  };
  const trackPointer = (e) => {
    e.stopPropagation();
    pointer.current.set(THREE.MathUtils.clamp(e.point.x / 2.8, -1, 1), THREE.MathUtils.clamp((e.point.y - 1.2) / 1.7, -1, 1));
  };
  return <group ref={root} position={[-2.25, -.72, .25]} onPointerMove={trackPointer} onPointerLeave={() => pointer.current.set(0,0)} onPointerDown={react}>
    {/* Original anime-style time-traveller: custom procedural geometry, not a replica of an existing character. */}
    <group>
      <mesh position={[0,.72,0]} castShadow><capsuleGeometry args={[.36,.62,8,16]}/><meshStandardMaterial color="#f3d9c5" roughness={.82}/></mesh>
      <mesh position={[0,.68,.025]} castShadow><capsuleGeometry args={[.37,.58,8,16]}/><meshStandardMaterial color="#263e59" roughness={.72}/></mesh>
      <mesh position={[0,.45,.34]}><boxGeometry args={[.42,.12,.035]}/><meshStandardMaterial color="#f5bd72" metalness={.25}/></mesh>
      <mesh position={[0,.3,.34]}><sphereGeometry args={[.075,16,16]}/><meshStandardMaterial color="#f5bd72" metalness={.35}/></mesh>
      {/* oversized anime head and ears */}
      <group ref={head} position={[0,1.62,.02]}>
        <mesh castShadow><sphereGeometry args={[.58,40,40]}/><meshStandardMaterial color="#ffd9c1" roughness={.72}/></mesh>
        <mesh position={[-.55,-.06,0]}><sphereGeometry args={[.105,16,16]}/><meshStandardMaterial color="#f4c6ad"/></mesh>
        <mesh position={[.55,-.06,0]}><sphereGeometry args={[.105,16,16]}/><meshStandardMaterial color="#f4c6ad"/></mesh>
        {/* deep indigo hair cap, fringe and long side locks */}
        <mesh position={[0,.28,-.025]} scale={[1.02,.72,.96]}><sphereGeometry args={[.59,32,24]}/><meshStandardMaterial color="#342d55" roughness={.88}/></mesh>
        <mesh position={[-.38,-.02,.38]} rotation={[0,0,-.42]}><coneGeometry args={[.2,.48,7]}/><meshStandardMaterial color="#423765"/></mesh>
        <mesh position={[-.08,.02,.49]} rotation={[0,0,.12]}><coneGeometry args={[.19,.42,7]}/><meshStandardMaterial color="#493d70"/></mesh>
        <mesh position={[.25,-.015,.42]} rotation={[0,0,.5]}><coneGeometry args={[.2,.48,7]}/><meshStandardMaterial color="#3a315f"/></mesh>
        <mesh position={[-.49,-.37,.03]} rotation={[0,0,.12]}><capsuleGeometry args={[.13,.55,6,10]}/><meshStandardMaterial color="#342d55"/></mesh>
        <mesh position={[.49,-.37,.03]} rotation={[0,0,-.12]}><capsuleGeometry args={[.13,.55,6,10]}/><meshStandardMaterial color="#342d55"/></mesh>
        {/* large violet eyes with highlights */}
        {[-1,1].map((side)=><group key={side} position={[side*.22,-.08,.51]}>
          <mesh scale={[.145,.19,.055]}><sphereGeometry args={[1,24,24]}/><meshStandardMaterial color="#fff8ef"/></mesh>
          <mesh position={[0,-.015,.045]} scale={[.095,.145,.045]}><sphereGeometry args={[1,24,24]}/><meshStandardMaterial color="#7759b8"/></mesh>
          <mesh position={[0,-.035,.08]} scale={[.055,.095,.025]}><sphereGeometry args={[1,20,20]}/><meshStandardMaterial color="#201b36"/></mesh>
          <mesh position={[-.035,.055,.105]}><sphereGeometry args={[.033,12,12]}/><meshBasicMaterial color="#ffffff"/></mesh>
          <mesh position={[.045,-.07,.105]}><sphereGeometry args={[.014,10,10]}/><meshBasicMaterial color="#e9c9ff"/></mesh>
          <mesh position={[0,.19,.015]} rotation={[0,0,side*.08]}><boxGeometry args={[.2,.035,.04]}/><meshStandardMaterial color="#342d55"/></mesh>
        </group>)}
        <mesh position={[0,-.28,.53]}><sphereGeometry args={[.035,12,12]}/><meshBasicMaterial color="#d78a91"/></mesh>
        <mesh position={[0,-.38,.5]} rotation={[0,0,Math.PI]}><torusGeometry args={[.055,.012,8,20,Math.PI]}/><meshBasicMaterial color="#b86b78"/></mesh>
        {blink && <group>{[-1,1].map(side=><mesh key={side} position={[side*.22,-.08,.59]} rotation={[0,0,side*.1]}><boxGeometry args={[.17,.025,.015]}/><meshBasicMaterial color="#49385d"/></mesh>)}</group>}
        <mesh position={[-.38,.52,.04]} rotation={[0,0,-.35]}><torusGeometry args={[.16,.045,8,24,Math.PI*1.45]}/><meshStandardMaterial color="#f2bf70" metalness={.45}/></mesh>
        <mesh position={[.38,.52,.04]} rotation={[0,0,.35]}><torusGeometry args={[.16,.045,8,24,Math.PI*1.45]}/><meshStandardMaterial color="#f2bf70" metalness={.45}/></mesh>
      </group>
      {/* articulated arms, ready to wave, point or cheer at each chapter */}
      <group ref={leftArm} position={[-.37,1.05,0]}><mesh position={[0,-.23,0]} rotation={[0,0,.12]}><capsuleGeometry args={[.105,.42,5,10]}/><meshStandardMaterial color="#ffd9c1"/></mesh><mesh position={[0,-.47,.02]}><sphereGeometry args={[.12,16,16]}/><meshStandardMaterial color="#ffd9c1"/></mesh></group>
      <group ref={rightArm} position={[.37,1.05,0]}><mesh position={[0,-.23,0]} rotation={[0,0,-.12]}><capsuleGeometry args={[.105,.42,5,10]}/><meshStandardMaterial color="#ffd9c1"/></mesh><mesh position={[0,-.47,.02]}><sphereGeometry args={[.12,16,16]}/><meshStandardMaterial color="#ffd9c1"/></mesh></group>
      <mesh position={[-.19,.02,.03]}><capsuleGeometry args={[.12,.36,5,10]}/><meshStandardMaterial color="#d5a5cb"/></mesh>
      <mesh position={[.19,.02,.03]}><capsuleGeometry args={[.12,.36,5,10]}/><meshStandardMaterial color="#d5a5cb"/></mesh>
      <Float speed={3} floatIntensity={.24}><mesh position={[.72,2.2,0]}><dodecahedronGeometry args={[.13,0]}/><meshStandardMaterial color="#ffc857" emissive="#ffad24" emissiveIntensity={.8}/></mesh></Float>
      <group position={[0,2.35,.12]}><Text fontSize={.13} color="#ffe2aa" anchorX="center" outlineWidth={.012} outlineColor="#28334a">{tapText}</Text></group>
    </group>
  </group>;
}

function Room({ index, onProp }) {
  const props = useMemo(() => {
    const common = [];
    if(index===0 || index===6) {
      common.push(<Text key="year" position={[.4,1.45,-1.3]} fontSize={1.45} color="#f9d99a" anchorX="center" outlineWidth={.025} outlineColor="#8c5a40">2027</Text>);
      for(let i=0;i<6;i++) common.push(<mesh key={"bulb"+i} position={[-3+i*1.25,2.4,-1.5]}><sphereGeometry args={[.055,12,12]}/><meshBasicMaterial color={i%2?"#ffb95e":"#ffe8b0"}/></mesh>);
    }
    if(index===1) {
      common.push(<RoundedBox key="laptop" args={[1.35,.82,.12]} radius={.08} position={[.2,.35,.2]} onClick={()=>onProp("laptop")}><meshStandardMaterial color="#27364c" metalness={.6}/></RoundedBox>);
      common.push(<mesh key="screen" position={[.2,.79,.23]}><boxGeometry args={[1.22,.68,.035]}/><meshBasicMaterial color="#5cb7d9"/></mesh>);
      common.push(<Text key="screenText" position={[.2,.82,.27]} fontSize={.12} color="#08263b" anchorX="center">CAMERA OFF · MIC MUTED</Text>);
      common.push(<mesh key="phone" position={[1.35,.22,.25]} rotation={[0,0,-.15]} onClick={()=>onProp("phone")}><boxGeometry args={[.48,.75,.08]}/><meshStandardMaterial color="#111827" metalness={.5}/></mesh>);
      common.push(<Text key="phoneText" position={[1.35,.25,.31]} fontSize={.09} color="#8df0a5" anchorX="center">SQUAD<br/>ONLINE</Text>);
      common.push(<mesh key="maggi" position={[-.95,.18,.35]}><cylinderGeometry args={[.36,.32,.13,32]}/><meshStandardMaterial color="#f2e7cf"/></mesh>);
      common.push(<Text key="maggiText" position={[-.95,.29,.38]} fontSize={.1} color="#a84d1f" anchorX="center">2 AM MAGGI</Text>);
      common.push(<Text key="mom" position={[2.1,1.25,-.4]} fontSize={.19} color="#ffd6a0" anchorX="center">“Padhai ho rahi hai?”</Text>);
    }
    if(index===2) {
      common.push(<mesh key="kettle" position={[.5,.35,.2]} onClick={()=>onProp("kettle")}><cylinderGeometry args={[.3,.36,.55,24]}/><meshStandardMaterial color="#d6dce2" metalness={.65}/></mesh>);
      common.push(<mesh key="chai" position={[1.2,.22,.35]} onClick={()=>onProp("chai")}><cylinderGeometry args={[.18,.18,.25,24]}/><meshStandardMaterial color="#b66a36"/></mesh>);
      common.push(<Text key="hostel" position={[-.2,1.3,-.6]} fontSize={.28} color="#ffd19a" anchorX="center">ROOM 207</Text>);
      common.push(<mesh key="bunk" position={[-1.7,.5,-.2]}><boxGeometry args={[1.4,.12,.8]}/><meshStandardMaterial color="#9c765e"/></mesh>);
    }
    if(index===3) {
      ["Unofficial Class Group","EXAMS CANCELLED?!","MEME DROP"].forEach((v,i)=>common.push(<group key={v} position={[-1.5+i*1.5,.65,.1]} onClick={()=>onProp("chat"+i)}><mesh><boxGeometry args={[1.2,.72,.12]}/><meshStandardMaterial color={["#4d9879","#e4bd6a","#8e79bd"][i]}/></mesh><Text position={[0,0,.08]} fontSize={.105} color="#14202b" anchorX="center" maxWidth={1.05}>{v}</Text></group>));
    }
    if(index===4) {
      common.push(<Text key="match1" position={[-1.45,1.15,.1]} fontSize={.19} color="#dcecff" anchorX="center">19 NOV 2023</Text>);
      common.push(<Text key="match2" position={[1.3,1.15,.1]} fontSize={.19} color="#ffe29a" anchorX="center">29 JUN 2024</Text>);
      common.push(<Text key="crick1" position={[-1.45,.75,.1]} fontSize={.13} color="#fff" anchorX="center">IND vs AUS · FINAL</Text>);
      common.push(<Text key="crick2" position={[1.3,.75,.1]} fontSize={.13} color="#fff" anchorX="center">IND vs SA · FINAL</Text>);
      common.push(<Text key="players1" position={[-1.45,.35,.1]} fontSize={.105} color="#b9d7ff" anchorX="center">TRAVIS HEAD · KOHLI · ROHIT</Text>);
      common.push(<Text key="players2" position={[1.3,.35,.1]} fontSize={.105} color="#ffe5a9" anchorX="center">KOHLI · BUMRAH · HARDIK</Text>);
      common.push(<Text key="score1" position={[-1.45,-.02,.1]} fontSize={.09} color="#dcecff" anchorX="center">A heartbreak to remember</Text>);
      common.push(<Text key="score2" position={[1.3,-.02,.1]} fontSize={.09} color="#ffe29a" anchorX="center">Champions, 2024!</Text>);
      common.push(<mesh key="flag" position={[0,.25,.35]} onClick={()=>onProp("flag")}><boxGeometry args={[.8,.5,.05]}/><meshStandardMaterial color="#ff9933"/></mesh>);
    }
    if(index===5) {
      // Six friends around one canteen table: three boys and three girls.
      const friends = [
        [-1.65,.32,.35,"#557eae"],[ -.65,.32,.55,"#d88b6b"],[.35,.32,.55,"#648f75"],
        [1.35,.32,.35,"#b77b9d"],[-.65,.32,-.45,"#c29b5b"],[.35,.32,-.45,"#8a83bc"]
      ];
      friends.forEach(([x,y,z,color],i)=>common.push(<group key={`friend${i}`} position={[x,y,z]} onClick={()=>onProp("college")}>
        <mesh position={[0,.38,0]} castShadow><sphereGeometry args={[.2,18,18]}/><meshStandardMaterial color="#bd8b70"/></mesh>
        <mesh position={[0,.02,0]}><capsuleGeometry args={[.18,.42,4,8]}/><meshStandardMaterial color={color}/></mesh>
      </group>));
      common.push(<mesh key="canteen-table" position={[0,.28,.05]}><cylinderGeometry args={[.95,.95,.12,32]}/><meshStandardMaterial color="#a66f4b"/></mesh>);
      common.push(<Text key="canteen" position={[0,1.6,-.5]} fontSize={.24} color="#ffd69a" anchorX="center">CAMPUS CANTEEN</Text>);
      common.push(<Text key="friends" position={[0,1.25,-.5]} fontSize={.13} color="#ffe8c8" anchorX="center">3 BOYS · 3 GIRLS · ONE CHAOTIC GROUP</Text>);
    }
    if(index===6) common.push(<Text key="final" position={[0,.5,.2]} fontSize={.2} color="#ffe4a8" anchorX="center">YOUR MEMORIES LIVE HERE ✦</Text>);
    return common;
  }, [index,onProp]);
  const floor = index===1 ? "#243449" : index===4 ? "#172b50" : index===5 ? "#344354" : "#4b3b39";
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.18,0]} receiveShadow><planeGeometry args={[10,7]}/><meshStandardMaterial color={floor} roughness={.92}/></mesh>
    <mesh position={[0,1.1,-2.2]}><boxGeometry args={[8,3.1,.18]}/><meshStandardMaterial color={index===1?"#263a52":index===4?"#102445":"#735347"} roughness={.95}/></mesh>
    <mesh position={[0,2.65,-2.08]}><boxGeometry args={[8,.08,.22]}/><meshStandardMaterial color="#d99a62" emissive="#9a5227" emissiveIntensity={.15}/></mesh>
    {props}
    <Sparkles count={index===4?65:28} scale={[8,3,4]} size={2} speed={.25} color={chapters[index].color}/>
  </group>;
}

function Scene({ index, onProp, mood }) {
  return <Canvas shadows dpr={[1,1.6]} camera={{position:[0,2.25,7.6],fov:43}}>
    <color attach="background" args={[index===4?"#08172e":index===1?"#101d30":"#172237"]}/>
    <fog attach="fog" args={[index===4?"#08172e":"#172237",8,19]}/>
    <ambientLight intensity={.75}/>
    <directionalLight position={[-3,6,5]} intensity={2.1} castShadow shadow-mapSize={[1024,1024]}/>
    <pointLight position={[2,2,2]} color={chapters[index].color} intensity={12}/>
    <Suspense fallback={null}>
      <Environment preset="night"/>
      <Stars radius={40} depth={20} count={index===0||index===6?700:150} factor={2}/>
      <Room index={index} onProp={onProp}/>
      <Guide chapter={index} mood={mood}/>
      <OrbitControls enablePan={false} minDistance={6} maxDistance={9} minPolarAngle={1.05} maxPolarAngle={1.62} rotateSpeed={.45}/>
    </Suspense>
  </Canvas>;
}

export default function App() {
  const [index,setIndex]=useState(0);
  const [memories,setMemories]=useState(()=>{try{return JSON.parse(localStorage.getItem("yaad-2027-memories")||"[]")}catch{return []}});
  const [draft,setDraft]=useState("");
  const [drawer,setDrawer]=useState(false);
  const [muted,setMuted]=useState(true);
  const [mood,setMood]=useState("All memories");
  const [propMessage,setPropMessage]=useState("");
  const [copied,setCopied]=useState(false);
  const audio=useRef(null);
  const chapter=chapters[index];
  const addMemory=useCallback((value)=>{const v=value.trim();if(!v)return;setMemories(m=>[{id:Date.now()+Math.random(),text:v},...m]);setDraft("");},[]);
  useEffect(()=>{try{localStorage.setItem("yaad-2027-memories",JSON.stringify(memories))}catch{}},[memories]);
  const next=()=>setIndex(i=>Math.min(chapters.length-1,i+1));
  const prev=()=>setIndex(i=>Math.max(0,i-1));
  const playBlip=()=>{if(muted)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!audio.current)audio.current=new C();const c=audio.current,o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.value=660;g.gain.setValueAtTime(.045,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.16);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.17);}catch{}};
  const onProp=(name)=>{playBlip();const messages={laptop:"Teacher: “Your camera is off.” You: “Network issue, ma’am.”",phone:"Squad invite accepted. Rank push starts NOW.",kettle:"The kettle is on. The gossip has no end.",chai:"Chai break became a 2-hour life update.",chat0:"347 unread messages. 0 useful announcements.",chat1:"The countdown ended. The syllabus did not.",chat2:"Forwarded at 2:13 AM. Laughed at 2:14 AM.",flag:"From heartbreak to history. What a ride!",college:"Canteen meeting: compulsory. Lecture: optional."};setPropMessage(messages[name]||"A memory unlocked!");setTimeout(()=>setPropMessage(""),3400);};
  useEffect(()=>{const key=e=>{if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")prev();};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key);},[]);
  useEffect(()=>{const onScroll=()=>{const el=document.getElementById("experience");if(!el)return;const r=el.getBoundingClientRect();if(r.top<window.innerHeight*.7&&r.bottom>window.innerHeight*.25){document.documentElement.style.setProperty("--journey-visible","1");}};window.addEventListener("scroll",onScroll,{passive:true});return()=>window.removeEventListener("scroll",onScroll);},[]);
  const share=async()=>{const text=`MY 2027 COMEBACK CARD ✦\\n${memories.map(m=>"• "+m.text).join("\\n")}\\nI made it through. Happy New Year 2027!`;try{await navigator.clipboard.writeText(text);setCopied(true);setTimeout(()=>setCopied(false),1800);}catch{setPropMessage(text);}};
  return <main>
    <header className="topbar"><a className="brand" href="#"><span className="brandmark">✦</span> YAAD<span className="brandyear">/2027</span></a><div className="top-actions"><span className="live-dot"/> <span className="top-label">A TIME CAPSULE FOR US</span><button className="iconbtn" onClick={()=>setMuted(v=>!v)} aria-label="Toggle sound">{muted?<VolumeX size={17}/>:<Volume2 size={17}/>}</button></div></header>
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> A LITTLE TIME TRAVEL, DESI STYLE</div><h1>Some years<br/>change you.<br/><em>Some stay.</em></h1><p>Lockdown lobbies. Hostel chai. Cricket nights. The people who stayed. An interactive memory lane into 2027.</p><button className="primary" onClick={()=>document.getElementById("experience").scrollIntoView({behavior:"smooth"})}>ENTER THE TIME CAPSULE <span>↗</span></button><div className="hero-note">SCROLL, DRAG OR USE THE ARROWS TO EXPLORE<br/>YOUR MEMORY WALL SAVES ON THIS DEVICE</div></div>
      <div className="hero-side"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="hero-year">20<span>27</span></div><div className="hero-sticker">MADE OF<br/>MEMORIES ✦</div><div className="hero-bottom">HYDERABAD · INDIA <span>●</span> 31.12.26</div></div>
    </section>
    <section id="experience" className="experience">
      <div className="section-head"><div><div className="eyebrow"><span className="eyebrow-line"/> THE MEMORY MACHINE</div><h2>Let's rewind<br/><em>before we rise.</em></h2></div><div className="chapter-count"><strong>0{index+1}</strong><span> / 0{chapters.length}</span></div></div>
      <div className="stage-wrap">
        <div className="scene-frame"><Scene index={index} onProp={onProp} mood={mood}/><div className="scene-vignette"/><div className="scene-label">{chapter.eyebrow}</div><div className="scene-hint">DRAG TO LOOK AROUND · CLICK OBJECTS</div><div className="guide-caption"><span className="guide-tag">YOUR GUIDE'S NOTE</span><p>{chapter.line}</p></div>{propMessage&&<div className="prop-toast">{propMessage}</div>}</div>
        <div className="stage-info"><div className="stage-title"><h3>{chapter.title}</h3><p>{chapter.subtitle}</p></div><div className="stage-controls"><button className="roundbtn" onClick={prev} disabled={index===0}><ChevronLeft/></button><button className="roundbtn" onClick={next} disabled={index===chapters.length-1}><ChevronRight/></button></div></div>
        <div className="progress"><div className="progress-fill" style={{width:`${(index+1)/chapters.length*100}%`}}/></div>
        <div className="chapter-tabs">{chapters.map((c,i)=><button key={c.id} className={i===index?"active":""} onClick={()=>setIndex(i)}><span>0{i}</span>{c.id==="welcome"?"ROOFTOP":c.id.toUpperCase()}</button>)}</div>
      </div>
    </section>
    <section className="memory-section">
      <div className="memory-copy"><div className="eyebrow"><span className="eyebrow-line"/> YOUR SIDE OF THE STORY</div><h2>Pin the moments<br/><em>that made you.</em></h2><p>Inside jokes, tiny wins, people you miss, or that one Maggi-at-2-AM memory. Add it to the 2027 wall.</p><button className="secondary" onClick={()=>setDrawer(true)}><Plus size={16}/> PIN A MEMORY</button></div>
      <div className="memory-wall"><div className="wall-top"><span>THE 2027 MEMORY WALL</span><span>{memories.length.toString().padStart(2,"0")} STARS</span></div><div className="stars-wall">{memories.length?memories.map((m,i)=><div className="memory-star" key={m.id} style={{transform:`rotate(${(i%2?3:-3)}deg)`}}><span>✦</span>{m.text}</div>):<div className="empty-wall"><span>✧</span><p>Your stars will glow here.</p><small>Every memory deserves a place.</small></div>}</div></div>
    </section>
    <section className="finale">
      <div className="finale-kicker">THE NEXT CHAPTER STARTS NOW</div><div className="finale-year">2027</div><h2>Still here.<br/><em>Still becoming.</em></h2><p>To the friends who became family, the dreams that survived, and the memories we haven't made yet.</p><div className="final-actions"><button className="primary" onClick={()=>{setIndex(0);document.getElementById("experience").scrollIntoView({behavior:"smooth"});}}><RotateCcw size={16}/> REPLAY JOURNEY</button><button className="secondary light" onClick={share}><Share2 size={16}/> {copied?"COPIED!":"SHARE COMEBACK CARD"}</button></div><div className="happy">HAPPY NEW YEAR 2027 <span>✦</span></div><div className="final-foot">MADE WITH MEMORIES, CHAI & A LITTLE CHAOS · INDIA</div>
    </section>
    {drawer&&<div className="drawer-backdrop" onClick={()=>setDrawer(false)}><aside className="drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">ADD TO THE WALL</span><h3>Save a little piece<br/>of your story.</h3></div><button className="iconbtn" onClick={()=>setDrawer(false)}><X/></button></div><textarea value={draft} onChange={e=>setDraft(e.target.value)} maxLength={150} placeholder="That one night, that one friend, that one unforgettable moment…"/><div className="char-count">{draft.length}/150</div><button className="primary full" onClick={()=>{addMemory(draft);setDrawer(false);}} disabled={!draft.trim()}>PIN THIS MEMORY ✦</button><p className="drawer-note">Your notes stay in this browser on this device. Nothing is uploaded.</p></aside></div>}
    <footer><span>YAAD / 2027</span><span>AN INTERACTIVE TIME CAPSULE</span><span>INDIA ✦</span></footer>
  </main>;
}