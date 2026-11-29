const http = require('http');

function fetch(url, options = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const req = http.request(
      {
        hostname: u.hostname,
        port: u.port,
        path: u.pathname + u.search,
        method: options.method || 'GET',
        headers: options.headers || {},
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
      }
    );
    req.on('error', reject);
    if (options.body) req.write(options.body);
    req.end();
  });
}

async function runTests() {
  const baseUrl = 'http://127.0.0.1:3005';
  console.log('=== STARTING LIVE QA TEST SUITE ON ' + baseUrl + ' ===');

  const tests = [
    { name: 'Homepage (/)', path: '/', expectedStatus: 200, checks: ['Uday Badhe', 'Full Stack Developer', 'id="hero"', 'id="about"', 'id="skills"', 'id="projects"', 'id="experience"', 'id="learning"', 'id="certifications"', 'id="contact"'] },
    { name: 'Case Study: SmartHire', path: '/projects/smarthire', expectedStatus: 200, checks: ['SmartHire', 'Java 21', 'Spring Boot', 'Gemini AI', 'Back to All Projects'] },
    { name: 'Case Study: StorePulse', path: '/projects/storepulse', expectedStatus: 200, checks: ['StorePulse', 'TypeScript', 'Row-Level Lock', 'Live Deployment'] },
    { name: 'Case Study: Hotel Automation', path: '/projects/hotel-automation-system', expectedStatus: 200, checks: ['Hotel Automation System', 'Private Client Repository', 'Razorpay'] },
    { name: 'Case Study: RestaurantOS', path: '/projects/restaurantos', expectedStatus: 200, checks: ['RestaurantOS', 'QR Table Token', 'Recipe-Based'] },
    { name: 'Invalid Route (404 Page)', path: '/projects/invalid-project-xyz', expectedStatus: 404, checks: ['404 ERROR', 'Page Not Found', 'Return to Uday.dev Home'] },
    { name: 'Robots.txt', path: '/robots.txt', expectedStatus: 200, checks: ['User-Agent: *', 'Disallow: /api/', 'Sitemap:'] },
    { name: 'Sitemap.xml', path: '/sitemap.xml', expectedStatus: 200, checks: ['<urlset', '/projects/smarthire', '/projects/storepulse', '/projects/hotel-automation-system', '/projects/restaurantos'] },
    { name: 'Resume PDF', path: '/resume/Uday_Badhe_Resume.pdf', expectedStatus: 200, checks: ['%PDF'] },
  ];

  let passed = 0;
  for (const t of tests) {
    try {
      const res = await fetch(baseUrl + t.path);
      const isStatusOk = res.status === t.expectedStatus;
      let areChecksOk = true;
      for (const str of t.checks) {
        if (!res.body.includes(str)) {
          areChecksOk = false;
          console.error(`  FAIL [${t.name}]: Missing expected string "${str}"`);
        }
      }
      if (isStatusOk && areChecksOk) {
        console.log(`  PASS: [${t.name}] Status: ${res.status}`);
        passed++;
      } else {
        console.error(`  FAIL: [${t.name}] Status: ${res.status} (expected ${t.expectedStatus})`);
      }
    } catch (e) {
      console.error(`  ERROR: [${t.name}] ->`, e.message);
    }
  }

  // API Tests
  console.log('\n--- Contact Form API Tests ---');
  try {
    // 1. Valid payload
    const apiRes1 = await fetch(baseUrl + '/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Live QA Bot', email: 'qa@uday.dev', subject: 'Live Verification', message: 'Testing the live contact form endpoint.' }),
    });
    const data1 = JSON.parse(apiRes1.body);
    console.log(`  POST /api/contact (Valid): Status ${apiRes1.status}, success = ${data1.success}, previewMode = ${data1.previewMode}`);
    if (apiRes1.status === 200 && data1.success) passed++;

    // 2. Honeypot drop
    const apiRes2 = await fetch(baseUrl + '/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Spam Bot', email: 'spam@bot.com', subject: 'Buy Ads', message: 'Spam body', honeypot: 'bot_filled_value' }),
    });
    const data2 = JSON.parse(apiRes2.body);
    console.log(`  POST /api/contact (Honeypot): Status ${apiRes2.status}, success = ${data2.success}`);
    if (apiRes2.status === 200 && data2.success) passed++;

    // 3. Invalid payload
    const apiRes3 = await fetch(baseUrl + '/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '', email: 'not-an-email', subject: '', message: '' }),
    });
    const data3 = JSON.parse(apiRes3.body);
    console.log(`  POST /api/contact (Validation fail): Status ${apiRes3.status}, errors = ${Object.keys(data3.errors || {}).join(', ')}`);
    if (apiRes3.status === 400 && data3.errors) passed++;
  } catch (e) {
    console.error('  API Test Error:', e.message);
  }

  console.log(`\n=== QA AUDIT COMPLETE: ${passed} / 12 TESTS PASSED ===\n`);
}

runTests();
