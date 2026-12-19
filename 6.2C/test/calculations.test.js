const expect = require('chai').expect;
const { getBookAge } = require('../utils/calculations');

describe('getBookAge() calculation function', function () {

  it('returns the correct age for a valid year', function () {
    const age = getBookAge(2008, 2026);
    expect(age).to.equal(18);
  });

  it('returns 0 when the book was published this year (edge case)', function () {
    const age = getBookAge(2026, 2026);
    expect(age).to.equal(0);
  });

  it('throws an error when the year is not a number', function () {
    const callWithText = function () {
      getBookAge('hello', 2026);
    };
    expect(callWithText).to.throw('Published year must be a whole number');
  });

  it('throws an error when the year is in the future', function () {
    const callWithFutureYear = function () {
      getBookAge(2030, 2026);
    };
    expect(callWithFutureYear).to.throw('Published year cannot be in the future');
  });
});
