/* Portfolio C content. Short on purpose: one line, a few bullets, proof. */
window.CM = (() => {
const items = {
  deploy: { short: 'Client deployments in 3 countries', title: 'Deploying AI in cosmetics manufacturing facilities in France, Spain and the US', meta: 'Yoshu · Project Manager · 2026',
    did: ['Led deployments end to end between C-suite clients and our tech team', 'Clients included a global fragrance and beauty leader, rolled out site by site', 'Owned contracts from drafting to payment'],
    result: 'I drafted the US project plan, built so the rollout could extend to England.' },
  trackers: { short: 'Client usage & lifecycle trackers', title: 'Client usage and lifecycle trackers', meta: 'Yoshu · 2025 to 2026',
    did: ['Built the client lifecycle tracker, from contract to payment', 'Built a product usage KPI dashboard in Excel for every client', 'Spotted falling usage at one client, re-engaged their stakeholders and moved the project to a team that would get more value from it'],
    results: ['Saved client from churn.', 'An early warning system for churn that the whole team used.'] },
  iso: { short: 'ISO 27001 & SOC 2', title: 'Getting and keeping ISO 27001 & SOC 2', meta: 'Yoshu · 2025 to 2026',
    did: ['Coordinated between every department and our certification vendor', 'Wrote and translated the privacy policy and terms of use', 'Ran recurring safety reviews and led quarterly board meetings'],
    result: 'Yoshu earned both, a requirement for our biggest client\'s full contract.', badges: [['img/soc2.png', 'SOC 2 Type II'], ['img/iso27001.png', 'ISO 27001 certified']] },
  finance: { short: 'Investor reporting & payments', title: 'Investor reporting and payments', meta: 'Yoshu · 2025 to 2026',
    did: ['Monthly financial reports for investors', 'Checked every vendor and salary payment against invoices', 'Invoicing and payment tracking in Pennylane'] },
  expo: { short: 'Two industry trade shows', title: 'Two trade shows on short notice', meta: 'Yoshu · CFIA Rennes & GLOBAL INDUSTRIE · 2026',
    did: ['Designed and printed the brochure and team shirts', 'Organized transport and coordinated vendors', 'Made the video for the stand screens'],
    results: ['My event recap became the page\'s best post of the year: 22.8% engagement.', 'I used the feedback from each show to build a company standard for all future events.'],
    imgs: [['img/li-recap.jpg', 'My GLOBAL INDUSTRIE recap, the page\'s best post of the year'], ['img/expo.jpg', 'On the stand at CFIA Rennes'], ['img/pamphlets.jpg', 'My brochures (client logos hidden)'], ['img/leaf-1.jpg', 'Brochure cover I designed']] },
  campus: { short: '33+ campus events', title: '33+ campus events', meta: 'UIC Housing, Chicago · Event & Partnership Coordinator · 2019 to 2022',
    did: ['Ran logistics, budget, vendors and on-site delivery'],
    events: [['🏀 Game-day tailgates', 'More students went to games and came back.'], ['🇫🇷 French cultural activation', 'Filled a research program two years running.'], ['🟢 Green Dot bystander training', 'Residents trained in violence prevention.'], ['📸 LinkedIn headshot day', 'Free headshots with the Career Center.']] },
  liaison: { short: 'Faculty partnerships', title: 'Faculty and staff partnerships', meta: 'UIC Housing, Chicago · Event & Partnership Coordinator · 2019 to 2022',
    did: ['Faculty and staff liaison for UIC Housing', 'Partnered with UIC senior lecturer Kathryn Engel on joint activations'] },
  trot: { short: 'The first Paris Turkey Trot', title: 'The first Paris Turkey Trot', meta: 'Community event · Paris · 2026',
    did: ['A Thanksgiving community run in its first edition'], imgs: [['img/trot.jpg', 'Event logo']] },
  linkedin: { short: '9x LinkedIn reach', title: 'Tech marketing: LinkedIn for the company and its CEO', meta: 'Yoshu · 2025 to 2026',
    did: ['Managed LinkedIn for the company page and the CEO\'s profile', 'Revived the dormant company page: built the strategy and wrote every post', 'Prepared ready-to-post content for the CTO', 'Tracked KPIs weekly in a dashboard I built'],
    stats: [['Impressions\n645 → 5,853', '9x'], ['Clicks\n26 → 474', '18x'], ['Engagements\n5 → 146', '29x'], ['Click-through rate\n4.0% → 8.1%', '2x']], statsNote: 'Company page: Nov 2025 to Apr 2026, compared with the 6 months before I took over.',
    result: 'Reach up 9x and click-through rate doubled from 4% to 8.1%, above the 3 to 5% B2B benchmark.',
    imgs: [['img/li-ceo-levers.jpg', 'On the CEO\'s profile: 50 reactions, 5 comments, 2 reposts'], ['img/li-ceo-team.jpg', 'On the CEO\'s profile: a post on team culture'], ['img/li-map.jpg', 'On the company page: where Yoshu operates']],
    chart: { m: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'], imp: [423, 575, 884, 1040, 1971, 960], clk: [27, 41, 45, 38, 168, 155], posts: [1, 3, 0, 1, 4, 1] } },
  blogs: { short: '9 B2B articles, 3 published', title: 'Nine B2B articles on industrial AI', meta: 'Yoshu · 2026 · Written by me', focus: { green: 'b6', pharma: 'b7' },
    did: ['Each written for a target buyer and funnel stage', 'Manufacturing, pharma and sustainability topics'],
    result: 'More visibility for the company, with three articles live on yoshu.ai.',
    articles: [
      ['The MTTR Killer: How Yoshu Turns Hours of Troubleshooting into Seconds', 'Industrial operations don\'t need more documentation. They need instant access to validated, contextual operational knowledge.', 'Published · Mar 2026', 'https://www.yoshu.ai/blog/the-mttr-killer-how-yoshu-turn-hours-of-troubleshooting-into-seconds'],
      ['The Silver Tsunami: Using AI to Document and Scale Tribal Knowledge', 'Your factory\'s most valuable asset isn\'t the machinery, it\'s the decades of "unwritten" expertise stored in the heads of your senior technicians.', 'Published · Feb 2026', 'https://www.yoshu.ai/blog/the-silver-tsunami-using-ai-to-document-and-scale-tribal-knowledge-across-your-workforce'],
      ['Beyond the Hype: Why Standard RAG Is Too Unpredictable for Critical Industrial Procedures', 'In industrial environments, "close enough" isn\'t safe. It\'s a liability.', 'Published · Feb 2026', 'https://www.yoshu.ai/blog/beyond-the-hype-why-standard-rag-is-too-unpredictable-for-critical-industrial-procedures'],
      ['The AI Tipping Point in Pharma: Why Waiting Is No Longer an Option', 'The question for most organizations is no longer whether AI has value.', 'Draft', 'img/articles/b7|5'],
      ['Shadow AI on the Factory Floor: Why Banning ChatGPT Won\'t Work', 'Shadow AI is not, in the end, a technology problem.', 'Draft', 'img/articles/b9|5'],
      ['Why One-Size-Fits-All AI Is Losing on the Factory Floor', 'The first phase of enterprise AI rewarded horizontal reach. The next phase is rewarding depth.', 'Draft', 'img/articles/b8|5'],
      ['Solving the Skill Gap: How Work Instructions Reduce Training Time by 50%', 'Skills gaps aren\'t just an HR headache. They are a strategic risk.', 'Draft', 'img/articles/b4|3'],
      ['The Factory Director\'s Guide: From Kick-off to Global Rollout in Under 24 Weeks', 'Scaling dies when decisions slow down.', 'Draft', 'img/articles/b5|6'],
      ['Building AI for the Long Term: Why Sustainability Can\'t Be an Afterthought', 'Business and sustainability are no longer separate conversations.', 'Draft', 'img/articles/b6|4']
    ] },
  newsletter: { short: 'Investor newsletter', title: 'The monthly investor newsletter', meta: 'Yoshu · 2025 to 2026',
    did: ['Wrote and sent it every month', 'Prepared the key figures from our Excel data'], mock: 'newsletter' },
  rebrand: { short: 'Rebrand & ROI calculator', title: 'A new website and an ROI calculator', meta: 'Yoshu · 2025',
    did: ['Redesigned the website during the rebrand', 'Built the ROI calculator used with clients and investors'],
    flip: ['img/site-old.jpg', 'img/site-new.jpg'], imgs: [['img/roi.jpg', 'The ROI calculator']] },
  brandstorm: { short: 'L\'Oréal Brandstorm', title: 'L\'Oréal Brandstorm: Folix', meta: 'Team Menova · 2025',
    did: ['Pitched a sustainable men\'s hair regrowth concept', 'Sized the market and built cost, pricing and margin projections', 'Built the marketing strategy and repurchase-rate KPI'], imgs: [['img/brandstorm-team.jpg', 'Team Menova at L\'Oréal Brandstorm 2025'], ['img/folix-market.jpg', 'Market sizing, product costs and margins'], ['img/brandstorm-sketch.jpg', 'Product and packaging concept sketches'], ['img/folix.jpg', 'The Folix concept'], ['img/folix-2.jpg', 'Sustainability, inclusivity and AI personalization']] },
  lvmh: { short: 'Inside LVMH Certificate', title: 'Inside LVMH Certificate', meta: 'LVMH · December 2026',
    did: ['Completed the Inside LVMH Certificate: the LVMH ecosystem, the fundamentals of the luxury industry and its key challenges', 'Specialized in Creation & Branding and in Operations & Supply Chain'],
    imgs: [['img/lvmh-certificate.jpg', 'Inside LVMH Certificate, December 2026']] },
  luxury: { short: 'Luxury membership sales', title: 'Luxury membership sales', meta: 'LifeTime, Chicago · 2022',
    did: ['Sold premium memberships at a luxury athletic club', 'Managed the pipeline in CRM', 'Hit daily, weekly and monthly targets'] },
  research: { short: '12+ person research team', title: 'Leading a transatlantic research team', meta: 'UIC with EPSS & IAE Gustave Eiffel (UPEC), Paris · 2021 to 2022',
    did: ['Led a bilingual team of 12+ across Chicago and Paris', 'Two-year virtual exchange with IAE Gustave Eiffel and EPSS, funded by the FACE Foundation with French Embassy support', 'Presented our findings at a Coventry University webinar', 'Awarded a Transatlantic Mobility Program scholarship'],
    result: 'Praised by the US Embassy in Paris and L\'Oréal.',
    imgs: [['img/paris-cohort.jpg', 'Our cohort at Paris City Hall'], ['img/epss-door.jpg', 'Meeting our French partners at EPSS in Paris']] },
  thesis: { short: 'Thesis: Decarbonizing at the Dock', title: 'Decarbonizing at the Dock', meta: 'MSc thesis · Audencia · 2025 · with Katia Irazoqui',
    why: 'Real conversations with industry professionals, a working grasp of emerging energy technologies, and clear recommendations.',
    did: ['Recruited and interviewed 16 maritime professionals through cold calls, conventions and on-site visits', 'Researched shore power, hydrogen, batteries, nuclear and hybrid energy for ports', 'Coded every interview to map how ports perceive, prepare for and implement decarbonization'],
    results: ['Port decarbonization depends as much on funding, trust and coordination between stakeholders as on technology.', 'We recommended a shared national roadmap, hybrid energy solutions and scaled-up training programs.'],
    imgs: [['img/thesis.jpg', 'Thesis defense cover']] },
  cna: { short: '6 years in healthcare', title: 'Six years in healthcare', meta: 'Certified Nursing Assistant · Morris, Illinois · 2016 to 2022',
    why: 'Six years in a regulated, patient-facing setting where protocols, documentation and calm under pressure come first. Useful context for pharma, health and science teams.',
    did: ['Patient care alongside my BS in Biological Sciences', 'Essential worker on the COVID unit during the pandemic'] },
  ispe: { short: 'ISPE student member', title: 'ISPE student member', meta: 'International Society for Pharmaceutical Engineering',
    why: 'Staying up to date on industry innovations.',
    did: ['Student member of ISPE, the global professional society for pharmaceutical manufacturing and engineering'], badges: [['img/ispe.png', 'ISPE student member']] }
};

const roles = [
  { id: 'pm', title: 'Project Manager', items: ['deploy', 'trackers', 'iso', 'research', 'finance'] },
  { id: 'events', title: 'Event & Partnerships Manager', items: ['expo', 'campus', 'liaison'] },
  { id: 'marketing', title: 'Marketing Manager', items: ['linkedin', 'lvmh', 'blogs', 'newsletter', 'rebrand', 'brandstorm'] }
];

const sectors = [
  { id: 'saas', title: 'Tech & SaaS', items: ['deploy', 'linkedin', 'blogs', 'iso'] },
  { id: 'luxury', title: 'Luxury & beauty', items: ['lvmh', 'luxury', 'deploy', 'brandstorm'] },
  { id: 'sports', title: 'Sports', items: ['campus', 'luxury'] },
  { id: 'pharma', title: 'Pharma & health', items: ['blogs', 'cna', 'ispe'] },
  { id: 'green', title: 'Sustainability', items: ['thesis', 'blogs', 'brandstorm'] }
];

const highlights = [['9x', 'LinkedIn reach in 6 months', 'linkedin'], ['33+', 'events delivered', 'campus'], ['12+', 'person bilingual team led', 'research'], ['2', 'company-wide certifications earned (ISO & SOC 2)', 'iso']];

/* [label, place, start year, end year, kind] kind: w work, s study */
const timeline = [
  ['Nursing Assistant (CNA)', 'Morris, Illinois', 2016, 2022, 'w'],
  ['Event & Partnership Coordinator', 'UIC, Chicago', 2019, 2022, 'w'],
  ['BS Biological Sciences', 'UIC, Chicago', 2018, 2022, 's'],
  ['Membership Sales', 'LifeTime, Chicago', 2022, 2022, 'w'],
  ['English Teaching Assistant', 'TAPIF, Rouen', 2022, 2024, 'w'],
  ['MSc International Management & Business', 'Audencia, Nantes · Valedictorian', 2024, 2025, 's'],
  ['Project Manager', 'Yoshu, Paris · Promoted from Chief of Staff Intern', 2025, 2026, 'w'],
  ['Inside LVMH Certificate', 'LVMH · Creation & Branding, Operations & Supply Chain', 2026, 2026, 's']
];

const tools = [['Excel', 'excel'], ['PowerPoint', 'powerpoint'], ['Notion', 'notion'], ['Twenty CRM', 'twenty'], ['Canva', 'canva'], ['Claude', 'claude'], ['Pennylane', ''], ['JSON', '{ }']];
const toolkit = ['Project management', 'Stakeholder management', 'Event logistics', 'KPI dashboards', 'Vendor coordination', 'Financial reporting'];

const ui = { loc: 'en-US', why: 'Why it matters', result: 'Result', mostRel: 'Most relevant here', readOn: 'Read on yoshu.ai ↗', readDraft: 'Read the draft →', next: 'Next photo ↻', enlarge: 'Enlarge', flipCap: 'Tap to flip: before and after', flipAria: 'Flip between the old and new website', oldSite: 'The old website', newSite: 'The redesigned website', before: 'Before', after: 'After', kImp: 'Impressions', kClk: 'Clicks', kPosts: 'Posts (right axis)', chartCap: 'Monthly reach from my KPI dashboard, Nov 2025 to Apr 2026', chartAria: 'LinkedIn impressions, clicks and posts per month, November 2025 to April 2026. Impressions rose from 423 to a peak of 1,971 in March.', nlCap: 'Recreated with sample figures to keep company data confidential' };

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function chartSVG(c) {
  const X0 = 52, X1 = 468, Y0 = 26, Y1 = 236, n = c.m.length, bw = (X1 - X0) / n;
  const x = i => X0 + bw * (i + .5), yl = v => Y1 - (v / 2000) * (Y1 - Y0), yr = v => Y1 - (v / 4) * (Y1 - Y0);
  const path = (vals, f) => { const p = vals.map((v, i) => [x(i), f(v)]); let s = `M${p[0][0]},${p[0][1]}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c2 = p[i + 1], d = p[i + 2] || c2; s += ` C${b[0] + (c2[0] - a[0]) / 6},${b[1] + (c2[1] - a[1]) / 6} ${c2[0] - (d[0] - b[0]) / 6},${c2[1] - (d[1] - b[1]) / 6} ${c2[0]},${c2[1]}`; } return s; };
  let g = '';
  [0, 500, 1000, 1500, 2000].forEach(v => { g += `<line x1="${X0}" x2="${X1}" y1="${yl(v)}" y2="${yl(v)}" class="ch-grid"/><text x="${X0 - 8}" y="${yl(v) + 4}" text-anchor="end">${v ? v.toLocaleString(ui.loc) : 0}</text>`; });
  [0, 1, 2, 3, 4].forEach(v => { g += `<text x="${X1 + 8}" y="${yr(v) + 4}">${v}</text>`; });
  c.posts.forEach((v, i) => { if (v) g += `<rect x="${x(i) - bw * .28}" y="${yr(v)}" width="${bw * .56}" height="${Y1 - yr(v)}" rx="5" class="ch-bar"/>`; g += `<text x="${x(i)}" y="${Y1 + 20}" text-anchor="middle" class="ch-m">${c.m[i]}</text>`; });
  const ip = path(c.imp, yl);
  g += `<path d="${ip} L${x(n - 1)},${Y1} L${x(0)},${Y1} Z" class="ch-area"/><path d="${ip}" class="ch-imp"/><path d="${path(c.clk, yl)}" class="ch-clk"/>`;
  c.imp.forEach((v, i) => { g += `<circle cx="${x(i)}" cy="${yl(v)}" r="5" class="ch-dimp"/><text x="${x(i)}" y="${yl(v) - 11}" text-anchor="middle" class="ch-v">${v.toLocaleString(ui.loc)}</text>`; });
  c.clk.forEach((v, i) => { g += `<circle cx="${x(i)}" cy="${yl(v)}" r="4" class="ch-dclk"/>`; });
  return `<div class="cs-pics"><figure class="chart"><svg viewBox="0 0 520 266" role="img" aria-label="${esc(ui.chartAria)}">${g}</svg><figcaption class="ch-key"><span><i class="k-imp"></i>${ui.kImp}</span><span><i class="k-clk"></i>${ui.kClk}</span><span><i class="k-bar"></i>${ui.kPosts}</span></figcaption></figure><p class="stack-cap"><span>${ui.chartCap}</span></p></div>`;
}

const stackHTML = imgs => `<div class="stack${imgs.length === 1 ? ' single' : ''}">${imgs.map(([s, c], k) => `<figure style="--k:${k}"><img src="${s}" alt="${esc(c)}" loading="lazy"></figure>`).join('')}</div><p class="stack-cap"><span>${esc(imgs[0][1])}</span>${imgs.length > 1 ? `<button class="shuffle" type="button">${ui.next}</button>` : ''}<button class="zoom" type="button">${ui.enlarge}</button></p>`;
function caseHTML(id, ctx) {
  const it = items[id]; if (!it) return '';
  let t = `<p class="cs-meta">${esc(it.meta)}</p>${it.why ? `<p class="cs-why"><b>${ui.why}</b>${esc(it.why)}</p>` : ''}<ul>${it.did.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (it.stats) t += `<div class="cs-stats">${it.stats.map(([k, v]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join('')}</div><p class="cs-note">${esc(it.statsNote)}</p>`;
  if (it.events) t += `<div class="cs-events">${it.events.map(([n, r]) => `<div><b>${esc(n)}</b><span>${esc(r)}</span></div>`).join('')}</div>`;
  if (it.badges) t += `<div class="cs-badges">${it.badges.map(([s, c]) => `<img src="${s}" alt="${esc(c)}" title="${esc(c)}">`).join('')}</div>`;
  (it.results || (it.result ? [it.result] : [])).forEach(r => { t += `<p class="cs-result"><b>${ui.result}</b>${esc(r)}</p>`; });
  if (it.link) t += `<p class="cs-link"><a href="${it.link[0]}" target="_blank" rel="noopener">${esc(it.link[1])} ↗</a></p>`;
  let pics = '';
  if (it.chart) pics = chartSVG(it.chart).replace(/<\/div>$/, it.imgs ? `<div class="cs-posts">${stackHTML(it.imgs)}</div></div>` : '</div>');
  else if (it.flip) pics = `<div class="cs-pics"><button class="flip" type="button" aria-label="${ui.flipAria}"><span class="fl-in"><span class="fl-f"><img src="${it.flip[0]}" alt="${ui.oldSite}"><em>${ui.before}</em></span><span class="fl-b"><img src="${it.flip[1]}" alt="${ui.newSite}"><em>${ui.after}</em></span></span></button><p class="stack-cap"><span>${ui.flipCap}</span></p>${it.imgs ? `<figure class="mini"><img src="${it.imgs[0][0]}" alt="${esc(it.imgs[0][1])}"><figcaption>${esc(it.imgs[0][1])}</figcaption></figure>` : ''}</div>`;
  else if (it.mock === 'newsletter') pics = `<div class="cs-pics"><div class="nl"><div class="nl-h"><b>Yoshu's Investor Newsletter</b><span>Monthly update</span></div><p class="nl-p">Dear Investors, here is our monthly snapshot.</p><h5>Key figures</h5><div class="nl-g"><div><small>Total ARR</small><b>€150k</b></div><div><small>New ARR signed</small><b>€40k</b></div><div><small>Avg. contract value</small><b>€50k</b></div><div><small>Total clients</small><b>4</b></div><div><small>Under deployment</small><b>2</b></div><div><small>Avg. contract length</small><b>2 years</b></div></div><h5>This month</h5><ul><li>New site live at a client plant</li><li>Certification audit completed</li><li>Two trade shows confirmed</li></ul></div><p class="stack-cap"><span>${ui.nlCap}</span></p></div>`;
  else if (it.imgs) pics = `<div class="cs-pics">${stackHTML(it.imgs)}</div>`;
  let h = `<div class="cs${pics ? ' has-pics' : ''}"><div class="cs-txt">${t}</div>${pics}</div>`;
  if (it.articles) { const fk = it.focus && it.focus[ctx]; let arts = it.articles; if (fk) arts = [...arts.filter(a => a[3].includes('/' + fk + '|')), ...arts.filter(a => !a[3].includes('/' + fk + '|'))]; h = `<div class="cs"><div class="cs-txt">${t}</div></div><div class="arts">${arts.map(([ti, q, st, src]) => { const pub = src.startsWith('http'), foc = fk && src.includes('/' + fk + '|'); return `<article class="art${pub ? ' pub' : ''}${foc ? ' focus' : ''}">${foc ? `<span class="fo">${ui.mostRel}</span>` : ''}<span class="st">${esc(st)}</span><h4>${esc(ti)}</h4><blockquote>${esc(q)}</blockquote>${pub ? `<a href="${src}" target="_blank" rel="noopener">${ui.readOn}</a>` : `<button class="read" data-pages="${src}" data-title="${esc(ti)}" data-st="${esc(st)}">${ui.readDraft}</button>`}</article>`; }).join('')}</div>`; }
  return h;
}

const stickers = [
  ['Motorsport', '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" class="k-w"/><circle cx="100" cy="100" r="84" class="k-i"/><g transform="translate(58 34)"><rect width="5" height="96" class="k-w"/><g class="k-w"><rect x="5" y="2" width="16" height="13"/><rect x="37" y="2" width="16" height="13"/><rect x="69" y="2" width="16" height="13"/><rect x="21" y="15" width="16" height="13"/><rect x="53" y="15" width="16" height="13"/><rect x="5" y="28" width="16" height="13"/><rect x="37" y="28" width="16" height="13"/><rect x="69" y="28" width="16" height="13"/><rect x="21" y="41" width="16" height="13"/><rect x="53" y="41" width="16" height="13"/></g></g><text x="100" y="160" text-anchor="middle" class="k-t k-3" font-size="15">MOTORSPORT</text></svg>'],
  ['D1 cheer captain', '<svg viewBox="0 0 200 200"><path d="M100 10l24 50 54 6-40 37 11 54-49-28-49 28 11-54-40-37 54-6z" class="k-3 k-st" stroke-width="12" stroke-linejoin="round" paint-order="stroke"/><text x="100" y="100" text-anchor="middle" class="k-d k-ti" font-size="32">D1</text><text x="100" y="122" text-anchor="middle" class="k-t k-ti" font-size="12">CHEER CAPTAIN</text></svg>'],
  ['Dance', '<svg viewBox="0 0 200 200"><rect x="10" y="30" width="180" height="140" rx="70" class="k-w"/><rect x="20" y="40" width="160" height="120" rx="60" class="k-4"/><g class="k-i"><ellipse cx="78" cy="112" rx="13" ry="10"/><rect x="88" y="52" width="5" height="62"/><ellipse cx="122" cy="102" rx="13" ry="10"/><rect x="132" y="42" width="5" height="62"/><path d="M88 52l49-10v12l-49 10z"/></g><text x="100" y="148" text-anchor="middle" class="k-t k-ti" font-size="16">DANCE</text></svg>'],
  ['Travel', '<svg viewBox="0 0 200 200"><g transform="rotate(-8 100 100)"><rect x="8" y="52" width="184" height="96" rx="12" class="k-w"/><rect x="14" y="58" width="172" height="84" rx="8" class="k-2"/><rect x="14" y="58" width="172" height="20" rx="8" class="k-i"/><rect x="14" y="70" width="172" height="8" class="k-i"/><text x="22" y="72" class="k-t k-wt" font-size="11">BOARDING PASS</text><text x="22" y="112" class="k-d k-ii" font-size="24">CHI</text><path d="M72 104h22m-6-5l6 5-6 5" fill="none" stroke="#000" stroke-opacity=".7" stroke-width="2.5" stroke-linecap="round"/><text x="98" y="112" class="k-d k-ii" font-size="24">PAR</text><text x="22" y="132" class="k-t k-ii" font-size="10">TRAVEL</text><path d="M150 82v56" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/><g class="k-i"><rect x="158" y="88" width="3" height="44"/><rect x="164" y="88" width="1.5" height="44"/><rect x="168" y="88" width="4" height="44"/><rect x="175" y="88" width="2" height="44"/></g></g></svg>'],
  ['Sustainability', '<svg viewBox="0 0 200 200"><path d="M100 14c56 18 78 70 52 118-20 36-74 44-100 14C22 112 40 36 100 14z" class="k-1 k-st" stroke-width="14" stroke-linejoin="round" paint-order="stroke"/><path d="M62 158C86 116 108 86 136 56M92 112l-22-8M112 86l-6-24M118 96l22 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="34" y="168" width="140" height="26" rx="13" class="k-w"/><text x="104" y="186" text-anchor="middle" class="k-t k-ii" font-size="14">SUSTAINABILITY</text></svg>'],
  ['Pharma & science', '<svg viewBox="0 0 200 200"><rect x="14" y="14" width="172" height="172" rx="40" class="k-w"/><rect x="24" y="24" width="152" height="152" rx="32" class="k-b"/><path d="M84 40h32M90 40v34l-30 58a12 12 0 0 0 11 18h58a12 12 0 0 0 11-18l-30-58V40" fill="#fff" stroke="#000" stroke-opacity=".7" stroke-width="5" stroke-linejoin="round"/><path d="M68 120h64l9 18a8 8 0 0 1-7 12H66a8 8 0 0 1-7-12z" class="k-3"/><text x="100" y="174" text-anchor="middle" class="k-t k-ii" font-size="13">PHARMA &amp; SCIENCE</text></svg>'],
  ['NYT Games', '<svg viewBox="0 0 200 200"><rect x="22" y="10" width="156" height="156" rx="20" class="k-w"/><rect x="32" y="18" width="136" height="136" rx="12" class="k-4"/><rect x="42" y="26" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="65" y="26" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="88" y="26" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="111" y="26" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="134" y="26" width="23" height="23" class="k-i" stroke="#1e2235" stroke-width="2"/><rect x="42" y="49" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="65" y="49" width="23" height="23" class="k-i" stroke="#1e2235" stroke-width="2"/><rect x="88" y="49" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="111" y="49" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="134" y="49" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="42" y="72" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="65" y="72" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="88" y="72" width="23" height="23" class="k-i" stroke="#1e2235" stroke-width="2"/><rect x="111" y="72" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="134" y="72" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="42" y="95" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="65" y="95" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="88" y="95" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="111" y="95" width="23" height="23" class="k-i" stroke="#1e2235" stroke-width="2"/><rect x="134" y="95" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="42" y="118" width="23" height="23" class="k-i" stroke="#1e2235" stroke-width="2"/><rect x="65" y="118" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="88" y="118" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="111" y="118" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="134" y="118" width="23" height="23" class="k-w" stroke="#1e2235" stroke-width="2"/><rect x="30" y="160" width="140" height="30" rx="15" class="k-i"/><text x="100" y="181" text-anchor="middle" class="k-t k-wt" font-size="15">NYT GAMES</text></svg>'],
  ['Podcasts', '<svg viewBox="0 0 200 200"><circle cx="100" cy="92" r="82" class="k-w"/><circle cx="100" cy="92" r="72" class="k-2"/><rect x="84" y="44" width="32" height="56" rx="16" fill="#fff"/><path d="M70 84a30 30 0 0 0 60 0M100 114v18M84 134h32" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M56 70a48 48 0 0 1 88 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/><rect x="38" y="166" width="124" height="28" rx="14" class="k-i"/><text x="100" y="186" text-anchor="middle" class="k-t k-wt" font-size="15">PODCASTS</text></svg>']
];

return { items, roles, sectors, highlights, timeline, toolkit, tools, caseHTML, stickers, esc, ui };
})();
