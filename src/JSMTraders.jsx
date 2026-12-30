import {useEffect, useRef, useState} from 'react';
import MillScene from './MillScene';
import {PRODUCTS, getSteps, orderUrl} from './millingData';
import './App.css';

const path = file => '/images/'+file;
const GALLERY = [
  ['shop-front.webp','Visit our shop','JSM Traders, Yadadri Bhongir'],
  ['steel-mill.webp','Stainless steel 3 HP mill','Flour milling equipment'],
  ['red-green-mills.webp','Red & green milling units','Our spice milling equipment'],
  ['milling-at-shop.webp','At the mill','A look at the milling process'],
  ['shop-entrance.webp','Shop entrance','Our neighbourhood milling shop'],
];
const FINENESS=['Fine','Medium','Coarse'];
function useCamera(){
  const [status,setStatus]=useState('off');
  const [error,setError]=useState('');
  const stream=useRef(null), request=useRef(0), video=useRef(null);
  const stop=()=>{
    request.current++;
    stream.current?.getTracks().forEach(t=>t.stop());
    stream.current=null;
    if(video.current) video.current.srcObject=null;
    setStatus('off');
  };
  useEffect(()=>()=>{request.current++;stream.current?.getTracks().forEach(t=>t.stop());stream.current=null;},[]);
  useEffect(()=>{
    if(status==='on' && video.current && stream.current) {
      video.current.srcObject=stream.current;
      video.current.play().catch(()=>{});
    }
  },[status]);
  const start=async()=>{
    if(status==='loading'||status==='on') return;
    setError('');
    if(!navigator.mediaDevices?.getUserMedia){setError('Camera unavailable on this device or connection. You can still explore the animated demo.');return;}
    const id=++request.current;
    setStatus('loading');
    try{
      const next=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
      if(id!==request.current){next.getTracks().forEach(t=>t.stop());return;}
      stream.current=next;
      next.getVideoTracks().forEach(t=>t.addEventListener('ended',()=>{
        if(id===request.current){stream.current?.getTracks().forEach(track=>track.stop());stream.current=null;setStatus('off');setError('Camera disconnected. Returning to the animated demo.');}
      }));
      setStatus('on');
    }catch(e){
      if(id!==request.current)return;
      setStatus('off');
      setError(e.name==='NotAllowedError'?'Camera access was not granted. Allow camera access in your browser to retry, or continue the animated demo.':'Camera unavailable. Continue with the animated demo.');
    }
  };
  return {status,error,start,stop,video};
}

export default function JSMTraders(){
  const [selected,setSelected]=useState('atta');
  const product=PRODUCTS.find(p=>p.id===selected);
  const [variety,setVariety]=useState(PRODUCTS[0].options[0]);
  const [step,setStep]=useState(0);
  const [kg,setKg]=useState(25);
  const [rate,setRate]=useState(5);
  const [payment,setPayment]=useState('UPI');
  const [fineness,setFineness]=useState('Fine');
  const [auto,setAuto]=useState(false);
  const [paused,setPaused]=useState(false);
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [quantity,setQuantity]=useState('25');
  const [confirmation,setConfirmation]=useState('');
  const [orderLink,setOrderLink]=useState('');
  const camera=useCamera();
  const steps=getSteps(product,variety,fineness);
  const amount=kg*rate;
  const changeProduct=id=>{
    const next=PRODUCTS.find(p=>p.id===id);
    setSelected(id);setVariety(next.options[0]);setStep(0);setAuto(false);setPaused(false);setConfirmation('');setOrderLink('');
  };
  const chooseStep=i=>{setStep(i);setAuto(false);setPaused(false);};
  useEffect(()=>{
    document.title='JSM Traders | Flour, Turmeric & Mirchi Milling';
  },[]);
  useEffect(()=>{
    if(!auto)return;
    if(step===steps.length-1){setAuto(false);return;}
    const timer=setTimeout(()=>setStep(i=>Math.min(i+1,6)),5600);
    return()=>clearTimeout(timer);
  },[auto,step,steps.length]);
  function submit(e){
    e.preventDefault();
    if(!name.trim()||!phone.trim()||Number(quantity)<=0)return;
    const url=orderUrl({name,phone,product:variety,quantity});
    setOrderLink(url);
    window.open(url,'_blank','noopener,noreferrer');
    setConfirmation('Your WhatsApp message is ready. Review it and tap Send to request your order. If WhatsApp did not open, use the link below.');
  }
  return <div className="jsm" style={{'--accent':product.color,'--powder':product.powder}}>
    <header className="site-header">
      <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">J</span><span>JSM Traders<small>YADADRI BHONGIR · TELANGANA</small></span></a>
      <nav aria-label="Main navigation"><a href="#experience">Experience</a><a href="#gallery">Our mill</a><a href="#order" className="nav-order">Order now <span aria-hidden="true">↗</span></a></nav>
    </header>
    <main id="top">
      <section className="intro wrap">
        <div className="product-tabs" role="group" aria-label="Choose milling product">
          {PRODUCTS.map(p=><button key={p.id} type="button" aria-pressed={selected===p.id} className={selected===p.id?'active':''} onClick={()=>changeProduct(p.id)}><span className={'product-swatch '+p.id}/><span>{p.title}<small>{p.native}</small></span></button>)}
        </div>
        <div className="intro-grid">
          <div>
            <p className="eyebrow">Freshly milled in Telangana</p>
            <h1>{product.heading}</h1>
            <p className="lead">Bring your grain or spices to JSM Traders. Follow the journey from weighing to the finished powder, one step at a time.</p>
            <div className="hero-actions"><a href="#experience" className="button primary">Explore the milling process <span aria-hidden="true">↓</span></a><a href="#order" className="simple-link">Request an order ↗</a></div>
          </div>
          <figure className="hero-photo"><img src={path(product.photo)} alt={product.machine}/><figcaption><span className="photo-dot"/> From our actual shop <strong>{product.machine}</strong></figcaption></figure>
        </div>
      </section>
      <section className="experience" id="experience">
        <div className="wrap">
          <div className="section-heading"><div><p className="eyebrow">Inside the mill</p><h2>See how it works.</h2></div><p>Explore the illustrated process, or use your camera to see the guidance over your surroundings.</p></div>
          <div className="control-panel">
            <label>Product<select value={variety} onChange={e=>{setVariety(e.target.value);setConfirmation('');setOrderLink('');}}>{product.options.map(o=><option key={o}>{o}</option>)}</select></label>
            <fieldset><legend>Batch weight</legend><div className="choices">{[10,25,50].map(n=><button key={n} type="button" aria-pressed={kg===n} onClick={()=>{setKg(n);setQuantity(String(n));}}>{n} kg</button>)}</div></fieldset>
            <fieldset><legend>Fineness</legend><div className="choices">{FINENESS.map(f=><button key={f} type="button" aria-pressed={fineness===f} onClick={()=>setFineness(f)}>{f}</button>)}</div></fieldset>
            <label>Demo rate (₹/kg)<input min="0" max="10000" step="0.5" type="number" value={rate} onChange={e=>setRate(Math.max(0,Math.min(10000,Number(e.target.value)||0)))}/></label>
          </div>
          <div className="viewer">
            <div className="viewer-top"><span className="view-label"><span className={'status-dot '+(camera.status==='on'?'live':'')}/>{camera.status==='on'?'LIVE DEVICE CAMERA':'ANIMATED DEMO'}</span><button className="camera-button" type="button" onClick={camera.status==='off'?camera.start:camera.stop}><span aria-hidden="true">◉</span> {camera.status==='on'?'Stop camera':camera.status==='loading'?'Cancel camera':'Use Camera'}</button></div>
            <div className="visual-stage">
              {camera.status==='on'?<><video className="camera-feed" ref={camera.video} playsInline muted autoPlay/><div className="ar-guide"><span className="corner tl"/><span className="corner tr"/><span className="corner bl"/><span className="corner br"/><div className="ar-target"><span/><strong>{steps[step].marker}</strong></div></div><div className="camera-note">Point at the {steps[step].marker.toLowerCase()} · guide overlay, not object tracking</div></>:<MillScene step={step} product={product} variety={variety} kg={kg} amount={amount} payment={payment} fineness={fineness} playing={!paused}/>}
              <div className="stage-chip">STEP {String(step+1).padStart(2,'0')} / 07</div>
              <div className="stage-product">{variety}<small>{kg} kg · {fineness}</small></div>
            </div>
            <div className="viewer-meta">
              <div className="explanation" aria-live="polite"><p className="eyebrow">{step===6?'Batch complete · demo':'Step '+(step+1)+' of 7'}</p><h3>{steps[step].title}</h3><p>{steps[step].description}</p></div>
              <div className="receipt"><span>Illustrative milling charge</span><strong>₹{amount.toLocaleString('en-IN',{maximumFractionDigits:2})}</strong><small>{kg} kg × ₹{rate}/kg · Not a real quote</small>{step===1&&<div className="choices payment-options">{['UPI','Cash'].map(m=><button key={m} type="button" aria-pressed={payment===m} onClick={()=>setPayment(m)}>{m}</button>)}</div>}</div>
            </div>
            <div className="transport"><button type="button" onClick={()=>chooseStep(Math.max(0,step-1))} disabled={step===0}>← Previous</button><button type="button" className="play" onClick={()=>{if(auto){setAuto(false);setPaused(true);}else{if(step===6)setStep(0);setPaused(false);setAuto(true);}}}>{auto?'Ⅱ Pause':step===6?'↻ Replay':'▶ Play process'}</button><button type="button" onClick={()=>chooseStep(Math.min(6,step+1))} disabled={step===6}>Next →</button></div>
            {camera.error&&<p className="camera-error" role="status">{camera.error}</p>}
          </div>
          <ol className="timeline" aria-label="Milling process steps">{steps.map((s,i)=><li key={s.short}><button type="button" aria-current={step===i?'step':undefined} className={step===i?'current':i<step?'done':''} onClick={()=>chooseStep(i)}><span className="step-index">{i<step?'✓':String(i+1).padStart(2,'0')}</span><span>{s.short}</span></button></li>)}</ol>
          <p className="fine-print">The animated cutaway is an educational illustration. It does not operate or monitor physical machinery. Camera images stay on your device. Actual milling rates, equipment settings and output may vary.</p>
        </div>
      </section>
      <section id="gallery" className="gallery wrap">
        <div className="section-heading"><div><p className="eyebrow">Our real shop</p><h2>Meet the mill.</h2></div><p>Our actual flour mill, spice units and shop front in Yadadri Bhongir.</p></div>
        <div className="photo-grid">{GALLERY.map(([file,title,desc])=><figure key={file}><img src={path(file)} alt={title} loading="lazy"/><figcaption><strong>{title}</strong><span>{desc}</span></figcaption></figure>)}</div>
      </section>
      <section id="order" className="order-section wrap">
        <div className="order-intro"><p className="eyebrow">Place your request</p><h2>Fresh milling.<br/>Your way.</h2><p>Tell us what you'd like milled. We will confirm the price and availability directly on WhatsApp.</p><a href="tel:+918008203852">+91 80082 03852</a><p>Yadadri Bhongir, Telangana<br/>Mon–Sat · 8 am–8 pm</p></div>
        <form className="order-form" onSubmit={submit}>
          <div className="form-grid"><label>Your name<input autoComplete="name" required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name"/></label><label>Phone number<input type="tel" autoComplete="tel" pattern="[+]?[0-9 ()-]{10,16}" required value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Mobile number"/></label>
          <label>Product<select value={variety} onChange={e=>{const value=e.target.value;const group=PRODUCTS.find(p=>p.options.includes(value));setSelected(group.id);setVariety(value);setStep(0);setAuto(false);}}>{PRODUCTS.map(p=><optgroup key={p.id} label={p.title}>{p.options.map(o=><option key={o}>{o}</option>)}</optgroup>)}</select></label><label>Quantity (kg)<input type="number" min="0.5" step="0.5" required value={quantity} onChange={e=>setQuantity(e.target.value)}/></label></div>
          <button className="button primary order-button" type="submit">Continue on WhatsApp ↗</button>
          <p className="form-hint">No payment is collected here. Send the message in WhatsApp to request your order.</p>
          {confirmation&&<div role="status" className="confirmation">{confirmation}<br/><a href={orderLink} target="_blank" rel="noreferrer">Open WhatsApp order</a></div>}
        </form>
      </section>
    </main>
    <footer className="site-footer"><div className="wrap"><strong>JSM Traders</strong><span>Flour · Turmeric · Mirchi</span><a href="tel:+918008203852">Call us: 8008203852</a></div></footer>
  </div>;
}
