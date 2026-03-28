import https from 'https';

https.get('https://www.behance.net/davidmphande', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const regex = /"name":"([^"]+)","url":"([^"]+)"/g;
    let match;
    const results = [];
    while ((match = regex.exec(data)) !== null) {
      results.push({ name: match[1], url: match[2].replace(/\\u002F/g, '/') });
    }
    console.log(JSON.stringify(results.slice(0, 10), null, 2));
  });
}).on('error', (e) => {
  console.error(e);
});
