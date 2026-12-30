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
 const [arrivalQuestion,setArrivalQuestion]=useState(0),[finishQuestion,setFinishQuestion]=useState(0);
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
 const resetLater=()=>{setConfirmed(false);setFurthest(0);setStep(0);setArrivalQuestion(0);setFinishQuestion(0);setLink('');setError('');};
 const changeProduct=id=>{const next=PRODUCTS.find(p=>p.id===id);setSelected(id);setVariety(next.options[0]);resetLater();};
 const editQty=value=>{setKg(value);setConfirmed(false);setFurthest(Math.min(furthest,2));setLink('');};
 const move=i=>{setStep(i);if(i===0)setArrivalQuestion(3);if(i===6)setFinishQuestion(0);setFurthest(v=>Math.max(v,i));setError('');setPaused(false);};
 function advance(){
   if(step===0&&arrivalQuestion<3){
     if(arrivalQuestion===0&&!name.trim()){setError('Please enter your name.');return;}
     if(arrivalQuestion===2&&kg<=0){setError('Enter a positive quantity.');return;}
     setArrivalQuestion(q=>q+1);setError('');return;
   }
   if(step===0&&!ready){setError('Please enter your name, select a positive quantity, and confirm all three preparation checks.');return;}
   if(step===2&&!confirmed){setError('Please confirm the display-only receipt before continuing.');return;}
   if(step<6)move(step+1);
 }
 function retreat(){setError('');if(step===0){setArrivalQuestion(q=>Math.max(0,q-1));return;}if(step===6&&finishQuestion>0){setFinishQuestion(q=>q-1);return;}move(step-1);}
 function nextFinish(){
   if(finishQuestion===0&&!/^[+]?[0-9 ()-]{10,16}$/.test(phone.trim())){setError('Enter a valid mobile phone number.');return;}
   if(finishQuestion===1&&delivery==='Request delivery'&&!address.trim()){setError('Please enter delivery details.');return;}
   setFinishQuestion(q=>q+1);setError('');
 }
 function submit(e){
   e.preventDefault();
   if(finishQuestion<3){nextFinish();return;}
   if(!ready||!confirmed||!phone.trim()||(delivery==='Request delivery'&&!address.trim())){setError('Complete the preparation, receipt and contact details to request an order.');return;}
   const url=orderUrl({name,phone,product:variety,quantity:kg,rate:product.rate,fineness,payment,delivery,address,feedback,rating});
   setLink(url);setError('');window.open(url,'_blank','noopener,noreferrer');
 }
 useEffect(()=>{document.title='JSM Traders | Grain to goodness';},[]);
 return <div className="jsm luxury editorial" style={{'--accent':product.color,'--powder':product.powder,'--scenes':'url(/images/milling-scenes.webp)','--spice-scenes':'url(/images/spice-scenes.webp)','--cutaways':'url(/images/mill-cutaways.webp)','--shop-front':'url(/images/shop-front.webp)'}}>
  <header className="site-header"><a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">J</span><span>JSM Traders<small>YADADRI BHONGIR · TELANGANA</small></span></a><nav aria-label="Main navigation"><a href="#preparation">Before milling</a><a href="#gallery">Our shop</a><a className="nav-order" href="#experience">Start a booking ↗</a></nav></header>
  <main id="top">
   <section className="journey-hero">
    <div className="hero-grid wrap">
     <div className="hero-content">
      <p className="eyebrow">Atta · Turmeric · Mirchi milling</p>
      <h1>Bring the grain.<br/> <em>See the magic.</em></h1>
      <p>Discover exactly how your ingredients become fresh flour and spices. Try our interactive mill tour, then book your own batch.</p>
      <a className="button golden hero-cta" href="#experience">Start your milling journey <span aria-hidden="true">↗</span></a>
      <div className="hero-product-picker" role="group" aria-label="Preview a mill">{PRODUCTS.map(p=><button type="button" key={p.id} aria-pressed={selected===p.id} onClick={()=>changeProduct(p.id)}><span className={'product-swatch '+p.id}/><span>{p.title}<small>{money(p.rate)}/kg</small></span></button>)}</div>
     </div>
     <div className="hero-visual" aria-label="Animated preview of milling stages">
      <div className="hero-orbit orbit-one" aria-hidden="true"/><div className="hero-orbit orbit-two" aria-hidden="true"/>
      <div className="floating-machine" style={{'--machine-position':['atta','turmeric','mirchi'].indexOf(product.id)*50+'%'}}>
       <div className="hero-machine-art" role="img" aria-label={'Conceptual '+product.title+' mill'}/>
       <div className="hero-machine-caption"><span className="status-dot"/> Inside the {product.title.toLowerCase()} mill</div>
      </div>
      <div className="floating-sample"><div className={'hero-sample-image '+product.id}/><span>Freshly milled</span><strong>{product.options[0]}</strong></div>
      <div className="floating-quote"><span>YOUR 25 KG BATCH</span><strong>{money(25*product.rate)}</strong><small>Milling charge · {product.title}</small><div className="quote-bar"><i/><i/><i/><i/><i/><i/><i/></div></div>
      <div className="floating-progress"><span className="hero-live-dot"/> Seven steps, one fresh batch</div>
     </div>
    </div>
   </section>
   <section className="story-band" aria-label="Milling services"><div className="wrap story-grid">
    <div className="story-intro"><h2>Three mills.<br/>One fresh start.</h2><p>Choose the service you need.</p></div>
    {PRODUCTS.map((p,i)=><a key={p.id} href="#experience" className={'story-tile '+p.id} onClick={()=>changeProduct(p.id)}><div className="story-photo" style={{'--machine-position':i*50+'%'}}/><div><h3>{p.title}</h3><span>{money(p.rate)} / kg <b aria-hidden="true">↗</b></span></div></a>)}
   </div></section>
   <section id="preparation" className="preparation wrap">
    <div><p className="eyebrow">Before you visit</p><h2>Good powder starts<br/>with good ingredients.</h2><p>For a fine, clean grind, bring sorted and thoroughly dried grains, pulses, turmeric or chillies. We will check the condition at the counter.</p></div>
    <div className="prep-list">{CHECKLIST.map(item=><article key={item.title}><span className="prep-no" aria-hidden="true">✓</span><div><h3>{item.title}</h3><p>{item.desc}</p></div></article>)}</div>
   </section>
   <section className="journey" id="experience">
    <div className="wrap">
     <div className="journey-heading"><div><h2>Let’s mill your batch.</h2><p>One step at a time, from your sack to fresh powder.</p></div></div>
     <div className="service-picker" role="group" aria-label="Choose milling service">{PRODUCTS.map(p=><button type="button" key={p.id} onClick={()=>changeProduct(p.id)} aria-pressed={selected===p.id} className={selected===p.id?'chosen':''}><span className={'product-swatch '+p.id}/><span>{p.title}<small>{p.native}</small></span><strong>{money(p.rate)}<small>/ kg</small></strong></button>)}</div>
     <ol className="journey-progress" aria-label="Booking steps">{STAGES.map((s,i)=><li key={s.short}><button type="button" disabled={i>furthest} aria-current={i===step?'step':undefined} onClick={()=>move(i)} className={i===step?'current':i<step?'done':''}><span>{i<step?'✓':i+1}</span><b>{s.short}</b></button></li>)}</ol>
     <div className="journey-layout">
      <div className="visual-card">
       <div className="viewer-top"><span className="view-label"><span className={'status-dot '+(camera.status==='on'?'live':'')}/>{camera.status==='on'?'LIVE CAMERA GUIDE':'MILLING EXPERIENCE'} · {String(step+1).padStart(2,'0')}/07</span><button className="camera-button" type="button" onClick={camera.status==='off'?camera.start:camera.stop}>{camera.status==='on'?'Stop camera':camera.status==='loading'?'Cancel camera':'Use Camera'}</button></div>
       {camera.status==='on'?<div className="camera-view"><video className="camera-feed" ref={camera.video} playsInline muted autoPlay/><div className="ar-guide"><span className="corner tl"/><span className="corner tr"/><span className="corner bl"/><span className="corner br"/><div className="ar-target"><span/><strong>{stage.marker}</strong></div></div><div className="camera-note">Guide overlay only · not machine tracking</div></div>:<CinematicScene key={step} step={step} product={product} variety={variety} kg={Number(kg)||0} amount={amount} payment={payment} fineness={fineness} paused={paused}/>}
       <div className="visual-footer"><div><p className="eyebrow">{stage.short} · {product.title}</p><h3>{stage.title}</h3><p>{stage.desc}</p></div><button type="button" onClick={()=>setPaused(v=>!v)} aria-pressed={paused} className="motion-toggle">{paused?'▶ Motion':'Ⅱ Motion'}</button></div>
       <Narration step={step} product={product} kg={Number(kg)||0} payment={payment} fineness={fineness}/>
       {camera.error&&<p role="status" className="camera-error">{camera.error}</p>}
      </div>
      <div className="booking-card">
       <div className="booking-header"><span>Step {step+1} of 7</span><strong>{money(amount)} <small>milling only</small></strong></div><div className="booking-meter" role="progressbar" aria-label="Milling journey progress" aria-valuemin={0} aria-valuemax={7} aria-valuenow={step+1}><span style={{width:((step+1)/7*100)+'%'}}/></div><div className="question-panel" key={step+'-'+(step===0?arrivalQuestion:step===6?finishQuestion:0)}>
       {step===0&&<>
        <div className="question-subprogress">Arrival · {arrivalQuestion+1} of 4</div>
        {arrivalQuestion===0&&<><h3>What should we call you?</h3><p className="muted">We'll use your name on your order request.</p><label>Customer name<input value={name} onChange={e=>{setName(e.target.value);setLink('');}} placeholder="Your name" autoComplete="name" onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();advance();}}}/></label></>}
        {arrivalQuestion===1&&<><h3>What are we milling today, {name.trim()}?</h3><p className="muted">Select your ingredient.</p><label>Product<select value={variety} onChange={e=>{setVariety(e.target.value);setLink('');setConfirmed(false);setFurthest(0);}}>{product.options.map(o=><option key={o}>{o}</option>)}</select></label></>}
        {arrivalQuestion===2&&<><h3>How much are you bringing?</h3><p className="muted">Choose a sack size or enter your quantity.</p><fieldset><legend>Quantity (kg)</legend><div className="choices">{[10,25,50].map(n=><button type="button" key={n} aria-pressed={kg===n} onClick={()=>editQty(n)}>{n} kg</button>)}</div><input aria-label="Custom quantity in kg" type="number" min=".5" step=".5" value={kg} onChange={e=>editQty(Math.max(0,Number(e.target.value)||0))}/></fieldset><div className="charge-row"><span>Estimated milling charge</span><strong>{money(amount)}</strong></div></>}
        {arrivalQuestion===3&&<><h3>Is your batch ready?</h3><p className="muted">A few checks make all the difference to your powder.</p><div className="checklist">{CHECKLIST.map((c,i)=><label className="check-row" key={c.title}><input type="checkbox" checked={checks[i]} onChange={e=>{setChecks(v=>v.map((a,j)=>j===i?e.target.checked:a));setConfirmed(false);setFurthest(0);setLink('');}}/><span>{c.title}</span></label>)}</div></>}
       </>}
       {step===1&&<><h3>Digital weighing</h3><p className="muted">Choose the weight shown on your bag; the receipt updates instantly.</p><div className="weight-big">{kg.toFixed(2)} <span>kg</span></div><div className="choices">{[10,25,50].map(n=><button key={n} type="button" aria-pressed={kg===n} onClick={()=>editQty(n)}>{n} kg</button>)}</div><label>Custom weight (kg)<input type="number" min=".5" step=".5" value={kg} onChange={e=>editQty(Math.max(0,Number(e.target.value)||0))}/></label><div className="charge-row"><span>{kg} kg × {money(product.rate)}/kg</span><strong>{money(amount)}</strong></div></>}
       {step===2&&<><h3>Counter confirmation</h3><p className="muted">Preview the receipt and select your preferred payment method.</p><div className="paper-receipt"><strong>JSM TRADERS</strong><span>{name} · {variety}</span><div><span>{kg} kg × {money(product.rate)}</span><b>{money(amount)}</b></div><hr/><span>Payment method: {payment}</span><small>DISPLAY ONLY · NO PAYMENT TAKEN</small></div><div className="choices">{['UPI','Cash'].map(p=><button type="button" key={p} aria-pressed={payment===p} onClick={()=>{setPayment(p);setConfirmed(false);setFurthest(2);setLink('');}}>{p}</button>)}</div><button type="button" className={'confirm-btn '+(confirmed?'checked':'')} onClick={()=>{setConfirmed(true);setError('');}}>{confirmed?'✓ Receipt confirmed':'Confirm demo receipt'}</button></>}
       {step===3&&<><h3>Pour & feed</h3><p className="muted">Our operator handles your prepared {product.input}. Please keep hands away from running equipment.</p><fieldset><legend>Choose fineness</legend><div className="choices">{FINENESS.map(f=><button type="button" key={f} aria-pressed={fineness===f} onClick={()=>{setFineness(f);setLink('');}}>{f}</button>)}</div></fieldset><div className="info-note">Actual screen grade and texture are confirmed by the mill operator.</div></>}
       {step===4&&<><h3>Master cutaway</h3><p className="muted">Tap pins 1–7 on the machine or select a component in the adjacent engineering panel.</p><div className="current-machine"><img src={'/images/'+product.photo} alt="Actual shop milling equipment"/><span>Actual JSM equipment<br/><b>{product.title} mill</b></span></div><div className="info-note">Never open the chamber, touch blades, or remove guards while a mill is operating. This sectional illustration is educational.</div></>}
       {step===5&&<><h3>Output & collection</h3><p className="muted">Fresh {variety.toLowerCase()} collects under the dust sleeve, ready to pack.</p><div className="output-summary"><span>Input batch</span><strong>{kg} kg</strong><span>Selected texture</span><strong>{fineness}</strong><span>Milling charge</span><strong>{money(amount)}</strong></div><small className="muted">Actual output weight may vary by ingredient and handling.</small></>}
       {step===6&&<form onSubmit={submit} className="finish-form"><div className="question-subprogress">Final details · {finishQuestion+1} of 4</div>
        {finishQuestion===0&&<><h3>How can we reach you?</h3><p className="muted">We'll use your number to confirm your milling request.</p><label>Mobile phone<input required type="tel" autoComplete="tel" pattern="[+]?[0-9 ()-]{10,16}" value={phone} onChange={e=>{setPhone(e.target.value);setLink('');}} placeholder="Enter mobile number"/></label></>}
        {finishQuestion===1&&<><h3>How will you receive your batch?</h3><fieldset><legend>Collection or delivery</legend><div className="choices">{['Collect at shop','Request delivery'].map(d=><button key={d} type="button" aria-pressed={delivery===d} onClick={()=>{setDelivery(d);setLink('');}}>{d}</button>)}</div></fieldset>{delivery==='Request delivery'&&<label>Delivery address / preferred time<textarea required value={address} onChange={e=>{setAddress(e.target.value);setLink('');}} placeholder="Address and preferred time"/><small>Delivery availability, timing and charges must be confirmed by the shop.</small></label>}</>}
        {finishQuestion===2&&<><h3>How was the mill tour?</h3><fieldset><legend>Optional rating</legend><div className="star-row">{[1,2,3,4,5].map(r=><button type="button" key={r} aria-label={r+' stars'} aria-pressed={rating===r} className={rating>=r?'rated':''} onClick={()=>setRating(r)}>★</button>)}</div></fieldset><label>Feedback (optional)<textarea value={feedback} onChange={e=>setFeedback(e.target.value)} placeholder="Tell us what we can improve"/></label></>}
        {finishQuestion===3&&<><h3>Complete your request</h3><div className="output-summary"><span>{name} · {variety}</span><strong>{kg} kg</strong><span>Milling amount</span><strong>{money(amount)}</strong><span>Fineness</span><strong>{fineness}</strong><span>Fulfilment</span><strong>{delivery}</strong><span>Payment preference</span><strong>{payment}</strong></div><small className="muted">No real payment or automatic delivery booking. Send the prefilled message to confirm with us.</small></>}
        <button className="button golden book-submit" type="submit">{finishQuestion===3?'Request via WhatsApp ↗':'Continue →'}</button>{link&&<p className="confirmation" role="status">Your request is prepared. Review and send it in WhatsApp. <a href={link} target="_blank" rel="noreferrer">Open WhatsApp again</a></p>}</form>}
       </div>
       {error&&<p className="booking-error" role="alert">{error}</p>}
       {step<6&&<div className="booking-nav"><button type="button" disabled={step===0&&arrivalQuestion===0} onClick={retreat}>← Back</button><button className="button golden" type="button" onClick={()=>{if(step===1&&kg<=0){setError('Enter a positive weight.');return;}advance();}}>{step===0&&arrivalQuestion<3?'Continue':['Weigh my batch','Review receipt','Continue to hopper','Inspect the mill','Collect powder','Finish booking'][step]} →</button></div>}
       {step===6&&<button type="button" className="back-text" onClick={retreat}>← Back</button>}
      </div>
     </div>
    </div>
   </section>
   <section className="gallery wrap" id="gallery"><div className="section-heading"><div><p className="eyebrow">Our actual shop</p><h2>Rooted in our neighbourhood.</h2></div><p>Original photographs from JSM Traders, Yadadri Bhongir.</p></div><div className="photo-grid">{GALLERY.map(([file,title])=><figure key={file}><img src={'/images/'+file} alt={title} loading="lazy"/><figcaption><strong>{title}</strong></figcaption></figure>)}</div></section>
  </main>
  <footer className="site-footer"><div className="wrap"><strong>JSM Traders</strong><span>Yadadri Bhongir, Telangana · Mon–Sat, 8 am–8 pm</span><a href="tel:+918008203852">8008203852</a></div></footer>
 </div>;
}
