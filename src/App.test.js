import {fireEvent,render,screen,within} from '@testing-library/react';
import App from './App';
import {PRODUCTS,PARTS,STAGES,orderUrl} from './millingData';
import {narrationText,LANGUAGES} from './Narration';
import {chapterForTime,filmCaption,FILM_SECONDS,previewCursorPose,horizontalTurn} from './MillingFilm';
jest.mock('./CinematicScene',()=>()=> <div>Cinematic mill</div>);
const next=name=>fireEvent.click(screen.getByRole('button',{name}));
function arrival(){fireEvent.change(screen.getByLabelText('Customer name'),{target:{value:'Asha'}});next('Continue →');next('Continue →');next('50 kg');next('Continue →');for(const name of ['Clean and dust-free','Remove every small stone','Completely dry'])fireEvent.click(screen.getByRole('checkbox',{name}));}
test('fixed pricing, required checklist and receipt confirmation',()=>{
 render(<App/>);
 fireEvent.click(within(screen.getByRole('group',{name:'Choose milling service'})).getByRole('button',{name:/Turmeric/}));
 expect(screen.getAllByText('₹1,250').length).toBeGreaterThan(0);
 next('Continue →');
 expect(screen.getByRole('alert')).toHaveTextContent(/name/);
 arrival();
 next(/Weigh my batch/);
 expect(screen.getByRole('heading',{name:'Digital weighing'})).toBeInTheDocument();
 expect(screen.getAllByText('₹2,500').length).toBeGreaterThan(0);
 next(/Review receipt/);
 next(/Continue to hopper/);
 expect(screen.getByRole('alert')).toHaveTextContent(/confirm/);
 next('Cash');next('Confirm demo receipt');next(/Continue to hopper/);
 expect(screen.getByRole('heading',{name:'Pour & feed'})).toBeInTheDocument();
 next(/Inspect the mill/);expect(screen.getByRole('heading',{name:'Master cutaway'})).toBeInTheDocument();
 next(/Collect powder/);next(/Finish booking/);
 expect(screen.getByRole('heading',{name:'How can we reach you?'})).toBeInTheDocument();
 fireEvent.change(screen.getByLabelText('Mobile phone'),{target:{value:'8008203852'}});next('Continue →');
 next('Request delivery');expect(screen.getByLabelText(/Delivery address/)).toBeRequired();
 fireEvent.change(screen.getByLabelText(/Delivery address/),{target:{value:'Demo address'}});next('Continue →');next('Continue →');expect(screen.getByRole('heading',{name:'Complete your request'})).toBeInTheDocument();
});
test('camera fallback',()=>{render(<App/>);next('Use Camera');expect(screen.getByRole('status')).toHaveTextContent(/Camera unavailable/);});
test('product rates, seven stages and components, WhatsApp order detail',()=>{
 expect(PRODUCTS.map(p=>p.rate)).toEqual([10,50,50]);expect(STAGES).toHaveLength(7);expect(PARTS).toHaveLength(7);
 const url=orderUrl({name:'Asha',phone:'8008203852',product:'Besan',quantity:10,rate:10,fineness:'Fine',payment:'Cash',delivery:'Collect at shop',address:'',feedback:'',rating:5});
 expect(decodeURIComponent(url)).toContain('Milling charge: ₹100');expect(decodeURIComponent(url)).toContain('not paid');expect(url).toMatch(/^https:\/\/wa.me\/918008203852\?text=/);
});

test('three narration languages cover all seven scenes',()=>{for(const language of LANGUAGES)for(let step=0;step<7;step++)expect(narrationText(language.id,step,'Atta',25,10,'UPI','Fine').length).toBeGreaterThan(30);});

test('film timing, product-specific multilingual chapters',()=>{expect(FILM_SECONDS).toBe(56);expect(chapterForTime(0)).toBe(0);expect(chapterForTime(8)).toBe(1);expect(chapterForTime(56)).toBe(6);for(const p of PRODUCTS)for(const l of LANGUAGES)for(let i=0;i<7;i++)expect(filmCaption(l.id,p,i).length).toBeGreaterThan(15);});
test('spatial preview covers all seven workflow stages',()=>{
  render(<App/>);
  const preview=screen.getByRole('group',{name:'Preview scene'});
  expect(within(preview).getAllByRole('button')).toHaveLength(7);
  fireEvent.click(within(preview).getByRole('button',{name:'Preview Cutaway'}));
  expect(within(preview).getByRole('button',{name:'Preview Cutaway'})).toHaveAttribute('aria-pressed','true');
});

test('illustrative pointer moves to choices and clicks continue in sync with film',()=>{
 const points={start:{x:100,y:10},choice:{x:50,y:70},next:{x:35,y:150}};
 expect(previewCursorPose(0,points)).toMatchObject({x:100,y:10,selected:false});
 expect(previewCursorPose(2.1,points)).toMatchObject({x:50,y:70,selected:true,pressed:true});
 expect(previewCursorPose(5.1,points)).toMatchObject({x:35,y:150,continued:true,pressed:true});
 render(<App/>);expect(screen.getByTestId('demo-cursor')).toBeInTheDocument();
});

test('horizontal rotation hides chapter swap at 180 degrees and completes a full one-way turn',()=>{
 expect(horizontalTurn(6.8)).toBe(0);
 expect(horizontalTurn(7.4)).toBeCloseTo(56.25);
 expect(horizontalTurn(8)).toBeCloseTo(180);
 expect(horizontalTurn(8.6)).toBeCloseTo(303.75);
 expect(horizontalTurn(9.19)).toBeGreaterThan(359);
 expect(horizontalTurn(9.21)).toBe(0);
 expect(horizontalTurn(0)).toBe(0);
 expect(horizontalTurn(0,{firstPass:false})).toBeCloseTo(180);
 expect(horizontalTurn(8,{skipEntrance:true})).toBe(0);
 render(<App/>);expect(screen.getByTestId('horizontal-rotor')).toContainElement(screen.getByTestId('turn-loading'));
});
