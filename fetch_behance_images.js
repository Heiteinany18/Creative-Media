import https from 'https';

https.get('https://www.behance.net/davidmphande', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
      const imgRegex = /https:\/\/mir-s3-cdn-cf\.behance\.net\/projects\/404\/[a-zA-Z0-9_.-]+/g;
      const imgs = data.match(imgRegex);
      console.log("Images found:", imgs ? [...new Set(imgs)].slice(0, 12) : "None");
  });
}).on('error', (e) => {
  console.error(e);
});
