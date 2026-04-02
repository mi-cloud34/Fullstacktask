const fetch = require('node-fetch');
(async () => {
  const res = await fetch('http://localhost:3001/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: '{ __schema { types { name } } }' }),
  });
  const json = await res.json();
  console.log(JSON.stringify(json, null, 2));
})();