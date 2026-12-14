import { formatCurrency } from '../../scripts/utils/money.js';


console.log('test suite: formatCurrency')
// Basic test cases: tests if the code is working
console.log('converts cents into dollars:');
if (formatCurrency(2095) === '20.95') {
  console.log('passed');
}else {
  console.log('failed')
}

// Edge cases: test with values that are tricky
console.log('works with 0:')
if (formatCurrency(0) === '0.00') {
  console.log('passed');
}else {
  console.log('failed');
}

console.log('rounds up to the nearest cent:')
if (formatCurrency(2000.5) === '20.01') {
  console.log('passed')
}else {
  console.log('failed', ` The output should be ${formatCurrency(2000.5)}`);
}

if (formatCurrency(2000.4) === '20.00') {
  console.log('passed')
}else {
  console.log('failed', ` The output should be ${formatCurrency(2000.4)}`);
}

console.log('works with negative numbers');
if (formatCurrency(-3500) === '35.00') {
  console.log('passed')
}else {
  console.log('failed')
}
