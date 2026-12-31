import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {PRODUCTS,STAGES,money} from './millingData';
import {LANGUAGES} from './Narration';

export const CHAPTER_SECONDS=8;
export const FILM_SECONDS=CHAPTER_SECONDS*7;
const shortTitles=['At the counter','Digital weighing','Receipt preview','Pour & feed','Inside the mill','Powder collection','Packing & handover'];
const overlayTitles=['Welcome to JSM','Every kilo counts','Clear pricing','From sack to hopper','Rotor · stator · sieve','Freshly ground','Ready to collect'];
const voiceByLang={
 'en-IN':(name)=>[
  'Welcome. Bring your clean, dry ingredients to J S M Traders.',
  'A twenty five kilogram batch of '+name+' is weighed digitally.',
  'Choose cash or U P I at the counter. No online payment.',
  'Prepared ingredients flow into the hopper, ready for milling.',
  'The rotor spins against the stator. The sieve grades the powder.',
  'Fresh '+name+' powder falls into a steel collection drum.',
  'Your batch is packed. Send a request to arrange collection or delivery.'
 ],
 'te-IN':(name)=>[
  'జే ఎస్ ఎం ట్రేడర్స్‌కు స్వాగతం. శుభ్రమైన, పొడి పదార్థాలు తీసుకురండి.',
  'ఇరవై ఐదు కిలోల '+name+' సంచిని డిజిటల్ త్రాసుపై తూస్తారు.',
  'కౌంటర్‌లో నగదు లేదా యూపీఐ ఎంచుకోండి. ఆన్‌లైన్ చెల్లింపు లేదు.',
  'సిద్ధం చేసిన పదార్థాలను హాపర్‌లో పోస్తారు.',
  'రోటర్ తిరుగుతుంది. స్టేటర్, జల్లెడ పొడిని మెత్తగా చేస్తాయి.',
  'తాజా '+name+' పొడి స్టీల్ డ్రమ్‌లో చేరుతుంది.',
  'పొడిని ప్యాక్ చేస్తాం. తీసుకెళ్లడానికి లేదా డెలివరీ కోసం అడగండి.'
 ],
 'hi-IN':(name)=>[
  'जे एस एम ट्रेडर्स में स्वागत है। साफ और सूखी सामग्री लाएँ।',
  'पच्चीस किलो '+name+' को डिजिटल तराजू पर तौला जाता है।',
  'काउंटर पर नकद या यूपीआई चुनें। ऑनलाइन भुगतान नहीं होता।',
  'तैयार सामग्री हॉपर में डाली जाती है।',
  'रोटर स्टेटर के साथ घूमता है। छलनी बारीकी तय करती है।',
  'ताजा '+name+' पाउडर स्टील ड्रम में इकट्ठा होता है।',
  'पाउडर पैक करते हैं। दुकान से लेने या डिलीवरी का अनुरोध करें।'
 ]
};
export function filmCaption(lang,product,index){
 const names=product.id==='atta'?['flour','పిండి','आटा']:product.id==='turmeric'?['turmeric','పసుపు','हल्दी']:['chilli','మిరప','मिर्च'];
 return voiceByLang[lang](names[lang==='en-IN'?0:lang==='te-IN'?1:2])[index];
}
export const chapterForTime=t=>Math.max(0,Math.min(6,Math.floor(t/CHAPTER_SECONDS)));
// A continuous one-way yaw spans each chapter boundary: the reverse face
// conceals the scene change at 180°, then the new front returns at 360°.
export function horizontalTurn(seconds,{firstPass=true,skipEntrance=false}={}){
 const stage=chapterForTime(seconds),phase=seconds-stage*CHAPTER_SECONDS;
 const ease=n=>{const p=Math.max(0,Math.min(1,n));return 360*p*p*(3-2*p);};
 if(phase>=6.8)return ease((phase-6.8)/2.4);
 if(phase<1.2&&!skipEntrance&&(stage>0||!firstPass))return ease((phase+1.2)/2.4);
 return 0;
}
function useOnScreen(ref){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
   if(typeof IntersectionObserver==='undefined'){return;}
   const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15});
   if(ref.current)observer.observe(ref.current);
   return()=>observer.disconnect();
 },[ref]);
 return visible;
}
function useReducedMotion(){
 const [reduced,setReduced]=useState(()=>typeof window!=='undefined'&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{const m=window.matchMedia?.('(prefers-reduced-motion: reduce)');if(!m)return;const onChange=()=>setReduced(m.matches);m.addEventListener?.('change',onChange);return()=>m.removeEventListener?.('change',onChange);},[]);
 return reduced;
}
function setPlaying(video,play){if(!video)return;if(play){const p=video.play();p?.catch(()=>{});}else if(!video.paused)video.pause();}
function FilmOverlay({stage,product,time,compact=false}){
 const local=(time-stage*CHAPTER_SECONDS)/CHAPTER_SECONDS;
 return <div className={'film-overlays'+(compact?' compact':'')} aria-hidden="true">
  <div key={stage+'-label'} className="film-scene-label"><span className="film-live-point"/>{String(stage+1).padStart(2,'0')} / 07 · {shortTitles[stage]}</div>
  {stage===1&&<div className="film-glass film-scale"><small>DIGITAL WEIGHT · DEMO</small><strong>{(25*Math.min(1,local*4)).toFixed(2)} <em>kg</em></strong><span>{money(25*product.rate)} milling charge</span></div>}
  {stage===2&&<div className="film-glass film-receipt"><span>Receipt preview</span><strong>{money(25*product.rate)}</strong><small>25 kg × {money(product.rate)}/kg</small><small>UPI or cash · no payment taken</small></div>}
  {stage===3&&<div className="film-glass film-callout"><i/>Stainless-steel hopper<small>Gravity-fed ingredient flow</small></div>}
  {stage===4&&<div className="film-glass film-callout"><i/>Grinding chamber<small>Conceptual rotating rotor</small></div>}
  {stage===5&&<div className="film-glass film-callout"><i/>{product.options[0]}<small>Powder collected in steel drum</small></div>}
  {stage===6&&<div className="film-glass film-packed"><span>✓</span><div><strong>Ready for collection</strong><small>Illustrative packing step</small></div></div>}
  <div key={stage+'-title'} className="film-title-strip"><span>{product.title} milling</span><strong>{overlayTitles[stage]}</strong></div>
 </div>
}
// Each animated screen is an illustrative preview, not an order or payment.
export const HERO_PREVIEW=[
 {question:'What are we milling?',detail:'Choose your ingredient',choices:['Select product','Clean & dry','Ready to mill'],status:'Batch selected'},
 {question:'How much is in your sack?',detail:'Digital scale · 25 kg example',choices:['10 kg','25 kg','50 kg'],status:'Weight recorded'},
 {question:'Confirm your milling charge',detail:'Display-only receipt preview',choices:['UPI','Cash'],status:'Receipt preview'},
 {question:'Ready for the hopper?',detail:'Clean ingredients feed into the mill',choices:['Dust-free','Stone-free','Sun-dried'],status:'Feeding ingredients'},
 {question:'Inside your mill',detail:'Grinding & sieve grading',choices:['Fine','Medium','Coarse'],status:'Grinding in progress'},
 {question:'Fresh powder is collecting',detail:'Through the dust sleeve into the drum',choices:['Collect','Check texture'],status:'Powder collected'},
 {question:'Your batch is ready!',detail:'Arrange collection or request delivery',choices:['Collect at shop','Request delivery'],status:'Packing complete'}
];
// The pointer is a non-interactive illustration. It follows the film clock,
// so seeking, looping and pausing also control the demonstration clicks.
export function previewCursorPose(seconds,points){
 const t=Math.max(0,Math.min(8,seconds));
 const ease=n=>n*n*(3-2*n);
 const move=(a,b,p)=>({x:a.x+(b.x-a.x)*ease(p),y:a.y+(b.y-a.y)*ease(p)});
 const between=(a,b)=>t>=a&&t<=b;
 const point=t<.65?points.start:t<1.95?move(points.start,points.choice,(t-.65)/1.3):t<3.4?points.choice:t<4.8?move(points.choice,points.next,(t-3.4)/1.4):points.next;
 const click=between(2,2.48)?(t-2)/.48:between(5,5.48)?(t-5)/.48:null;
 return {...point,click,pressed:between(2,2.17)||between(5,5.17),selected:t>=2,continued:t>=5};
}
function PreviewQuestion({product,stage,preview,choices,phase,reduced}){
 const panel=useRef(null),chosen=useRef(null),next=useRef(null);
 const [points,setPoints]=useState({start:{x:100,y:45},choice:{x:60,y:120},next:{x:50,y:215}});
 const selectedIndex=stage===1?1:0;
 useLayoutEffect(()=>{
  const el=panel.current,a=chosen.current,b=next.current;
  if(!el||!a||!b)return;
  const update=()=>setPoints({start:{x:Math.max(24,el.clientWidth*.72),y:44},choice:{x:a.offsetLeft+a.offsetWidth*.49,y:a.offsetTop+a.offsetHeight*.5},next:{x:b.offsetLeft+b.offsetWidth*.78,y:b.offsetTop+b.offsetHeight*.5}});
  update();
  if(typeof ResizeObserver==='undefined')return;
  const observer=new ResizeObserver(update);observer.observe(el);observer.observe(a);observer.observe(b);
  return()=>observer.disconnect();
 },[stage,product.id]);
 const pose=previewCursorPose(phase,points);
 return <div className="orbit-question" ref={panel} aria-hidden="true">
  <div className="orbit-question-kicker">{product.title} milling</div>
  <h3>{preview.question.split(" ").map((word,i)=><span key={i} style={{"--word-delay":(i*.12)+"s"}}>{word}{" "}</span>)}</h3>
  <p>{preview.detail}</p>
  <div className="orbit-options">{choices.map((c,i)=><div key={c} ref={i===selectedIndex?chosen:null} className={'orbit-choice '+(i===selectedIndex&&(pose.selected||reduced)?'selected demo-selected':'')}><span>{String.fromCharCode(65+i)}</span>{c}{i===selectedIndex&&(pose.selected||reduced)&&<b>✓</b>}</div>)}</div>
  <div ref={next} className={'orbit-next'+(pose.continued?' demo-continued':'')}>{stage===6?'Ready to request':'Continue'} <span>→</span></div>
  {!reduced&&<div className="orbit-demo-cursor" data-testid="demo-cursor" style={{transform:'translate3d('+pose.x+'px,'+pose.y+'px,0)'}}><i className="orbit-cursor-ripple" style={{opacity:pose.click===null?0:1-pose.click,transform:'translate(-50%,-50%) scale('+(pose.click===null?.2:.2+pose.click*1.7)+')'}}/><span className={'orbit-cursor-arrow'+(pose.pressed?' pressed':'')}/></div>}
 </div>
}
export function HeroFilm({product}){
 const video=useRef(null),holder=useRef(null),rotor=useRef(null);
 const priorTime=useRef(0),looped=useRef(false),skipEntrance=useRef(null);
 const visible=useOnScreen(holder),reduced=useReducedMotion();
 const [time,setTime]=useState(0),[stopped,setStopped]=useState(false),[failed,setFailed]=useState(false),[heroPlaying,setHeroPlaying]=useState(false);
 const stage=chapterForTime(time),preview=HERO_PREVIEW[stage];
 useLayoutEffect(()=>{setTime(0);setFailed(false);priorTime.current=0;looped.current=false;skipEntrance.current=null;rotor.current?.style.setProperty('--turn-angle','0deg');},[product.id]);
 useEffect(()=>{
  if(reduced||failed){rotor.current?.style.setProperty('--turn-angle','0deg');return;}
  if(!heroPlaying)return;
  let frame;
  const draw=()=>{
   const t=video.current?.currentTime||0,chapter=chapterForTime(t);
   if(priorTime.current>53&&t<2)looped.current=true;
   priorTime.current=t;
   if(skipEntrance.current!==null&&(chapter!==skipEntrance.current||t-chapter*CHAPTER_SECONDS>=1.2))skipEntrance.current=null;
   const angle=horizontalTurn(t,{firstPass:!looped.current,skipEntrance:skipEntrance.current===chapter});
   rotor.current?.style.setProperty('--turn-angle',angle+'deg');
   frame=requestAnimationFrame(draw);
  };
  draw();return()=>cancelAnimationFrame(frame);
 },[heroPlaying,reduced,failed,product.id]);
 useEffect(()=>{setPlaying(video.current,visible&&!stopped&&!reduced&&!failed);},[visible,stopped,reduced,failed,product.id]);
 function goTo(i){const t=i*CHAPTER_SECONDS;skipEntrance.current=i;priorTime.current=t;rotor.current?.style.setProperty('--turn-angle','0deg');setTime(t);if(video.current){video.current.currentTime=t;if(!reduced&&!stopped&&visible)setPlaying(video.current,true);}}
 const loadingStage=time-stage*CHAPTER_SECONDS>=6.8?(stage+1)%STAGES.length:stage;
 const choices=stage===0?[product.title,'Clean & dry','Ready to mill']:preview.choices;
 return <div className={'booking-orbit'+(heroPlaying?' is-playing':'')} ref={holder} aria-label="Animated booking preview">
   <div className="orbit-halo" aria-hidden="true"/>
   <div className="orbit-ring" aria-hidden="true"/>
   <div className="orbit-light-field" aria-hidden="true"><i/><i/><i/></div>
   <div className="orbit-status orbit-glass" aria-hidden="true">
    <div className="orbit-panel-head"><span className="orbit-dot"/><small> milling progress</small><span>{String(stage+1).padStart(2,'0')}/07</span></div>
    <div key={stage} className="orbit-status-content"><strong>{preview.status}</strong><p>{STAGES[stage].marker}</p></div>
    <div className="orbit-mini-track">{STAGES.map((s,i)=><span key={s.short} className={i<=stage?'filled':''}/>)}</div>
   </div>
   <div className="orbit-rotor" ref={rotor} data-testid="horizontal-rotor">
   <div className="orbit-board">
    <div className="orbit-board-head"><span className="orbit-brand">JSM <b>Traders</b></span><span>PREVIEW · {String(stage+1).padStart(2,'0')}/07</span></div>
    <div className="orbit-board-body">
     <div className="orbit-machine">
      {!failed?<video key={product.id} ref={video} muted playsInline loop preload="metadata" src={'/images/film-'+product.id+'.mp4'} onTimeUpdate={e=>setTime(e.currentTarget.currentTime)} onPlay={()=>setHeroPlaying(true)} onPause={()=>setHeroPlaying(false)} onError={()=>setFailed(true)} poster={'/images/'+product.photo} aria-label={'Animated '+product.title+' milling film'}/>:<img src={'/images/'+product.photo} alt={product.machine}/>}
      <div className="orbit-machine-tag" key={stage}><span className="orbit-dot"/>{STAGES[stage].short} · {product.title}</div>
     </div>
     <PreviewQuestion key={product.id+'-'+stage} product={product} stage={stage} preview={preview} choices={choices} phase={time-stage*CHAPTER_SECONDS} reduced={reduced}/>
    </div>
    <div className="orbit-board-progress"><span style={{width:Math.min(100,time/FILM_SECONDS*100)+'%'}}/></div>
   </div>
   <div className="orbit-board-back" aria-hidden="true" data-testid="turn-loading">
    <div className="orbit-back-brand">JSM <b>Traders</b></div>
    <div className="orbit-loading">
     <div className="orbit-load-symbol"><i/><i/><i/></div>
     <small>{product.title} · {String(loadingStage+1).padStart(2,'0')}/07</small>
     <strong>Preparing {STAGES[loadingStage].short.toLowerCase()}</strong>
     <div className="orbit-skeleton"><i/><i/><i/></div>
    </div>
    <div className="orbit-back-track"><i/></div>
   </div>
   </div>
   <div className="orbit-receipt orbit-glass" aria-hidden="true">
    <div className="orbit-panel-head"><span className="orbit-dot"/><small>{stage===6?'Batch summary':'Milling estimate'}</small><span>{product.native}</span></div>
    <div className="orbit-receipt-value"><strong key={product.id}>{money(25*product.rate)}</strong><span>25 kg<br/>{money(product.rate)}/kg</span></div>
    <div className="orbit-receipt-row"><span>{product.title} · milling only</span><i>{stage===6?'✓ Packed':'Preview'}</i></div>
   </div>
   <div className="orbit-controls">
    <div role="group" aria-label="Preview scene">{STAGES.map((s,i)=><button type="button" key={s.short} aria-label={'Preview '+s.short} aria-pressed={stage===i} onClick={()=>goTo(i)} title={s.short}><span/></button>)}</div>
    <button className="orbit-play" type="button" aria-label={heroPlaying?'Pause hero film':'Play hero film'} disabled={failed} onClick={()=>{setStopped(heroPlaying);setPlaying(video.current,!heroPlaying);}}>{heroPlaying?'Ⅱ':'▶'}</button>
    <a href="#experience">Start your own batch ↗</a>
   </div>
 </div>
}
export default function MillingFilm({product,onProduct}){
 const container=useRef(null),video=useRef(null);
 const visible=useOnScreen(container),reduced=useReducedMotion();
 const [time,setTime]=useState(0),[playing,setIsPlaying]=useState(false),[userPaused,setUserPaused]=useState(false),[failed,setFailed]=useState(false);
 const [language,setLanguage]=useState('te-IN'),[voice,setVoice]=useState(false),[voiceStatus,setVoiceStatus]=useState('');
 const [duration,setDuration]=useState(FILM_SECONDS);
 const chapter=chapterForTime(time),caption=filmCaption(language,product,chapter);
 const speechAvailable=typeof window!=='undefined'&&'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
 useEffect(()=>{setTime(0);setDuration(FILM_SECONDS);setFailed(false);setVoiceStatus('');},[product.id]);
 useEffect(()=>{setPlaying(video.current,visible&&!userPaused&&!reduced&&!failed);},[visible,userPaused,reduced,failed,product.id]);
 // Spoken lines begin at each chapter boundary. The video itself is silent.
 useEffect(()=>{
  if(!speechAvailable||!voice||!playing||!visible)return;
  const synth=window.speechSynthesis;
  const match=synth.getVoices().find(v=>v.lang.toLowerCase()===language.toLowerCase())||synth.getVoices().find(v=>v.lang.toLowerCase().startsWith(language.slice(0,2)));
  if(!match){setVoiceStatus('This device has no matching voice. Captions remain available.');return;}
  let active=true;
  synth.cancel();
  const line=new SpeechSynthesisUtterance(caption);line.voice=match;line.lang=language;line.rate=1.05;
  line.onstart=()=>{if(active)setVoiceStatus('Narration on');};
  line.onerror=()=>{if(active)setVoiceStatus('Voice playback unavailable. Read the caption.');};
  synth.speak(line);
  return()=>{active=false;synth.cancel();};
 },[speechAvailable,voice,playing,visible,language,caption]);
 function seek(t){const next=Math.max(0,Math.min(duration-.05,t));if(video.current){video.current.currentTime=next;setTime(next);}}
 function toggle(){if(!video.current)return;if(video.current.paused){setUserPaused(false);setPlaying(video.current,true);}else{setUserPaused(true);video.current.pause();}}
 function selectChapter(i){seek(i*CHAPTER_SECONDS);if(!reduced){setUserPaused(false);setPlaying(video.current,true);}}
 return <section id="film" className="motion-section" ref={container}>
  <div className="wrap">
   <div className="motion-heading"><h2>Watch your ingredients transform.</h2><p>A continuous, seven-chapter motion-graphics tour. Choose your mill, then watch the journey from arrival to packing.</p></div>
   <div className="film-product-tabs" role="group" aria-label="Choose film product">{PRODUCTS.map(p=><button type="button" key={p.id} aria-pressed={product.id===p.id} onClick={()=>onProduct(p.id)}><span className={'product-swatch '+p.id}/>{p.title}<small>{money(p.rate)}/kg</small></button>)}</div>
   <div className="film-theatre">
    <div className="film-viewport">
     {!failed?<video key={product.id} ref={video} muted playsInline preload="metadata" src={'/images/film-'+product.id+'.mp4'} poster="/images/shop-front.webp" onTimeUpdate={e=>setTime(e.currentTarget.currentTime)} onLoadedMetadata={e=>setDuration(e.currentTarget.duration||FILM_SECONDS)} onPlay={()=>setIsPlaying(true)} onPause={()=>setIsPlaying(false)} onEnded={()=>{setIsPlaying(false);setUserPaused(true);}} onError={()=>setFailed(true)} aria-label={'Continuous '+product.title+' milling motion graphics'}/>:<div className="film-image-fallback"><p>Film unavailable. Use the interactive booking tour below.</p></div>}
     <FilmOverlay stage={chapter} product={product} time={time}/>
     <div className="film-caption" lang={language}>{caption}</div>
    </div>
    <div className="film-transport">
     <button type="button" disabled={failed} onClick={toggle} className="film-play" aria-label={playing?'Pause milling film':'Play milling film'}>{playing?'Ⅱ':'▶'}</button>
     <span className="film-clock">0:{String(Math.floor(time)).padStart(2,'0')} / 0:56</span>
     <input type="range" min="0" max={Math.max(.1,duration-.05)} step=".1" value={Math.min(time,duration-.05)} aria-label="Seek milling film" onChange={e=>seek(Number(e.target.value))} disabled={failed}/>
     <button className="film-restart" type="button" onClick={()=>{seek(0);setUserPaused(false);setPlaying(video.current,true);}} disabled={failed}>↻ Replay</button>
    </div>
    <div className="film-chapters" role="group" aria-label="Film chapters">{STAGES.map((s,i)=><button key={s.short} type="button" aria-pressed={chapter===i} onClick={()=>selectChapter(i)} disabled={failed}><span>{String(i+1).padStart(2,'0')}</span>{s.short}</button>)}</div>
    <div className="film-narration"><div role="group" aria-label="Film narration language">{LANGUAGES.map(l=><button type="button" key={l.id} aria-pressed={language===l.id} onClick={()=>{setLanguage(l.id);setVoiceStatus('');}}>{l.label}</button>)}</div><button type="button" className="film-voice" aria-pressed={voice} disabled={!speechAvailable||failed} onClick={()=>{setVoice(v=>!v);setVoiceStatus('');}}>{voice?'■ Stop narration':'♪ Enable voice-over'}</button><span aria-live="polite">{voiceStatus||'Captions included · device speech voices'}</span></div>
   </div>
   <p className="film-disclosure">Illustrative motion graphics based on JSM’s workshop photographs. Not live footage or a verified manufacturing drawing.</p>
   <a href="#experience" className="film-book-link">Try the interactive booking <span aria-hidden="true">↗</span></a>
  </div>
 </section>
}
