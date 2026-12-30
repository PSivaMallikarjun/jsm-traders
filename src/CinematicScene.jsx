import {useEffect,useState} from 'react';
import {PARTS,money} from './millingData';
import MillScene from './MillScene';

const cells={0:[0,0],1:[1,0],2:[0,1],3:[1,1],5:[0,2],6:[1,2]};
const geometry=[{center:[66.4,43.4],crop:[18.8,41.9],pins:[[45,15],[65,26],[58,40],[89,43],[73,54],[25,72],[80,67]]},{center:[65.6,42],crop:[55.8,40.4],pins:[[45,13],[65,24],[58,39],[89,42],[73,52],[25,72],[78,66]]},{center:[58.8,43],crop:[90.7,41.6],pins:[[50,13],[63,26],[50,40],[82,43],[62,53],[22,73],[74,67]]}];
function Particles({count=45,paused}) {
 return <div className={'particle-stream '+(paused?'still':'')} aria-hidden="true">{Array.from({length:count},(_,i)=><i key={i} style={{'--x':((i*43)%100)+'%','--delay':(-((i*17)%100)/35)+'s','--duration':(.7+(i%8)*.13)+'s','--size':(2+(i%4))+'px','--drift':((i%9)-4)*3+'px'}}/>)}</div>;
}
function Rotor({paused,position}) {return <div className={'rotor-window '+(paused?'still':'')} aria-hidden="true" style={{left:position.center[0]+'%',top:position.center[1]+'%'}}><div className="rotor-core" style={{backgroundPosition:position.crop[0]+'% '+position.crop[1]+'%'}}/></div>}
function useAsset(url){const [ready,setReady]=useState(false);useEffect(()=>{const img=new Image();img.onload=()=>setReady(true);img.onerror=()=>setReady(false);img.src=url;return()=>{img.onload=null;img.onerror=null;};},[url]);return ready;}
export default function CinematicScene({step,product,variety,kg,amount,payment,fineness,paused}){
 const [pin,setPin]=useState(0);
 const photos=useAsset('/images/milling-scenes.webp'), cutaways=useAsset('/images/mill-cutaways.webp');
 const cut=step===4, index=['atta','turmeric','mirchi'].indexOf(product.id);
 const spice=useAsset('/images/spice-scenes.webp');
 const spiceStage=product.id!=='atta'&&(step===3||step===5)&&spice;
 const pos=cells[step] || [1,1];
 const ready=cut?cutaways:photos;
 // Network or image failure retains the original accessible illustration.
 if(!ready) return <div className="scene-fallback"><MillScene step={[0,0,1,2,3,5,6][step]} product={product} variety={variety} kg={kg} amount={amount} payment={payment} fineness={fineness} playing={!paused}/>{cut&&<div className="part-grid">{PARTS.map((part,i)=><button type="button" key={part.name} aria-pressed={pin===i} onClick={()=>setPin(i)}>{i+1} {part.name}</button>)}<p>{PARTS[pin].desc}</p></div>}</div>;
 return cut?<div className="cutaway-layout">
   <div className="technical-photo" key={product.id} style={{'--machine-position':index*50+'%'}}>
    <div className="machine-atlas" role="img" aria-label={'Conceptual cutaway of '+product.machine}/>
    <Rotor paused={paused} position={geometry[index]}/>
    {geometry[index].pins.map(([left,top],i)=><button key={i} className={'part-pin '+(i===pin?'selected':'')} style={{left:left+'%',top:top+'%'}} aria-label={(i+1)+'. '+PARTS[i].name} aria-pressed={i===pin} onClick={()=>setPin(i)}>{i+1}</button>)}
   </div>
   <aside className="technical-panel"><span className="tech-kicker">INTERACTIVE CUTAWAY · {product.title.toUpperCase()}</span><h3>{PARTS[pin].name}</h3><p>{PARTS[pin].desc}</p><ol>{PARTS.map((part,i)=><li key={part.name}><button type="button" className={i===pin?'selected':''} onClick={()=>setPin(i)} aria-pressed={i===pin}><span>{i+1}</span>{part.name}</button></li>)}</ol><small>Conceptual engineering illustration — components and positions are not a verified manufacturer drawing.</small></aside>
 </div>:<div key={step+'-'+product.id} className={'cinematic-scene scene-'+step+(spiceStage?' spice-stage':'')+(paused?' still':'')}>
   <div className="scene-atlas" role="img" aria-label={['Customer arriving at the mill','Sack on a weighing scale','Receipt at the counter','Grain being poured into a hopper','','Powder collecting in the drum','Packed sacks at the counter'][step]} style={{'--scene-x':spiceStage?(product.id==='turmeric'?'0%':'100%'):pos[0]*100+'%','--scene-y':spiceStage?(step===3?'0%':'100%'):pos[1]*50+'%'}}/>
   {step===1&&<div className="scale-display"><small>DIGITAL SCALE</small><strong key={kg}>{kg.toFixed(2)} <em>kg</em></strong><span>{money(amount)} milling charge</span></div>}
   {step===2&&<div className="receipt-overlay"><span>COUNTER PREVIEW</span><strong>{money(amount)}</strong><p>{kg} kg × {money(product.rate)}</p><span>{payment} · Not paid</span></div>}
   {(step===3||step===5)&&<Particles paused={paused}/>}
   {step===5&&<div className="output-label">{variety}<small>{fineness} grade · simulated visual</small></div>}
   {step===0&&<div className="arrival-light" aria-hidden="true"/>}{step===2&&<span className="receipt-check" aria-hidden="true">✓</span>}{step===6&&<div className="packed-cue"><span>✓</span> DEMO COMPLETE</div>}<span className="reconstruction">Illustrative workshop reconstruction</span>
 </div>;
}
