import { useEffect, useRef } from 'react';

// A stylised, animated cutaway, not a claim about the exact internals of the pictured machine.
export default function MillScene({step, product, variety, kg, amount, payment, fineness, playing}) {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current, c = el?.getContext('2d');
    if (!c) return;
    const W=760,H=440;
    let frame, start=performance.now();
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    function grad(x,y,w,h,colors){ const g=c.createLinearGradient(x,y,x+w,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g; }
    function rect(x,y,w,h,fill,r=0){c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
    function poly(points,fill){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();}
    function oval(x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();}
    function line(x,y,x2,y2,color,width=2){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();}
    function label(s,x,y,size=17,color='#fff1d5',align='center'){c.fillStyle=color;c.font='600 '+size+'px Lato, Arial';c.textAlign=align;c.fillText(s,x,y);}
    function metal(x,y,w,h){return grad(x,y,w,h,['#66716c','#e4e8e0','#a0a9a6','#f6f7f0','#515a56']);}
    function bag(x,y,w,h,text,fill='#c49b61'){
      c.save();c.shadowColor='#0008';c.shadowBlur=18;c.shadowOffsetY=8;
      poly([[x+w*.24,y],[x+w*.76,y],[x+w*.73,y+h*.15],[x+w,y+h*.76],[x+w*.94,y+h],[x+w*.06,y+h],[x,y+h*.76],[x+w*.27,y+h*.15]],grad(x,y,w,h,[fill,'#f1d9ad',fill,'#745133']));
      c.restore();line(x+w*.24,y+9,x+w*.76,y+9,'#5d4229',3);
      rect(x+w*.12,y+h*.49,w*.76,h*.29,'#fff4d8',4);label(text,x+w*.5,y+h*.65,Math.max(11,w*.11),'#3a291a');
      for(let i=0;i<5;i++)line(x+w*.1,y+h-7-i*3,x+w*.88,y+h-7-i*3,'#74513330',1);
    }
    function hopper(x,y,w,h){poly([[x-18,y+8],[x+w+18,y+8],[x+w*.69,y+h],[x+w*.31,y+h]],metal(x,y,w,h));oval(x+w/2,y+8,w/2+18,15,'#d4d9d4');oval(x+w/2,y+8,w/2+10,10,'#373f3b');poly([[x+w*.08,y+17],[x+w*.33,y+h-2],[x+w*.38,y+h-2],[x+w*.25,y+17]],'#ffffff55');}
    function bin(x,y,w,h,level){oval(x+w/2,y+h+4,w*.62,11,'#0005');rect(x,y,w,h,metal(x,y,w,h),8);oval(x+w/2,y,w/2,13,'#e0e3dc');oval(x+w/2,y,w/2-6,9,'#39403e');if(level>0){oval(x+w/2,y+2,w/2-8,8,product.powder);oval(x+w*.5,y-3*level,w*.38,10*level,product.powder);}line(x+12,y+14,x+12,y+h-9,'#fff8',4);}
    function particles(t,x,y,w,d,kind='powder',count=70){for(let i=0;i<count;i++){const k=(i*0.61803398875+t*(kind==='grain'?0.37:0.56))%1;const dx=Math.sin(i*53.79)*(w*(.25+.75*k));const yy=y+k*d; c.globalAlpha=.35+.65*(1-k);const col=i%4===0?'#f7e4ba':product.powder;if(kind==='grain'&&product.id==='mirchi'){c.save();c.translate(x+dx,yy);c.rotate(i+t);oval(0,0,3.8,1.7,col);c.restore();}else oval(x+dx,yy,kind==='grain'?3.4:1.6,kind==='grain'?1.9:1.5,col);}c.globalAlpha=1;}
    function disk(x,y,r,t){oval(x,y,r+10,r+10,metal(x-r,y-r,2*r,2*r));oval(x,y,r,r,'#303936');c.save();c.translate(x,y);c.rotate(t*5);oval(0,0,r-8,r-8,metal(-r,-r,2*r,2*r));for(let a=0;a<12;a++){c.rotate(Math.PI/6);rect(r*.24,-4,r*.53,8,'#454d4b',2);rect(r*.30,-2,r*.42,2,'#f1eee0');}oval(0,0,r*.22,r*.22,'#59615d');oval(0,0,r*.105,r*.105,'#d4d6ca');c.restore();}
    function machine(t,active) {
      const m=product.id==='atta'?metal(237,107,260,210):grad(237,107,260,210,[product.id==='mirchi'?'#6e1f18':'#174c40',product.id==='mirchi'?'#d54234':'#308b70','#444942']);
      rect(242,292,25,86,'#3c4542',3);rect(496,292,25,86,'#3c4542',3);
      rect(235,370,295,14,'#666f69',4);rect(238,113,288,193,m,13);rect(250,126,264,167,'#fff1',9);
      hopper(302,57,150,65);
      rect(355,108,46,60,metal(355,108,46,60),3);
      oval(380,222,95,95,'#1b2420');disk(380,222,73,active?t:0);for(let i=0;i<8;i++){let a=i*Math.PI/4;oval(380+Math.cos(a)*88,222+Math.sin(a)*88,3.5,3.5,'#c2c3b9');}
      poly([[410,291],[492,291],[530,325],[451,325]],metal(410,291,120,35));rect(427,329,104,10,'#707973',2);
      rect(257,312,86,40,'#323c39',6);for(let i=0;i<8;i++)rect(261+i*10,315,4,32,'#78847e',1);
      if(active){particles(t,381,73,20,105,'grain',45);particles(t,488,336,11,43,'powder',40);}
      bin(455,383,85,41,.9);
    }
    function draw(now){
      const t=reduced?0:(now-start)/1000;
      c.clearRect(0,0,W,H);
      c.fillStyle=grad(0,0,W,H,['#27251e','#141815','#29271e']);c.fillRect(0,0,W,H);
      let glow=c.createRadialGradient(380,180,20,380,180,360);glow.addColorStop(0,'#bfa36a27');glow.addColorStop(1,'#0000');c.fillStyle=glow;c.fillRect(0,0,W,H);
      for(let i=0;i<10;i++)line(0,330+i*13,W,330+i*13,'#c2a77d10',1);
      for(let i=0;i<15;i++)line(380,270,i*110-360,440,'#c2a77d12',1);
      oval(380,398,230,26,'#0005');
      if(step===0){
        rect(230,305,300,25,metal(230,305,300,25),4);rect(254,330,252,61,'#434c48',6);rect(273,341,214,35,'#102a21',5);
        label(kg.toFixed(2)+' kg',380,367,25,'#a6ffb2');bag(308,116+Math.sin(t*2)*2,144,187,kg+' kg');
        label('DEMO MILLING CHARGE',380,80,12,'#d0bca0');label('₹'+amount.toFixed(2),380,108,26);
      }else if(step===1){
        rect(257,80,246,298,'#d8d3ca',25);rect(266,90,228,278,'#15231d',18);rect(278,114,204,234,'#f9f3e5',12);
        oval(380,177,37,37,'#2d7651');line(363,177,375,190,'white',5);line(375,190,397,164,'white',5);
        label('DEMO '+payment.toUpperCase(),380,233,20,'#243a2d');label('₹'+amount.toFixed(2),380,268,31,'#342519');label('No real payment',380,302,15,'#665d50');
      }else if(step===2){
        c.save();c.translate(300,70);c.rotate(-.55);bag(-65,-45,108,130,kg+' kg');c.restore();
        hopper(285,196,190,115);rect(361,310,38,67,metal(361,310,38,67),4);
        particles(t,380,115,30,110,'grain',100);particles(t,380,309,12,59,'grain',45);bin(325,376,110,48,.5);
      }else if(step===3){machine(t,true);}
      else if(step===4){
        const shake=Math.sin(t*14)*3;c.save();c.translate(shake,0);
        for(let j=0;j<2;j++){const y=190+j*58;rect(237,y,286,35,metal(237,y,286,35),4);oval(380,y,143,23,'#b7bcb3');oval(380,y,132,17,'#58645b');for(let i=0;i<24;i++)line(253+i*11,y-9,253+i*11,y+9,'#d8ded2',1);for(let i=0;i<5;i++)line(260,y-10+i*5,500,y-10+i*5,'#d8ded2',1);}
        c.restore();particles(t,380,96,90,95,'powder',120);particles(t+.2,380,266,85,88,'powder',110);bin(275,360,210,62,1);label(fineness+' screen',380,77,18);
      }else if(step===5){
        poly([[290,57],[470,57],[440,110],[415,153],[345,153],[320,110]],metal(290,57,180,100));particles(t,380,152,43,196,'powder',160);bin(255,358,250,65,1);oval(380,348,99,18,product.powder);oval(380,335,66,15,product.powder);label(variety,380,405,22,'#28312a');
      }else{
        bag(258,160,120,222,variety,product.powder);bag(391,134,130,248,kg+' kg',product.powder);
        oval(380,87,28,28,'#397a50');line(367,86,376,95,'white',4);line(376,95,394,77,'white',4);label('READY FOR COLLECTION',380,126,16);
      }
      if(!reduced&&playing) frame=requestAnimationFrame(draw);
    }
    draw(start+650);
    return ()=>cancelAnimationFrame(frame);
  },[step,product,variety,kg,amount,payment,fineness,playing]);
  return <canvas className="mill-canvas" ref={canvas} width={760} height={440} role="img" aria-label={'Illustration of '+variety+' milling process'} />;
}
