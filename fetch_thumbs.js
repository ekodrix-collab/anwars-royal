const https = require('https');
const ids = ['DWblFu2Eicp', 'DWef1EmCbNW', 'DWTiScokpmT', 'DT70OGoElPT'];

ids.forEach(id => {
  https.get(`https://www.instagram.com/p/${id}/`, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const match = data.match(/<meta property="og:image" content="(.*?)"/);
      console.log(`${id}:`, match ? match[1] : 'Not found');
    });
  });
});
