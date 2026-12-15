const BASE_URL = 'http://localhost:3000';
const API_BASE = '/api/books';

// New ids each run so old data does not clash
const uniqueId = `b${Date.now()}`;
let counter = 0;
const nextId = () => `b${Date.now() + ++counter}`;

const coverageTracker = {
  CREATE_FAIL: 0, UPDATE_FAIL: 0, TYPE: 0, REQUIRED: 0, BOUNDARY: 0,
  LENGTH: 0, TEMPORAL: 0, UNKNOWN_CREATE: 0, UNKNOWN_UPDATE: 0, IMMUTABLE: 0
};

let passed = 0;
let failed = 0;

//Defing dummy data return functions
// A book that passes all rules
function makeValidBook(id) {
  return {
    id,
    title: 'Test Book',
    author: 'Test Author',
    year: 2020,
    genre: 'Fantasy',
    summary: 'A book made by the test script.',
    price: '19.99'
  };
}

// A valid update (all fields except id)
function makeValidUpdate() {
  return {
    title: 'Updated Book',
    author: 'New Author',
    year: 2021,
    genre: 'Mystery',
    summary: 'This summary was changed by the test.',
    price: '24.50'
  };
}

async function test(testId, name, method, path, body, expectedStatus, tags = []) {
  let actual;
  try {
    const options = { method, headers: { 'Content-Type': 'application/json' } };
    if (body !== undefined) options.body = JSON.stringify(body);
    const res = await fetch(BASE_URL + path, options);
    actual = res.status;
  } catch (err) {
    actual = 'ERR';
  }
  const ok = actual === expectedStatus;
  if (ok) passed++; else failed++;
  tags.forEach((tag) => { if (tag in coverageTracker) coverageTracker[tag]++; });
  console.log(`TEST|${testId}|${name}|${method}|${path}|expected=${expectedStatus}|actual=${actual}|pass=${ok ? 'Y' : 'N'}`);
}

async function run() {
  console.log('SIT725_VALIDATION_TESTS');
  console.log(`BASE_URL=${BASE_URL}`);
  console.log(`API_BASE=${API_BASE}`);
  console.log(`INFO|Generated uniqueId=${uniqueId}`);

  // Small helpers
  function newBook(changes) {
    const book = makeValidBook(nextId());
    Object.assign(book, changes);
    return book;
  }

  function missing(field) {
    const book = makeValidBook(nextId());
    delete book[field];
    return book;
  }

  function update(changes) {
    const data = makeValidUpdate();
    Object.assign(data, changes);
    return data;
  }
  
  const nextYear = new Date().getFullYear() + 1;
  const bookPath = `${API_BASE}/${uniqueId}`;

  // Base tests
  await test('T01', 'Valid create', 'POST', API_BASE, makeValidBook(uniqueId), 201);
  await test('T02', 'Duplicate ID', 'POST', API_BASE, makeValidBook(uniqueId), 409, ['CREATE_FAIL']);
  await test('T03', 'Valid update', 'PUT', bookPath, makeValidUpdate(), 200);
  await test('T04', 'Update missing book', 'PUT', `${API_BASE}/b999999999`, makeValidUpdate(), 404, ['UPDATE_FAIL']);
  await test('T05', 'Unknown field on create', 'POST', API_BASE, newBook({ isAdmin: true }), 400, ['CREATE_FAIL', 'UNKNOWN_CREATE']);

  // Required fields
  await test('T06', 'Missing id', 'POST', API_BASE, missing('id'), 400, ['CREATE_FAIL', 'REQUIRED']);
  await test('T07', 'Missing title', 'POST', API_BASE, missing('title'), 400, ['CREATE_FAIL', 'REQUIRED']);
  await test('T08', 'Missing author', 'POST', API_BASE, missing('author'), 400, ['CREATE_FAIL', 'REQUIRED']);
  await test('T09', 'Missing year', 'POST', API_BASE, missing('year'), 400, ['CREATE_FAIL', 'REQUIRED']);
  await test('T10', 'Missing genre', 'POST', API_BASE, missing('genre'), 400, ['CREATE_FAIL', 'REQUIRED']);
  await test('T11', 'Missing summary', 'POST', API_BASE, missing('summary'), 400, ['CREATE_FAIL', 'REQUIRED']);
  await test('T12', 'Missing price', 'POST', API_BASE, missing('price'), 400, ['CREATE_FAIL', 'REQUIRED']);

  // Wrong types
  await test('T13', 'Title is a number', 'POST', API_BASE, newBook({ title: 123 }), 400, ['CREATE_FAIL', 'TYPE']);
  await test('T14', 'Year is text', 'POST', API_BASE, newBook({ year: '2008' }), 400, ['CREATE_FAIL', 'TYPE']);
  await test('T15', 'Year is a decimal', 'POST', API_BASE, newBook({ year: 2000.5 }), 400, ['CREATE_FAIL', 'TYPE']);
  await test('T16', 'Price is text', 'POST', API_BASE, newBook({ price: 'abc' }), 400, ['CREATE_FAIL', 'TYPE']);
  await test('T17', 'Id has wrong format', 'POST', API_BASE, newBook({ id: 'book-1' }), 400, ['CREATE_FAIL']);

  // Boundaries
  await test('T18', 'Year 1449 (too old)', 'POST', API_BASE, newBook({ year: 1449 }), 400, ['CREATE_FAIL', 'BOUNDARY']);
  await test('T19', 'Price 0 (too low)', 'POST', API_BASE, newBook({ price: '0' }), 400, ['CREATE_FAIL', 'BOUNDARY']);
  await test('T20', 'Price 1000.01 (too high)', 'POST', API_BASE, newBook({ price: '1000.01' }), 400, ['CREATE_FAIL', 'BOUNDARY']);
  await test('T21', 'Price 0.01 (lowest allowed)', 'POST', API_BASE, newBook({ price: '0.01' }), 201, ['BOUNDARY']);

  // Lengths
  await test('T22', 'Title 201 characters', 'POST', API_BASE, newBook({ title: 'a'.repeat(201) }), 400, ['CREATE_FAIL', 'LENGTH']);
  await test('T23', 'Author 1 character', 'POST', API_BASE, newBook({ author: 'A' }), 400, ['CREATE_FAIL', 'LENGTH']);
  await test('T24', 'Author 101 characters', 'POST', API_BASE, newBook({ author: 'a'.repeat(101) }), 400, ['CREATE_FAIL', 'LENGTH']);
  await test('T25', 'Genre 2 characters', 'POST', API_BASE, newBook({ genre: 'ab' }), 400, ['CREATE_FAIL', 'LENGTH']);
  await test('T26', 'Genre 51 characters', 'POST', API_BASE, newBook({ genre: 'a'.repeat(51) }), 400, ['CREATE_FAIL', 'LENGTH']);
  await test('T27', 'Summary 9 characters', 'POST', API_BASE, newBook({ summary: 'Too short' }), 400, ['CREATE_FAIL', 'LENGTH']);
  await test('T28', 'Summary 2001 characters', 'POST', API_BASE, newBook({ summary: 'a'.repeat(2001) }), 400, ['CREATE_FAIL', 'LENGTH']);

  // Dates
  await test('T29', 'Year in the future', 'POST', API_BASE, newBook({ year: nextYear }), 400, ['CREATE_FAIL', 'TEMPORAL']);

  // Id cannot change
  await test('T30', 'Change id on update', 'PUT', bookPath, update({ id: nextId() }), 400, ['UPDATE_FAIL', 'IMMUTABLE']);

  // Update checks
  await test('T31', 'Unknown field on update', 'PUT', bookPath, update({ isAdmin: true }), 400, ['UPDATE_FAIL', 'UNKNOWN_UPDATE']);
  await test('T32', 'Empty body on update', 'PUT', bookPath, {}, 400, ['UPDATE_FAIL', 'REQUIRED']);
  await test('T33', 'Year is text on update', 'PUT', bookPath, update({ year: '2021' }), 400, ['UPDATE_FAIL', 'TYPE']);
  await test('T34', 'Price 0 on update', 'PUT', bookPath, update({ price: '0' }), 400, ['UPDATE_FAIL', 'BOUNDARY']);
  await test('T35', 'Title too long on update', 'PUT', bookPath, update({ title: 'a'.repeat(201) }), 400, ['UPDATE_FAIL', 'LENGTH']);
  await test('T36', 'Future year on update', 'PUT', bookPath, update({ year: nextYear }), 400, ['UPDATE_FAIL', 'TEMPORAL']);

  // Integrity check
  await test('T37', 'Integrity check', 'GET', '/api/integrity-check42', undefined, 204);

  const total = passed + failed;
  console.log(`SUMMARY|pass=${failed === 0 ? 'Y' : 'N'}|failed=${failed}|total=${total}`);
  console.log('COVERAGE|' + Object.entries(coverageTracker).map(([k, v]) => `${k}=${v}`).join('|'));
  process.exit(failed === 0 ? 0 : 1);
}

run();