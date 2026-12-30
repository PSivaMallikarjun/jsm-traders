export const PRODUCTS = [
 {id:'atta',title:'Atta',native:'పిండి',rate:10,color:'#D97706',powder:'#e8c99a',photo:'steel-mill.webp',machine:'Stainless steel flour mill',input:'grain or pulses',options:['Wheat atta','Besan','Maize flour','Jowar flour','Bajra flour','Rice flour']},
 {id:'turmeric',title:'Turmeric',native:'పసుపు',rate:50,color:'#C58B0A',powder:'#ffc128',photo:'red-green-mills.webp',machine:'Green turmeric mill',input:'dried turmeric fingers',options:['Turmeric powder']},
 {id:'mirchi',title:'Mirchi',native:'మిరప',rate:50,color:'#C3442B',powder:'#dd492d',photo:'red-green-mills.webp',machine:'Red chilli mill',input:'dried red chillies',options:['Red chilli powder']}
];
export const CHECKLIST=[
 {title:'Clean and dust-free',desc:'Winnow or sort out dust, dirt, husk and other unwanted material.'},
 {title:'Remove every small stone',desc:'Hand-sort and sieve out stones, metal and hard foreign particles before bringing the batch.'},
 {title:'Completely dry',desc:'If needed, dry in bright sunlight on a clean tray or mat protected from dust, then cool before packing. No damp or mouldy material.'}
];
export const STAGES=[
 {short:'Arrival',title:'Welcome to the mill.',marker:'Shop counter',desc:'Bring your clean, dry ingredients to the counter. Choose a service and tell us your quantity.'},
 {short:'Weigh',title:'Every kilo counts.',marker:'Digital weighing scale',desc:'Place your sack on the digital scale; your milling charge is quantity × the selected service rate.'},
 {short:'Confirm',title:'Confirm at the counter.',marker:'Payment counter',desc:'Preview your receipt and choose UPI or cash. This is a demonstration only, not a payment.'},
 {short:'Feed',title:'Into the hopper.',marker:'Feed hopper',desc:'An operator feeds the prepared raw material into the hopper. Gravity carries it into the enclosed grinding chamber.'},
 {short:'Cutaway',title:'Inside the mill.',marker:'Grinding chamber',desc:'Explore the seven components of a conceptual mill cutaway. Choose a numbered pin to learn how it works.'},
 {short:'Collect',title:'Fresh powder, collected.',marker:'Steel drum',desc:'The milled powder passes through the selected screen, through the cloth sleeve and into a collection drum.'},
 {short:'Complete',title:'Ready for collection.',marker:'Packed order',desc:'The powder is packed and stacked. Review your order, choose collection or request delivery, and share feedback.'}
];
export const PARTS=[
 {name:'Stainless-steel hopper',desc:'Receives the prepared, dry ingredient. Its sloping walls guide the material into the inlet.'},
 {name:'Feed gate & lever',desc:'Controls the flow into the grinding chamber so the operator can feed the batch steadily.'},
 {name:'Rotor & grinding blades',desc:'The driven rotor moves against the stationary grinding surfaces, breaking the material into smaller particles.'},
 {name:'Grooved stator teeth',desc:'Fixed grinding surfaces help shear and pulverise the ingredient as the rotor passes.'},
 {name:'Perforated mesh sieve',desc:'Screen openings determine which particles can pass. The operator selects an appropriate grade for the desired texture.'},
 {name:'Base motor & V-belt drive',desc:'The motor supplies rotational power. V-belt and pulley arrangements transmit motion in applicable mill designs; actual drive designs vary.'},
 {name:'Cloth dust sleeve',desc:'A fabric sleeve guides the powder toward the steel collection drum and helps contain loose dust.'}
];
export const money=n=>'₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
export function orderUrl({name,phone,product,quantity,rate,fineness,payment,delivery,address,feedback,rating}){
 const msg=['Hello JSM Traders, I would like to request a milling order.','Name: '+name.trim(),'Phone: '+phone.trim(),'Product: '+product,'Quantity: '+quantity+' kg','Milling charge: '+money(quantity*rate)+' ('+money(rate)+'/kg)','Fineness: '+fineness,'Preparation: confirmed clean, stone-free and dry','Preferred payment: '+payment+' (not paid)','Fulfilment: '+delivery,delivery==='Request delivery'?'Delivery details: '+address.trim()+' (please confirm availability and any delivery charge)':'Collection at shop',rating?'Demo feedback: '+rating+'/5':'',feedback?'Comments: '+feedback.trim():'','Please confirm availability and collection/delivery timing.'].filter(Boolean).join('\n');
 return 'https://wa.me/918008203852?text='+encodeURIComponent(msg);
}
