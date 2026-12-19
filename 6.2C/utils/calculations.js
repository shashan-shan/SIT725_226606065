// Works out how many years old a book is
function getBookAge(publishedYear, currentYear) {
  const isYearNumber = Number.isInteger(publishedYear);
  if (!isYearNumber) {
    throw new Error('Published year must be a whole number');
  }

  if (publishedYear > currentYear) {
    throw new Error('Published year cannot be in the future');
  }

  const age = currentYear - publishedYear;
  return age;
}

module.exports = { getBookAge };
