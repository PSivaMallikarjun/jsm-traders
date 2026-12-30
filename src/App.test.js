import {fireEvent, render, screen} from '@testing-library/react';
import App from './App';
import {getSteps, PRODUCTS, orderUrl} from './millingData';
jest.mock('./MillScene',()=>()=> <div>Animated milling illustration</div>);
test('selects spices and changes stages, quantity and price',()=>{
  render(<App/>);
  fireEvent.click(screen.getByRole('button',{name:/Turmeric/}));
  expect(screen.getByRole('heading',{name:/dried roots/})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'50 kg'}));
  expect(screen.getByText('₹250')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:/Next/}));
  expect(screen.getByRole('heading',{name:'Confirm payment'})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Cash'}));
  expect(screen.getByRole('button',{name:'Cash'})).toHaveAttribute('aria-pressed','true');
  fireEvent.click(screen.getByRole('button',{name:/Packing/}));
  expect(screen.getByRole('heading',{name:'Pack and dispatch'})).toBeInTheDocument();
});
test('fallback without device camera',()=>{
  render(<App/>);
  fireEvent.click(screen.getByRole('button',{name:/Use Camera/}));
  expect(screen.getByRole('status')).toHaveTextContent(/Camera unavailable/);
});
test('all products have seven stages and WhatsApp link contains order details',()=>{
  for(const product of PRODUCTS) expect(getSteps(product,product.options[0],'Fine')).toHaveLength(7);
  const url=orderUrl({name:'Asha',phone:'8008203852',product:'Besan',quantity:10});
  expect(url).toMatch(/^https:\/\/wa.me\/918008203852\?text=/);
  expect(decodeURIComponent(url)).toContain('Quantity: 10 kg');
});
