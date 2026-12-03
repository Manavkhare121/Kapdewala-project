import React from 'react'
import {createRoot} from 'react-dom/client'
import {motion,useReducedMotion} from 'framer-motion'
import {FaWhatsapp,FaInstagram,FaGoogle} from 'react-icons/fa'
import creditLogo from './adverse-creation.svg'
import './style.css'

const destinations=[
  ['WhatsApp',FaWhatsapp,import.meta.env.VITE_WHATSAPP_URL || 'https://wa.me/917400812437'],
  ['Instagram',FaInstagram,import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/kapdewala_minal?dmpr=MXY3czdoeG54ZGNnZQ%3D%3D&utm_source=qr'],
  ['Google',FaGoogle,import.meta.env.VITE_GOOGLE_URL || 'https://search.google.com/local/writereview?placeid=ChIJOYL4YwBpfDkRkYdajNE07WM']
]
function Wordmark({still}){
 return <motion.h1 className="brand" initial={still?false:{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:1.3}}>
 <svg viewBox="0 0 500 60" role="img" aria-label="Kapdewala" fill="currentColor">
 <defs><path id="letter-a" d="M0 60 22 0h8l23 60H41L26 18 12 60z"/></defs>
 <path d="M0 0h11v26L34 0h14L22 30l27 30H34L11 34 0 60z"/><use href="#letter-a" x="48"/>
 <path d="M105 0h26c26 0 26 35 0 35h-14v25h-12V24h26c11 0 11-13 0-13h-26zM156 0h19c41 0 41 60 0 60h-19V34h12v15h8c24 0 24-38 0-38h-8v12h-12zM212 0h43v11h-31v13h26v11h-26v14h31v11h-43zM259 0h12l10 39 12-39h10l12 39 10-39h12l-18 60h-9l-12-39-13 39h-9z"/>
 <use href="#letter-a" x="338"/><path d="M396 0h12v37h-12zm0 49h40v11h-40z"/><use href="#letter-a" x="444"/></svg></motion.h1>
}
const ridges = [
  ['#dea064','#f5d1a2','M20 1290 Q110 1331 166 1312 T287 1269 Q296 1262 306 1268 Q358 1298 424 1316 L622 1320 Q699 1272 743 1247 Q751 1242 760 1247 Q800 1266 835 1277 T1004 1310'],
  ['#c47e42','#efbf89','M20 1358 Q128 1341 224 1352 T411 1318 Q472 1296 533 1266 Q563 1256 593 1243 Q599 1240 605 1242 Q636 1257 682 1277 T778 1314 Q888 1347 1004 1332'],
  ['#aa672f','#e5ab74','M20 1360 Q165 1346 296 1361 T393 1373 Q439 1365 455 1361 T510 1369 Q519 1371 540 1359 Q585 1346 626 1320 Q650 1305 669 1315 T724 1332 Q780 1345 844 1331 T1004 1298']
]
const valley = 'M20 1316 Q75 1320 130 1346 T231 1379 Q302 1387 354 1420 T446 1458 Q488 1468 517 1478 Q577 1460 620 1445 T716 1410 Q766 1385 826 1361 T931 1297 L1004 1271'
const pines = [[92,1340,296],[209,1385,174],[282,1407,106],[320,1418,74],[370,1442,83],[401,1451,47],[450,1466,34],[474,1472,23],[489,1475,16],[560,1469,36],[587,1460,23],[614,1454,40],[661,1436,49],[700,1422,64],[758,1397,123],[832,1367,174],[936,1314,324]]
function MountainLayers({still}){
 const layerProps = i => ({
   className:'ridge', viewBox:'24 982 976 530', preserveAspectRatio:'none',
   initial:still?false:{opacity:0,scale:.94,y:12+i*6},
   animate:{opacity:1,scale:1,y:0},
   transition:{duration:2.2,delay:i*.14,ease:[.2,.7,.22,1]}
 })
 return <>{ridges.map(([top,bottom,path],i)=><motion.svg key={top} {...layerProps(i)}>
   <defs><linearGradient id={'slope'+i} x2="0%" y2="100%"><stop stopColor={top}/><stop offset=".85" stopColor={bottom}/></linearGradient></defs>
   <path fill={'url(#slope'+i+')'} d={path+' V1514 H20Z'}/>
 </motion.svg>)}
 <motion.svg {...layerProps(3)} fill="#482409">
   <defs><g id="fir"><path d="M0 -100 Q-1 -98 -1 -91 L-2 0H2L1 -91Z"/>
   {Array.from({length:16},(_,i)=><path key={i} transform={'translate(0 '+(-96+i*5.75)+') scale('+(.07+i*.065)+')'} d="M0 -3 Q-3 4 -7 3 Q-7 5 -5 6 Q-10 9 -14 6 Q-13 10 -11 11 Q-17 13 -21 10 Q-20 15 -15 16 L-17 17 Q-12 20 -7 16 Q-7 18 -4 17 L0 14 Q5 21 9 17 Q16 19 20 13 Q16 14 14 12 Q20 12 22 7 Q17 9 12 8 Q14 6 13 5 Q6 8 0 -3Z"/>)}</g></defs>
   <path d={valley+' V1514 H20Z'}/>
   {pines.map(([x,y,h])=><use key={x} href="#fir" transform={'translate('+x+' '+y+') scale('+h/100+')'}/>)}
 </motion.svg></>
}
function Landscape({still}){
 return <div className="scene absolute inset-0 overflow-hidden" aria-hidden="true"><div className="sun"/><MountainLayers still={still}/>
 {[0,1,2,3].map(n=><div className="flight" key={n} style={{top:(23+n*2.2)+'%',animationDelay:(-39+n*1.4)+'s'}}><svg viewBox="0 0 44 19" width={26-n*3}><path fill="#53351e" d="M0 10Q9 3 21 11 29 0 44 1 33 5 25 17l-5 1Q12 10 0 10"/></svg></div>)}</div>
}
function SocialLinks({still}){
 return <div className="links"><nav aria-label="Connect with Kapdewala" className="social-rows flex flex-col">{destinations.map(([label,Icon,url],i)=><motion.a key={label} href={url} target="_blank" rel="noopener noreferrer" initial={still?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.3+i*.16,duration:.7}}><Icon aria-hidden="true"/>{label}</motion.a>)}</nav></div>
}
function App(){const still=useReducedMotion();return <main className="relative isolate grid place-items-center overflow-hidden"><Landscape still={still}/><Wordmark still={still}/><SocialLinks still={still}/><div className="grain" aria-hidden="true"/><a className="credit-logo" href="https://www.adversecreation.in/" target="_blank" rel="noopener noreferrer"><img src={creditLogo} alt="Adverse Creation"/></a></main>}
createRoot(document.getElementById('root')).render(<App/>)






