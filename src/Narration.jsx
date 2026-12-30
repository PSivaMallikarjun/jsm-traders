import {useEffect,useState} from 'react';

export const LANGUAGES=[{id:'te-IN',label:'తెలుగు'},{id:'en-IN',label:'English'},{id:'hi-IN',label:'हिन्दी'}];
export function narrationText(lang,step,title,kg,rate,payment,grade){
 const total=Number(kg)*rate;
 const prod=title==='Atta'?['ఆటా పిండి','flour','आटा']:title==='Turmeric'?['పసుపు','turmeric','हल्दी']:['మిరప','red chilli','लाल मिर्च'];
 const en=[
  'Welcome to J S M Traders. Please tell us your name, select your milling service and quantity. Bring ingredients that are fully dry, free of dust and small stones.',
  'Let us weigh your batch. '+kg+' kilograms at '+rate+' rupees per kilogram gives a milling charge of '+total+' rupees.',
  'At the counter, select '+payment+' as your preferred payment method. Confirm the demonstration receipt. No payment is collected online.',
  'Our operator pours the prepared '+prod[1]+' ingredients into the hopper. Choose your preferred fineness. Keep away from the moving machinery.',
  'Explore the seven parts of this conceptual mill. The hopper and feed gate regulate the flow. Rotating blades work against the stator teeth; the sieve separates particles. The motor drives the system, and the cloth sleeve directs the powder.',
  'Your freshly ground '+prod[1]+' powder passes through the outlet sleeve into the steel drum. The selected texture is '+grade+'.',
  'Your demonstration is complete. Choose collection at the shop, or request delivery. Share feedback and send your booking request on WhatsApp. We will confirm timing and availability.'
 ];
 const te=[
  'జే ఎస్ ఎం ట్రేడర్స్‌కు స్వాగతం. మీ పేరు, మిల్లింగ్ రకం, బరువు ఎంచుకోండి. ధాన్యాలు, పప్పులు, పసుపు, మిరప పూర్తిగా ఆరబెట్టి, దుమ్ము మరియు చిన్న రాళ్లు లేకుండా తీసుకురండి.',
  'మీ సంచి బరువు చూద్దాం. '+kg+' కిలోలు, కిలోకు '+rate+' రూపాయల చొప్పున, మొత్తం మిల్లింగ్ ఛార్జీ '+total+' రూపాయలు.',
  'కౌంటర్ దగ్గర యూపీఐ లేదా నగదు విధానాన్ని ఎంచుకోండి. నమూనా రసీదును నిర్ధారించండి. ఇక్కడ నిజమైన చెల్లింపు జరగదు.',
  'సిద్ధం చేసిన '+prod[0]+' పదార్థాన్ని మా ఆపరేటర్ హాపర్‌లో పోస్తారు. మీకు కావలసిన పిండి లేదా పొడి మెత్తదనాన్ని ఎంచుకోండి. నడుస్తున్న యంత్రానికి దూరంగా ఉండండి.',
  'ఈ నమూనా యంత్రంలోని ఏడు భాగాలను చూడండి. హాపర్, ఫీడ్ గేట్ పదార్థ ప్రవాహాన్ని నియంత్రిస్తాయి. తిరిగే రోటర్ బ్లేడ్లు, స్థిరమైన స్టేటర్ పళ్ళు పదార్థాన్ని చూర్ణం చేస్తాయి. జల్లెడ, మోటార్, బెల్ట్, గుడ్డ స్లీవ్ కలిసి పొడిని సేకరించేందుకు సహాయపడతాయి.',
  'తాజాగా మిల్లింగ్ చేసిన '+prod[0]+' పొడి గుడ్డ స్లీవ్ ద్వారా స్టీల్ డ్రమ్‌లో చేరుతుంది. మీరు ఎంచుకున్న మెత్తదనం ప్రకారం పొడిని తయారు చేస్తాము.',
  'మీ మిల్లింగ్ ప్రదర్శన పూర్తయింది. షాపు దగ్గర తీసుకోవాలా లేదా డెలివరీ కోరాలా ఎంచుకోండి. మీ అభిప్రాయం తెలిపి వాట్సాప్ ద్వారా ఆర్డర్ పంపండి. సమయం మరియు లభ్యతను మేము నిర్ధారిస్తాము.'
 ];
 const hi=[
  'जे एस एम ट्रेडर्स में आपका स्वागत है। अपना नाम, मिलिंग का प्रकार और मात्रा चुनें। अनाज, दाल, हल्दी और मिर्च पूरी तरह सूखी, धूल और छोटे पत्थरों से मुक्त होनी चाहिए।',
  'आइए आपकी बोरी का वजन करें। '+kg+' किलोग्राम, '+rate+' रुपये प्रति किलो की दर से, कुल मिलिंग शुल्क '+total+' रुपये है।',
  'काउंटर पर यूपीआई या नकद भुगतान का विकल्प चुनें और नमूना रसीद की पुष्टि करें। यहाँ वास्तविक भुगतान नहीं लिया जाता।',
  'हमारा ऑपरेटर तैयार '+prod[2]+' सामग्री हॉपर में डालता है। अपनी पसंद की बारीकी चुनें। चलती मशीन से सुरक्षित दूरी बनाए रखें।',
  'इस उदाहरणात्मक मशीन के सात भाग देखें। हॉपर और फीड गेट प्रवाह नियंत्रित करते हैं। घूमते रोटर ब्लेड और स्थिर स्टेटर सामग्री पीसते हैं। छलनी, मोटर, बेल्ट और कपड़े की स्लीव पाउडर इकट्ठा करने में मदद करते हैं।',
  'ताजा पिसा हुआ '+prod[2]+' पाउडर कपड़े की स्लीव से स्टील के ड्रम में इकट्ठा होता है। आपकी पसंद की बारीकी के अनुसार मिलिंग की जाती है।',
  'आपकी मिलिंग का प्रदर्शन पूरा हुआ। दुकान से लेना या डिलीवरी का अनुरोध करना चुनें। प्रतिक्रिया दें और व्हाट्सऐप पर बुकिंग अनुरोध भेजें। समय और उपलब्धता की पुष्टि दुकान करेगी।'
 ];
 return (lang==='te-IN'?te:lang==='hi-IN'?hi:en)[step];
}

export default function Narration({step,product,kg,payment,fineness}){
 const [lang,setLang]=useState('te-IN'),[enabled,setEnabled]=useState(false),[status,setStatus]=useState(''),[revision,setRevision]=useState(0);
 const text=narrationText(lang,step,product.title,kg,product.rate,payment,fineness);
 const supported=typeof window!=='undefined'&&'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
 useEffect(()=>{
  if(!supported)return;
  const synth=window.speechSynthesis;
  const handler=()=>setRevision(r=>r+1);
  synth.addEventListener?.('voiceschanged',handler);
  return()=>{synth.removeEventListener?.('voiceschanged',handler);synth.cancel();};
 },[supported]);
 useEffect(()=>{
  if(!supported||!enabled)return;
  const synth=window.speechSynthesis;
  const voices=synth.getVoices();
  const voice=voices.find(v=>v.lang.toLowerCase()===lang.toLowerCase())||voices.find(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2)));
  if(!voice){setStatus('No '+LANGUAGES.find(l=>l.id===lang).label+' voice is installed in this browser. Read the caption or install a matching device voice.');return;}
  let active=true;
  const utterance=new window.SpeechSynthesisUtterance(text);utterance.lang=lang;utterance.voice=voice;utterance.rate=.92;
  utterance.onstart=()=>{if(active)setStatus('Narrating this scene…');};
  utterance.onend=()=>{if(active)setStatus('Narration complete.');};
  utterance.onerror=e=>{if(active&&e.error!=='canceled'&&e.error!=='interrupted')setStatus('The voice could not play. Try replaying or read the caption.');};
  synth.cancel();synth.speak(utterance);
  return()=>{active=false;synth.cancel();};
 },[supported,enabled,lang,text,revision]);
 return <div className="narration-panel"><div className="narration-controls"><div className="language-select" role="group" aria-label="Narration language">{LANGUAGES.map(l=><button type="button" key={l.id} aria-pressed={lang===l.id} onClick={()=>{setLang(l.id);setStatus('');}}>{l.label}</button>)}</div><button type="button" className="narrate-button" disabled={!supported} onClick={()=>{setEnabled(v=>!v);setStatus(enabled?'Voice-over stopped.':'Preparing voice-over…');}}>{enabled?'■ Stop voice':'▶ Voice-over'}</button>{enabled&&<button type="button" className="replay-voice" onClick={()=>setRevision(r=>r+1)} aria-label="Replay narration">↻</button>}</div><p className="narration-caption" lang={lang}>{text}</p><small aria-live="polite">{supported?status||'Voice-over uses your device’s installed speech voices.': 'Voice-over is unavailable in this browser; captions remain available.'}</small></div>;
}
