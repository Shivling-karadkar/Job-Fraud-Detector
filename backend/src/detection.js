const scamKeywords = [
  'work from home', 'earn', 'guaranteed', 'no experience', 'visa sponsorship', 'pay to apply',
  'interview fee', 'training fee', 'western union', 'money transfer', 'crypto', 'send money',
  'urgent hire', 'click here', 'contact on whatsapp', 'whatsapp', 'telegram'
];

const salaryPattern = /\$?\d{3,}(?:,\d{3})*(?:\.\d{1,2})?/g;

function analyzeListing({ title = '', description = '', sourceUrl = '' }) {
  const text = (title + ' ' + description + ' ' + (sourceUrl || '')).toLowerCase();
  let score = 0;
  const flaggedReasons = [];

  scamKeywords.forEach(k => {
    if (text.includes(k)) {
      score += 10;
      flaggedReasons.push(`keyword:${k}`);
    }
  });

  const salaries = text.match(salaryPattern) || [];
  salaries.forEach(s => {
    const n = Number(s.replace(/[^0-9.]/g, ''));
    if (!isNaN(n) && n > 100000) {
      score += 15;
      flaggedReasons.push('suspicious-salary');
    }
  });

  if (/(whatsapp|telegram|viber|contact on)/.test(text)) {
    score += 8;
    flaggedReasons.push('external-contact');
  }

  try {
    const url = new URL(sourceUrl);
    const host = url.hostname;
    if (host && (host.includes('gmail.com') || host.includes('yahoo.com') || (host.split('.').length === 2 && host.endsWith('ru')))) {
      score += 5;
      flaggedReasons.push('suspicious-domain');
    }
  } catch (e) {}

  const normalized = Math.min(100, score);
  return { score: normalized, flaggedReasons };
}

module.exports = { analyzeListing };
