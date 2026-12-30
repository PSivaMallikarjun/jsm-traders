import {useEffect,useState} from 'react';
import CinematicScene from './CinematicScene';
import Narration from './Narration';
import useCamera from './useCamera';
import {PRODUCTS,CHECKLIST,STAGES,money,orderUrl} from './millingData';
import './App.css';

const GALLERY=[
 ['shop-front.webp','Our shop front'],
 ['steel-mill.webp','Stainless steel 3 HP mill'],
 ['red-green-mills.webp','Red and green milling units'],
 ['milling-at-shop.webp','At the flour mill'],
 ['shop-entrance.webp','Shop entrance']
];
const FINENESS=['Fine','Medium','Coarse'];

export default function JSMTraders(){
 const [selected,setSelected]=useState('atta');
 const product=PRODUCTS.find(p=>p.id===selected);
 const [variety,setVariety]=useState(PRODUCTS[0].options[0]);
 const [step,setStep]=useState(0),[furthest,setFurthest]=useState(0);
 const [name,setName]=useState(''),[phone,setPhone]=useState('');
 const [kg,setKg]=useState(25),[fineness,setFineness]=useState('Fine');
 const [checks,setChecks]=useState([false,false,false]);
 const [payment,setPayment]=useState('UPI'),[confirmed,setConfirmed]=useState(false);
 const [delivery,setDelivery]=useState('Collect at shop'),[address,setAddress]=useState('');
 const [rating,setRating]=useState(0),[feedback,setFeedback]=useState('');
 const [paused,setPaused]=useState(false),[error,setError]=useState(''),[link,setLink]=useState('');
 const camera=useCamera();const amount=kg*product.rate;
 const stage=STAGES[step];
 const ready=Boolean(name.trim())&&checks.every(Boolean)&&kg>0;
 const resetLater=()=>{setConfirmed(false);setFurthest(0);setStep(0);setLink('');setError('');};
 const changeProduct=id=>{const next=PRODUCTS.find(p=>p.id===id);setSelected(id);setVariety(next.options[0]);resetLater();};
 const editQty=value=>{setKg(value);setConfirmed(false);setFurthest(Math.min(furthest,2));setLink('');};
 const move=i=>{setStep(i);setFurthest(v=>Math.max(v,i));setError('');setPaused(false);};
 function advance(){
   if(step===0&&!ready){setError('Please enter your name, select a positive quantity, and confirm all three preparation checks.');return;}
   if(step===2&&!confirmed){setError('Please confirm the display-only receipt before continuing.');return;}
   if(step<6)move(step+1);
 }
 function submit(e){
   e.preventDefault();
   if(!ready||!confirmed||!phone.trim()||(delivery==='Request delivery'&&!address.trim())){setError('Complete the preparation, receipt and contact details to request an order.');return;}
   const url=orderUrl({name,phone,product:variety,quantity:kg,rate:product.rate,fineness,payment,delivery,address,feedback,rating});
   setLink(url);setError('');window.open(url,'_blank','noopener,noreferrer');
 }
 useEffect(()=>{document.title='JSM Traders | Grain to goodness';},[]);
 return <div className="jsm luxury" style={{'--accent':product.color,'--powder':product.powder,'--scenes':'url(/images/milling-scenes.webp)','--spice-scenes':'url(/images/spice-scenes.webp)','--cutaways':'url(/images/mill-cutaways.webp)','--shop-front':'url(/images/shop-front.webp)'}}>
  <header className="site-header"><a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">J</span><span>JSM Traders<small>YADADRI BHONGIR · TELANGANA</small></span></a><nav aria-label="Main navigation"><a href="#preparation">Before milling</a><a href="#gallery">Our shop</a><a className="nav-order" href="#experience">Start a booking ↗</a></nav></header>
  <main id="top">
   <section className="journey-hero">
    <div className="hero-background" aria-hidden="true"/>
    <div className="hero-content wrap">
      <p className="eyebrow">Your ingredients. Our craftsmanship.</p>
      <h1>From grain<br/>to <em>goodness.</em></h1>
      <p>Walk into our mill, follow your batch from the counter to the drum, and book your milling request.</p>
      <a className="button golden" href="#experience">Begin your milling journey <span aria-hidden="true">↓</span></a>
    </div>
    <div className="hero-strip wrap"><div><strong>Atta</strong><span>₹10 / kg</span></div><div><strong>Turmeric</strong><span>₹50 / kg</span></div><div><strong>Mirchi</strong><span>₹50 / kg</span></div></div>
   </section>
   <section id="preparation" className="preparation wrap">
    <div><p className="eyebrow">Before you visit</p><h2>Good powder starts<br/>with good ingredients.</h2><p>For a fine, clean grind, bring sorted and thoroughly dried grains, pulses, turmeric or chillies. We will check the condition at the counter.</p></div>
    <div className="prep-list">{CHECKLIST.map((item,i)=><article key={item.title}><span className="prep-no">0{i+1}</span><div><h3>{item.title}</h3><p>{item.desc}</p></div></article>)}</div>
   </section>
   <section className="journey" id="experience">
    <div className="wrap">
     <div className="journey-heading"><div><p className="eyebrow">Your milling journey</p><h2>Follow your batch.</h2></div><p>Choose a mill and complete the seven interactive stages.</p></div>
     <div className="service-picker" role="group" aria-label="Choose milling service">{PRODUCTS.map(p=><button type="button" key={p.id} onClick={()=>changeProduct(p.id)} aria-pressed={selected===p.id} className={selected===p.id?'chosen':''}><span className={'product-swatch '+p.id}/><span>{p.title}<small>{p.native}</small></span><strong>{money(p.rate)}<small>/ kg</small></strong></button>)}</div>
     <ol className="journey-progress" aria-label="Booking steps">{STAGES.map((s,i)=><li key={s.short}><button type="button" disabled={i>furthest} aria-current={i===step?'step':undefined} onClick={()=>move(i)} className={i===step?'current':i<step?'done':''}><span>{i<step?'✓':String(i+1).padStart(2,'0')}</span><b>{s.short}</b></button></li>)}</ol>
     <div className="journey-layout">
      <div className="visual-card">
       <div className="viewer-top"><span className="view-label"><span className={'status-dot '+(camera.status==='on'?'live':'')}/>{camera.status==='on'?'LIVE CAMERA GUIDE':'MILLING EXPERIENCE'} · {String(step+1).padStart(2,'0')}/07</span><button className="camera-button" type="button" onClick={camera.status==='off'?camera.start:camera.stop}>{camera.status==='on'?'Stop camera':camera.status==='loading'?'Cancel camera':'Use Camera'}</button></div>
       {camera.status==='on'?<div className="camera-view"><video className="camera-feed" ref={camera.video} playsInline muted autoPlay/><div className="ar-guide"><span className="corner tl"/><span className="corner tr"/><span className="corner bl"/><span className="corner br"/><div className="ar-target"><span/><strong>{stage.marker}</strong></div></div><div className="camera-note">Guide overlay only · not machine tracking</div></div>:<CinematicScene key={step} step={step} product={product} variety={variety} kg={Number(kg)||0} amount={amount} payment={payment} fineness={fineness} paused={paused}/>}
       <div className="visual-footer"><div><p className="eyebrow">{stage.short} · {product.title}</p><h3>{stage.title}</h3><p>{stage.desc}</p></div><button type="button" onClick={()=>setPaused(v=>!v)} aria-pressed={paused} className="motion-toggle">{paused?'▶ Motion':'Ⅱ Motion'}</button></div>
       <Narration step={step} product={product} kg={Number(kg)||0} payment={payment} fineness={fineness}/>
       {camera.error&&<p role="status" className="camera-error">{camera.error}</p>}
      </div>
      <div className="booking-card">
       <div className="booking-header"><span>STEP {step+1} / 7</span><strong>{money(amount)} <small>milling only</small></strong></div>
       {step===0&&<>
        <h3>Arrival & selection</h3><p className="muted">Tell us what you are bringing to the shop.</p>
        <label>Customer name<input value={name} onChange={e=>{setName(e.target.value);setLink('');}} placeholder="Your name" autoComplete="name"/></label>
        <label>Product<select value={variety} onChange={e=>{setVariety(e.target.value);resetLater();}}>{product.options.map(o=><option key={o}>{o}</option>)}</select></label>
        <fieldset><legend>Quantity (kg)</legend><div className="choices">{[10,25,50].map(n=><button type="button" key={n} aria-pressed={kg===n} onClick={()=>editQty(n)}>{n} kg</button>)}</div><input aria-label="Custom quantity in kg" type="number" min=".5" step=".5" value={kg} onChange={e=>editQty(Math.max(0,Number(e.target.value)||0))}/></fieldset>
        <div className="checklist"><strong>Before milling, please confirm:</strong>{CHECKLIST.map((c,i)=><label className="check-row" key={c.title}><input type="checkbox" checked={checks[i]} onChange={e=>{setChecks(v=>v.map((a,j)=>j===i?e.target.checked:a));setConfirmed(false);setFurthest(0);setLink('');}}/><span>{c.title}</span></label>)}</div>
       </>}
       {step===1&&<><h3>Digital weighing</h3><p className="muted">Choose the weight shown on your bag; the receipt updates instantly.</p><div className="weight-big">{kg.toFixed(2)} <span>kg</span></div><div className="choices">{[10,25,50].map(n=><button key={n} type="button" aria-pressed={kg===n} onClick={()=>editQty(n)}>{n} kg</button>)}</div><label>Custom weight (kg)<input type="number" min=".5" step=".5" value={kg} onChange={e=>editQty(Math.max(0,Number(e.target.value)||0))}/></label><div className="charge-row"><span>{kg} kg × {money(product.rate)}/kg</span><strong>{money(amount)}</strong></div></>}
       {step===2&&<><h3>Counter confirmation</h3><p className="muted">Preview the receipt and select your preferred payment method.</p><div className="paper-receipt"><strong>JSM TRADERS</strong><span>{name} · {variety}</span><div><span>{kg} kg × {money(product.rate)}</span><b>{money(amount)}</b></div><hr/><span>Payment method: {payment}</span><small>DISPLAY ONLY · NO PAYMENT TAKEN</small></div><div className="choices">{['UPI','Cash'].map(p=><button type="button" key={p} aria-pressed={payment===p} onClick={()=>{setPayment(p);setConfirmed(false);setFurthest(2);setLink('');}}>{p}</button>)}</div><button type="button" className={'confirm-btn '+(confirmed?'checked':'')} onClick={()=>{setConfirmed(true);setError('');}}>{confirmed?'✓ Receipt confirmed':'Confirm demo receipt'}</button></>}
       {step===3&&<><h3>Pour & feed</h3><p className="muted">Our operator handles your prepared {product.input}. Please keep hands away from running equipment.</p><fieldset><legend>Choose fineness</legend><div className="choices">{FINENESS.map(f=><button type="button" key={f} aria-pressed={fineness===f} onClick={()=>{setFineness(f);setLink('');}}>{f}</button>)}</div></fieldset><div className="info-note">Actual screen grade and texture are confirmed by the mill operator.</div></>}
       {step===4&&<><h3>Master cutaway</h3><p className="muted">Tap pins 1–7 on the machine or select a component in the adjacent engineering panel.</p><div className="current-machine"><img src={'/images/'+product.photo} alt="Actual shop milling equipment"/><span>Actual JSM equipment<br/><b>{product.title} mill</b></span></div><div className="info-note">Never open the chamber, touch blades, or remove guards while a mill is operating. This sectional illustration is educational.</div></>}
       {step===5&&<><h3>Output & collection</h3><p className="muted">Fresh {variety.toLowerCase()} collects under the dust sleeve, ready to pack.</p><div className="output-summary"><span>Input batch</span><strong>{kg} kg</strong><span>Selected texture</span><strong>{fineness}</strong><span>Milling charge</span><strong>{money(amount)}</strong></div><small className="muted">Actual output weight may vary by ingredient and handling.</small></>}
       {step===6&&<form onSubmit={submit} className="finish-form"><h3>Complete your request</h3><div className="output-summary"><span>{name} · {variety}</span><strong>{kg} kg</strong><span>Milling amount</span><strong>{money(amount)}</strong></div><label>Mobile phone<input required type="tel" autoComplete="tel" pattern="[+]?[0-9 ()-]{10,16}" value={phone} onChange={e=>{setPhone(e.target.value);setLink('');}} placeholder="Enter mobile number"/></label><fieldset><legend>How will you receive it?</legend><div className="choices">{['Collect at shop','Request delivery'].map(d=><button key={d} type="button" aria-pressed={delivery===d} onClick={()=>{setDelivery(d);setLink('');}}>{d}</button>)}</div></fieldset>{delivery==='Request delivery'&&<label>Delivery address / preferred time<textarea required value={address} onChange={e=>{setAddress(e.target.value);setLink('');}} placeholder="Address and preferred time"/><small>Delivery availability, timing and charges must be confirmed by the shop.</small></label>}<fieldset><legend>How was this walkthrough?</legend><div className="star-row">{[1,2,3,4,5].map(r=><button type="button" key={r} aria-label={r+' stars'} aria-pressed={rating===r} className={rating>=r?'rated':''} onClick={()=>setRating(r)}>★</button>)}</div></fieldset><label>Feedback (optional)<textarea value={feedback} onChange={e=>setFeedback(e.target.value)} placeholder="Tell us what we can improve"/></label><button className="button golden book-submit" type="submit">Request via WhatsApp ↗</button><small className="muted">No real payment or automatic delivery booking. Send the prefilled message to confirm with us.</small>{link&&<p className="confirmation" role="status">Your request is prepared. Review and send it in WhatsApp. <a href={link} target="_blank" rel="noreferrer">Open WhatsApp again</a></p>}</form>}
       {error&&<p className="booking-error" role="alert">{error}</p>}
       {step<6&&<div className="booking-nav"><button type="button" disabled={step===0} onClick={()=>move(step-1)}>← Back</button><button className="button golden" type="button" onClick={()=>{if(step===1&&kg<=0){setError('Enter a positive weight.');return;}advance();}}>{['Weigh my batch','Review receipt','Continue to hopper','Inspect the mill','Collect powder','Finish booking'][step]} →</button></div>}
       {step===6&&<button type="button" className="back-text" onClick={()=>move(5)}>← Back to output</button>}
      </div>
     </div>
    </div>
   </section>
   <section className="gallery wrap" id="gallery"><div className="section-heading"><div><p className="eyebrow">Our actual shop</p><h2>Rooted in our neighbourhood.</h2></div><p>Original photographs from JSM Traders, Yadadri Bhongir.</p></div><div className="photo-grid">{GALLERY.map(([file,title])=><figure key={file}><img src={'/images/'+file} alt={title} loading="lazy"/><figcaption><strong>{title}</strong></figcaption></figure>)}</div></section>
  </main>
  <footer className="site-footer"><div className="wrap"><strong>JSM Traders</strong><span>Yadadri Bhongir, Telangana · Mon–Sat, 8 am–8 pm</span><a href="tel:+918008203852">8008203852</a></div></footer>
 </div>;
}
