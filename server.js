/**
 * Precizen Engineering Redesign — Independent Local Development Server
 * Zero external dependencies (uses Node.js built-in http, fs, path modules).
 *
 * Serves static files on http://localhost:3000 AND provides real local API
 * endpoints that validate and record submissions to ./data/:
 *   POST /api/enquiry     -> ./data/enquiries.json
 *   POST /api/newsletter  -> ./data/newsletter.json
 *
 * Note: For production email delivery, replace the file-write handlers below
 * with your SMTP / Nodemailer / SendGrid / Resend / CRM integration.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 100 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
}

function appendRecord(filename, record) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const filePath = path.join(DATA_DIR, filename);
  let records = [];
  if (fs.existsSync(filePath)) {
    try {
      records = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      if (!Array.isArray(records)) records = [];
    } catch (_) {
      records = [];
    }
  }
  records.push(record);
  fs.writeFileSync(filePath, JSON.stringify(records, null, 2), 'utf8');
}

function sendJson(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  // ---- Independent Enquiry Endpoint ----
  if (req.method === 'POST' && urlPath === '/api/enquiry') {
    try {
      const body = JSON.parse(await readBody(req));
      const fullName = String(body.fullName || '').trim();
      const mobile = String(body.mobile || '').replace(/\s+/g, '');
      const email = String(body.email || '').trim();
      const subject = String(body.subject || '').trim();
      const message = String(body.message || '').trim();

      if (fullName.length < 2 || !/^\+?[0-9]{10,15}$/.test(mobile) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || subject.length < 2 || message.length < 10) {
        return sendJson(res, 400, { ok: false, error: 'Validation failed on server.' });
      }

      const id = 'PE-' + Date.now().toString(36).toUpperCase();
      appendRecord('enquiries.json', {
        id,
        fullName,
        mobile,
        email,
        subject,
        message,
        language: body.language || 'en',
        receivedAt: new Date().toISOString(),
      });
      return sendJson(res, 201, { ok: true, id });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: 'Invalid request body.' });
    }
  }

  // ---- Independent Newsletter Endpoint ----
  if (req.method === 'POST' && urlPath === '/api/newsletter') {
    try {
      const body = JSON.parse(await readBody(req));
      const email = String(body.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { ok: false, error: 'Invalid email address.' });
      }
      appendRecord('newsletter.json', {
        email,
        subscribedAt: new Date().toISOString(),
      });
      return sendJson(res, 201, { ok: true });
    } catch (_) {
      return sendJson(res, 400, { ok: false, error: 'Invalid request body.' });
    }
  }

  // ---- Static File Serving (safe path containment) ----
  const safePath = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(ROOT, safePath === '/' ? 'index.html' : safePath);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('404 Not Found');
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`\nPrecizen Engineering redesign running locally at:`);
  console.log(`  PC:     http://localhost:${PORT}/`);
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`  Phone:  http://${net.address}:${PORT}/  (${name})`);
      }
    }
  }
  console.log(`\nLocal enquiry storage:     ./data/enquiries.json`);
  console.log(`Local newsletter storage:  ./data/newsletter.json\n`);
});
