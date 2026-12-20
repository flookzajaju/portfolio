// Logical components of the projects that include architecture diagrams.
const projectFlows = {
  'space-connex': ['Next.js API', 'OAuth / RBAC', 'Drizzle ORM', 'PostgreSQL 17'],
  'smart-laundromat': ['MPU6050', 'ESP32 · 20 Hz', 'Spring Boot', ['MongoDB', 'LINE Bot']]
};

function renderArchitecture(slug, lang) {
  const flow = projectFlows[slug];
  if (!flow) return '';
  const steps = flow.map(step =>
    `<li>${[step].flat().map(label => `<span>${label}</span>`).join('')}</li>`
  ).join('');
  return `<figure class="architecture">
    <figcaption>${lang === 'th' ? 'การทำงานของระบบ' : 'System architecture'}</figcaption>
    <ol>${steps}</ol>
  </figure>`;
}
