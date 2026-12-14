import { formatCurrency } from '../../../scripts/utils/money.js';

// to create a test suite we are going to use a function called describe('test suite name', () => {created test})
// it() is another function in jasmine to create a test
// expect() lets us compare a value to another value
describe('Test suite: formatCurrency', () => {
  it('Converts cents into dollars', () => {
    expect(formatCurrency(2095)).toEqual('20.95');
  });

  it('Works with 0', () => {
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('Rounds up to the nearest cent', () => {
    expect(formatCurrency(2000.5)).toEqual('20.01');
    expect(formatCurrency(2000.4)).toEqual('20.00');
  });
});