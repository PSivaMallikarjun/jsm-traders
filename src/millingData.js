export const PRODUCTS = [
  { id: 'atta', title: 'Atta', native: 'పిండి', heading: 'From whole grain to fresh flour.', input: 'whole wheat', output: 'wheat atta', color: '#D97706', powder: '#e9c99a', photo: 'steel-mill.webp', machine: 'Stainless steel flour mill', options: ['Wheat atta','Besan','Maize flour','Jowar flour','Bajra flour','Rice flour'] },
  { id: 'turmeric', title: 'Turmeric', native: 'పసుపు', heading: 'From dried roots to golden powder.', input: 'dried turmeric', output: 'turmeric powder', color: '#B67B04', powder: '#f6bc28', photo: 'red-green-mills.webp', machine: 'Red and green milling units', options: ['Turmeric powder'] },
  { id: 'mirchi', title: 'Mirchi', native: 'మిరప', heading: 'From dried chillies to vibrant spice.', input: 'dried red chilli', output: 'red chilli powder', color: '#B83D27', powder: '#e04a29', photo: 'red-green-mills.webp', machine: 'Red and green milling units', options: ['Red chilli powder'] },
];
const inputs = {'Wheat atta':'whole wheat',Besan:'chana dal','Maize flour':'maize','Jowar flour':'jowar','Bajra flour':'bajra','Rice flour':'rice'};
export function getSteps(product, variety, fineness) {
  const input = inputs[variety] || product.input;
  const output = variety.toLowerCase();
  return [
    { title: 'Weigh the batch', short: 'Weigh', marker: 'Digital weighing scale', description: 'The bag of '+input+' is weighed. The displayed demo milling charge is calculated from the batch weight.' },
    { title: 'Confirm payment', short: 'Payment', marker: 'UPI / cash counter', description: 'Choose UPI or cash to preview a payment confirmation. No money is charged in this demonstration.' },
    { title: 'Feed the hopper', short: 'Hopper', marker: 'Feed hopper', description: 'The prepared '+input+' is poured into the hopper and fed into the milling chamber.' },
    { title: 'Grind the '+input, short: 'Milling', marker: 'Grinding chamber', description: 'Inside the mill, rotating grinding parts break down the '+input+' into smaller particles. The cutaway is illustrative.' },
    { title: 'Sieve and grade', short: 'Sieving', marker: 'Grading sieve', description: 'Particles pass through a screen suited to the selected '+fineness.toLowerCase()+' texture.' },
    { title: 'Collect the '+output, short: 'Output', marker: 'Collection bin', description: 'The freshly ground '+output+' is collected in a container, ready to pack.' },
    { title: 'Pack and dispatch', short: 'Packing', marker: 'Packed order', description: 'The finished powder is packed, labelled and ready for collection. The demo batch is complete.' },
  ];
}
export function orderUrl({name,phone,product,quantity}) {
  return 'https://wa.me/918008203852?text='+encodeURIComponent('Hello JSM Traders, I would like to request a milling order.\nName: '+name.trim()+'\nPhone: '+phone.trim()+'\nProduct: '+product+'\nQuantity: '+quantity+' kg\nPlease confirm the price and availability.');
}
