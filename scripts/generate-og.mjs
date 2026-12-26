import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { resolveSiteUrl } from './site-files.mjs';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'images');
const FONT_DIR = path.join(ROOT, 'public', 'fonts');

const bricolage = fs.readFileSync(path.join(FONT_DIR, 'bricolage-grotesque-latin-variable.woff2')).toString('base64');
const dmSans = fs.readFileSync(path.join(FONT_DIR, 'dm-sans-latin-variable.woff2')).toString('base64');
const mark = fs.readFileSync(path.join(ROOT, 'public', 'brand', 'funngro-mark.png')).toString('base64');
const siteUrl = resolveSiteUrl('production', ROOT);
const siteHost = siteUrl.replace(/^https?:\/\//, '');

const ICONS = {
  megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  clapper:
    '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  share:
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.94"/>',
  check: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
  shield:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  sparkles:
    '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
};

function icon(name, size = 20, color = '#0b1f17', strokeWidth = 2.3) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
}

function baseStyles() {
  return `
    @font-face {
      font-family: 'Bricolage';
      src: url(data:font/woff2;base64,${bricolage}) format('woff2');
      font-weight: 200 800;
      font-style: normal;
    }
    @font-face {
      font-family: 'DM Sans';
      src: url(data:font/woff2;base64,${dmSans}) format('woff2');
      font-weight: 100 1000;
      font-style: normal;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1200px; height: 630px; overflow: hidden; }
    body {
      font-family: 'DM Sans', sans-serif;
      color: #0b1f17;
      position: relative;
    }
    .dots {
      position: absolute; inset: 0;
      background-image: radial-gradient(rgba(11,31,23,.10) 1px, transparent 1px);
      background-size: 24px 24px;
      mask-image: linear-gradient(115deg, transparent 30%, #000 100%);
      -webkit-mask-image: linear-gradient(115deg, transparent 30%, #000 100%);
    }
    .blob { position: absolute; border-radius: 999px; filter: blur(44px); }
    .frame {
      position: relative; z-index: 2;
      width: 1200px; height: 630px;
      padding: 42px 64px 38px;
      display: flex; flex-direction: column;
    }
    .top { display: flex; align-items: center; justify-content: space-between; height: 56px; flex: none; }
    .brand { display: flex; align-items: center; gap: 14px; }
    .brand img { width: 52px; height: 52px; border-radius: 15px; box-shadow: 0 12px 26px -14px rgba(11,31,23,.55); }
    .brand span { font-family: 'Bricolage', sans-serif; font-size: 40px; font-weight: 800; letter-spacing: -.055em; line-height: 1; }
    .tag {
      display: inline-flex; align-items: center; gap: 10px;
      border-radius: 999px; padding: 11px 20px;
      font-size: 15px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase;
      background: #fff; border: 1.5px solid #dbe8de; color: #196b3d;
      box-shadow: 0 10px 24px -18px rgba(11,31,23,.35);
    }
    .tag i { width: 9px; height: 9px; border-radius: 99px; background: #1e8449; display: block; }
    .main { display: flex; align-items: center; justify-content: space-between; gap: 28px; flex: 1; min-height: 0; }
    .copy { width: 660px; }
    .kicker {
      display: inline-flex; align-items: center; gap: 9px;
      font-size: 15.5px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; color: #196b3d;
    }
    .kicker i { width: 9px; height: 9px; border-radius: 99px; background: #1e8449; display: block; }
    h1 {
      font-family: 'Bricolage', sans-serif; font-weight: 700;
      font-size: 68px; line-height: 1.0; letter-spacing: -.05em; margin-top: 16px;
    }
    h1 .accent { color: #196b3d; }
    .sub { margin-top: 18px; font-size: 22.5px; line-height: 1.4; color: #2f4439; max-width: 620px; font-weight: 500; }
    .foot { display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 38px; flex: none; margin-top: 14px; }
    .chips { display: flex; align-items: center; gap: 9px; }
    .chip {
      display: inline-flex; align-items: center; gap: 7px;
      padding: 8px 14px; border-radius: 999px; font-size: 14.5px; font-weight: 700; color: #2f4439;
      background: rgba(255,255,255,.85); border: 1.5px solid rgba(11,31,23,.08); white-space: nowrap;
    }
    .chip svg { flex: none; }
    .url { font-size: 15.5px; font-weight: 700; color: #51645a; letter-spacing: -.01em; white-space: nowrap; }

    .visual { position: relative; width: 392px; flex: none; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .icon-tile { display: grid; place-items: center; border-radius: 13px; flex: none; }

    /* Floating-style info cards (laid out statically so nothing overlaps) */
    .float {
      background: #fff; border-radius: 18px; border: 1.5px solid rgba(11,31,23,.07);
      box-shadow: 0 20px 44px -24px rgba(11,31,23,.38); display: flex; align-items: center; gap: 9px;
      padding: 9px 13px 9px 9px;
    }
    .float .round { width: 34px; height: 34px; border-radius: 99px; display: grid; place-items: center; flex: none; }
    .float .t { font-size: 13.5px; font-weight: 800; line-height: 1.15; letter-spacing: -.01em; white-space: nowrap; }
    .float .s { font-size: 11px; color: #51645a; line-height: 1.2; margin-top: 1px; font-weight: 500; white-space: nowrap; }
  `;
}

function companyHtml() {
  const actions = [
    { icon: 'megaphone', tint: '#ffe9d9', title: 'Product sampling', meta: 'Proof: photo + review', status: 'Verified', statusBg: '#f0faf4', statusColor: '#196b3d', verified: true },
    { icon: 'clapper', tint: '#fff3cf', title: 'Reel for launch', meta: 'Brief-led · before publish', status: 'In review', statusBg: '#fff3cf', statusColor: '#2f4439', verified: false },
    { icon: 'share', tint: '#e3f0ff', title: 'Peer referral', meta: 'Proof: sign-up link', status: 'Verified', statusBg: '#f0faf4', statusColor: '#196b3d', verified: true },
  ];

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><style>${baseStyles()}
  body { background: linear-gradient(135deg, #f9fcf5 0%, #f2f9ee 46%, #e7f6ea 100%); }
  .blob.a { width: 470px; height: 470px; right: -130px; top: -160px; background: #d4f57f; opacity: .6; }
  .blob.b { width: 360px; height: 360px; left: -110px; bottom: -170px; background: #bfe9d0; opacity: .55; }
  h1 { font-size: 70px; }
  .visual { height: 454px; justify-content: center; gap: 10px; }
  .float-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; }
  .board {
    background: #fff; border-radius: 28px; padding: 22px;
    border: 1.5px solid rgba(11,31,23,.07);
    box-shadow: 0 34px 76px -36px rgba(11,31,23,.38), 0 6px 16px rgba(11,31,23,.05);
    width: 100%;
  }
  .board-head { display: flex; align-items: center; gap: 11px; }
  .board-head .icon-tile { width: 42px; height: 42px; background: #dcf4e6; }
  .board-title { font-family: 'Bricolage', sans-serif; font-size: 19.5px; font-weight: 700; letter-spacing: -.03em; line-height: 1.1; white-space: nowrap; }
  .board-meta { font-size: 12.5px; color: #51645a; font-weight: 600; margin-top: 2px; }
  .live {
    margin-left: auto; display: inline-flex; align-items: center; gap: 6px;
    background: #f0faf4; color: #196b3d; border-radius: 99px; padding: 6px 11px;
    font-size: 11.5px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase;
  }
  .live i { width: 7px; height: 7px; border-radius: 99px; background: #1e8449; display: block; }
  .board-headline { font-family: 'Bricolage', sans-serif; font-size: 33px; font-weight: 700; letter-spacing: -.04em; line-height: 1; color: #0b1f17; margin-top: 17px; }
  .board-sub { font-size: 13px; color: #51645a; margin-top: 6px; font-weight: 500; }
  .mini-tags { display: flex; gap: 6px; margin-top: 11px; }
  .mini-tags span { font-size: 11.5px; font-weight: 800; padding: 5px 10px; border-radius: 99px; background: #f5f8f3; border: 1.5px solid rgba(11,31,23,.07); color: #2f4439; }
  .mini-tags span.hot { background: #d4f57f; border-color: transparent; color: #0b1f17; }
  .rows { margin-top: 12px; display: flex; flex-direction: column; gap: 7px; }
  .row { display: flex; align-items: center; gap: 9px; padding: 8px 10px; border-radius: 14px; border: 1.5px solid rgba(11,31,23,.06); background: #fff; }
  .row .icon-tile { width: 32px; height: 32px; border-radius: 10px; }
  .row-title { font-size: 13px; font-weight: 800; line-height: 1.15; letter-spacing: -.01em; white-space: nowrap; }
  .row-meta { font-size: 11px; color: #51645a; margin-top: 1px; font-weight: 500; white-space: nowrap; }
  .status { margin-left: auto; display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; font-weight: 800; padding: 4px 8px; border-radius: 99px; white-space: nowrap; }
</style></head>
<body>
  <div class="dots"></div>
  <div class="blob a"></div>
  <div class="blob b"></div>
  <div class="frame">
    <div class="top">
      <div class="brand"><img src="data:image/png;base64,${mark}" alt="" /><span>funngro</span></div>
      <div class="tag"><i></i>For Brands</div>
    </div>

    <div class="main">
      <div class="copy">
        <div class="kicker"><i></i>Real youth action, not just reach</div>
        <h1>Young India doesn’t<br />just scroll.<br /><span class="accent">They act.</span></h1>
        <p class="sub">Turn youth attention into verified brand action — promotion, sampling, referrals, content and more.</p>
      </div>

      <div class="visual">
        <div class="float-row">
          <div class="float">
            <span class="round" style="background:#196b3d">${icon('users', 17, '#ffffff')}</span>
            <span><span class="t" style="font-family:'Bricolage',sans-serif;font-size:17px;letter-spacing:-.03em">12+ ways</span><br /><span class="s">to work with young India</span></span>
          </div>
          <div class="float">
            <span class="round" style="background:#d4f57f">${icon('check', 18, '#0b1f17')}</span>
            <span><span class="t">Action verified</span><br /><span class="s">Checked against the brief</span></span>
          </div>
        </div>

        <div class="board">
          <div class="board-head">
            <span class="icon-tile">${icon('megaphone', 20, '#165633')}</span>
            <div><div class="board-title">Campaign board</div><div class="board-meta">For brands · Youth actions</div></div>
            <span class="live"><i></i>Live</span>
          </div>
          <div class="board-headline">Try. Share. Refer.</div>
          <div class="board-sub">One brief, many real actions from young India.</div>
          <div class="mini-tags"><span>Sampling</span><span>Content</span><span>Referrals</span><span class="hot">+ 9 more</span></div>
          <div class="rows">
            ${actions
              .map(
                (a) => `<div class="row">
              <span class="icon-tile" style="background:${a.tint}">${icon(a.icon, 16, '#0b1f17')}</span>
              <div><div class="row-title">${a.title}</div><div class="row-meta">${a.meta}</div></div>
              <span class="status" style="background:${a.statusBg};color:${a.statusColor}">${a.verified ? icon('check', 11, '#196b3d', 2.6) : ''}${a.status}</span>
            </div>`,
              )
              .join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="foot">
      <div class="chips">
        <span class="chip">${icon('users', 16, '#196b3d')} 90 lakh+ registered users</span>
        <span class="chip">${icon('check', 16, '#196b3d')} 5,000+ brands</span>
        <span class="chip">${icon('shield', 16, '#196b3d')} Proof reviewed before payout</span>
      </div>
      <div class="url">${siteHost}</div>
    </div>
  </div>
</body></html>`;
}

function teenHtml() {
  const picks = [
    { icon: 'megaphone', tint: '#e8f9bd', title: 'Brand promotion', meta: 'Share & talk about brands' },
    { icon: 'clapper', tint: '#ffe9d9', title: 'Content creation', meta: 'Reels, posts & photos' },
    { icon: 'sparkles', tint: '#fff3cf', title: 'Surveys & sampling', meta: 'Try products, share views' },
  ];

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><style>${baseStyles()}
  body { background: linear-gradient(135deg, #fbfdf8 0%, #f4f9ee 44%, #fff3e2 100%); }
  .blob.a { width: 480px; height: 480px; right: -130px; top: -140px; background: #ffd9b8; opacity: .6; }
  .blob.b { width: 380px; height: 380px; left: -120px; bottom: -170px; background: #d4f57f; opacity: .5; }
  h1 { font-size: 64px; line-height: 1.01; }
  .sub { font-size: 22px; }
  .visual { height: 452px; }
  .visual::before {
    content: ''; position: absolute; width: 380px; height: 380px; border-radius: 99px;
    background: radial-gradient(circle, rgba(212,245,127,.85) 0%, rgba(212,245,127,0) 68%);
  }
  .phone-wrap { position: relative; z-index: 1; width: 300px; height: 404px; }
  .phone {
    position: absolute; inset: 0; background: #0b1f17; border-radius: 44px; padding: 8px;
    box-shadow: 0 42px 84px -34px rgba(11,31,23,.55), 0 8px 20px rgba(11,31,23,.12);
  }
  .screen { background: #f7faf6; height: 100%; border-radius: 37px; padding: 14px 12px 12px; overflow: hidden; position: relative; }
  .pill-time { display: flex; justify-content: space-between; align-items: center; padding: 0 7px 8px; }
  .pill-time b { font-size: 12px; letter-spacing: -.01em; }
  .notch { width: 66px; height: 16px; border-radius: 99px; background: #0b1f17; }
  .signal { width: 32px; height: 11px; border-radius: 3px; border: 1.6px solid rgba(11,31,23,.7); padding: 2px; }
  .signal i { display: block; height: 100%; width: 72%; background: #0b1f17; border-radius: 1px; }
  .app-head { display: flex; align-items: center; justify-content: space-between; padding: 0 4px; }
  .app-hi { font-size: 10.5px; color: #51645a; font-weight: 600; }
  .app-title { font-family: 'Bricolage', sans-serif; font-size: 18px; font-weight: 700; letter-spacing: -.03em; line-height: 1.15; margin-top: 1px; }
  .bell { width: 29px; height: 29px; border-radius: 99px; background: #fff; border: 1.5px solid rgba(11,31,23,.07); display: grid; place-items: center; }
  .pay {
    margin-top: 10px; border-radius: 20px; padding: 12px 14px 11px; color: #fff; position: relative; overflow: hidden;
    background: linear-gradient(140deg, #196b3d 0%, #165633 55%, #082719 100%);
  }
  .pay::after { content: ''; position: absolute; width: 104px; height: 104px; border-radius: 99px; background: rgba(212,245,127,.22); right: -32px; top: -42px; }
  .pay-label { font-size: 9.5px; font-weight: 800; letter-spacing: .13em; text-transform: uppercase; color: #d4f57f; }
  .pay-main { font-family: 'Bricolage', sans-serif; font-size: 22px; font-weight: 700; letter-spacing: -.035em; line-height: 1.05; margin-top: 4px; }
  .pay-sub { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 10px; color: rgba(255,255,255,.78); font-weight: 500; }
  .pay-sub span.arrow { width: 23px; height: 23px; border-radius: 99px; background: #d4f57f; display: grid; place-items: center; }
  .picks-head { display: flex; justify-content: space-between; align-items: center; margin: 10px 4px 6px; }
  .picks-head b { font-family: 'Bricolage', sans-serif; font-size: 14.5px; letter-spacing: -.025em; }
  .picks-head span { font-size: 10px; color: #196b3d; font-weight: 800; }
  .pick { display: flex; align-items: center; gap: 8px; background: #fff; border: 1.5px solid rgba(11,31,23,.06); border-radius: 14px; padding: 6px 7px; margin-bottom: 6px; }
  .pick .icon-tile { width: 30px; height: 30px; border-radius: 10px; }
  .pick-t { font-size: 11px; font-weight: 800; letter-spacing: -.01em; line-height: 1.15; }
  .pick-s { font-size: 9px; color: #51645a; margin-top: 1px; font-weight: 500; }
  .pick .go { margin-left: auto; width: 22px; height: 22px; border-radius: 99px; background: #f5f8f3; display: grid; place-items: center; }
</style></head>
<body>
  <div class="dots"></div>
  <div class="blob a"></div>
  <div class="blob b"></div>
  <div class="frame">
    <div class="top">
      <div class="brand"><img src="data:image/png;base64,${mark}" alt="" /><span>funngro</span></div>
      <div class="tag"><i></i>For Teens</div>
    </div>

    <div class="main">
      <div class="copy">
        <div class="kicker"><i></i>Become a Teenlancer</div>
        <h1>Earn from real<br />brand projects.<br /><span class="accent">Build skills as<br />you go.</span></h1>
        <p class="sub">Pick a project that fits you, submit your proof and get paid after approval. Joining is free.</p>
      </div>

      <div class="visual">
        <div class="phone-wrap">
          <div class="phone">
            <div class="screen">
              <div class="pill-time">
                <b>9:41</b>
                <span class="notch"></span>
                <span class="signal"><i></i></span>
              </div>
              <div class="app-head">
                <div>
                  <div class="app-hi">Hi there,</div>
                  <div class="app-title">Find your next project</div>
                </div>
                <span class="bell">${icon('sparkles', 14, '#0b1f17', 2.2)}</span>
              </div>

              <div class="pay">
                <div class="pay-label">Payouts after approval</div>
                <div class="pay-main">UPI or bank</div>
                <div class="pay-sub">
                  <span>Within 24 hours of approval</span>
                  <span class="arrow">${icon('arrow', 12, '#0b1f17', 2.6)}</span>
                </div>
              </div>

              <div class="picks-head"><b>Today’s picks</b><span>Explore</span></div>
              ${picks
                .map(
                  (p) => `<div class="pick">
                <span class="icon-tile" style="background:${p.tint}">${icon(p.icon, 15, '#0b1f17')}</span>
                <div><div class="pick-t">${p.title}</div><div class="pick-s">${p.meta}</div></div>
                <span class="go">${icon('arrow', 11, '#2f4439', 2.6)}</span>
              </div>`,
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="foot">
      <div class="chips">
        <span class="chip">${icon('check', 16, '#196b3d')} No joining fee</span>
        <span class="chip">${icon('shield', 16, '#196b3d')} Paid within 24 hrs of approval</span>
        <span class="chip">${icon('shield', 16, '#196b3d')} 12+ work categories</span>
      </div>
      <div class="url">${siteHost}/teen</div>
    </div>
  </div>
</body></html>`;
}

const targets = [
  { name: 'og-company.jpg', html: companyHtml() },
  { name: 'og-teen.jpg', html: teenHtml() },
];

const candidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);
const executablePath = candidates.find((candidate) => fs.existsSync(candidate));

const browser = await chromium.launch({
  ...(executablePath ? { executablePath } : {}),
  args: ['--force-color-profile=srgb', '--hide-scrollbars'],
});

try {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  for (const target of targets) {
    await page.setContent(target.html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const outPath = path.join(OUT_DIR, target.name);
    await page.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
    const size = fs.statSync(outPath).size;
    console.log(`[og] ${target.name}: ${size.toLocaleString('en-US')} bytes`);
  }
  await context.close();
} finally {
  await browser.close();
}
