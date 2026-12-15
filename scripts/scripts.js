/* ── DROPDOWN ─────────────────────────────────────────────── */
function toggleDropdown() {
  document.getElementById('navDropdown').classList.toggle('open');
}
document.addEventListener('click', function(e) {
  const dd = document.getElementById('navDropdown');
  if (dd && !dd.contains(e.target)) dd.classList.remove('open');
});

/* ── FADE IN ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade').forEach(el => observer.observe(el));
});

/* ── i18n ─────────────────────────────────────────────────── */
const translations = {
  en: {
    'nav.about':    'About',
    'nav.projects': 'Projects',
    'nav.skills':   'Skills',
    'nav.contact':  'Contact',
    'nav.download': 'Download',
    'nav.resume':   'Resume',
    'nav.cover':    'Cover Letter',

    'hero.name': 'Sugyeong (Lisu) Lee',
    'hero.sub':  "I'm a data analyst with a BCIT diploma — I work with messy datasets, build models, and turn numbers into something people can actually use.",
    'hero.btn1': 'View Projects',
    'hero.btn2': 'Get in Touch',

    'hero.card.label': 'Latest Project',
    'hero.card.desc':  'Analyzed 800K+ crime records from the LAPD open data portal to identify spatial and temporal patterns across neighborhoods.',
    'hero.card.link':  'View Project →',

    'about.title': 'About Me',
    'about.p1':    "Hi, I'm Lisu — a data analyst based in Bucheon, South Korea. I graduated from BCIT in Vancouver with a Computer Information Technology diploma, where I built a foundation in Python, SQL, and data visualization.",
    'about.p2':    "I enjoy finding patterns in messy datasets and turning them into clear stories that help people make better decisions, and I'm especially interested in user behavior and business metrics. I'm looking for an entry-level or internship role in data analytics.",

    'about.meta.education':        'Education',
    'about.meta.location':         'Location',
    'about.meta.location.val':     'Bucheon, South Korea',
    'about.meta.languages':        'Languages',
    'about.meta.languages.val':    'Korean, English',
    'about.meta.interests':        'Interests',
    'about.meta.interests.val':    'Data Storytelling',
    'about.meta.availability':     'Availability',
    'about.meta.availability.val': 'Open to opportunities',

    'projects.title':          'Projects',
    'projects.lacrime.desc':   "End-to-end data science project on the City of Los Angeles' public crime dataset — from raw data cleaning and EDA through to a multi-class machine learning model predicting crime type across ~790K LAPD incident records.",
    'projects.lacrime.result': 'Random Forest achieved 0.587 accuracy and 0.942 ROC-AUC across 15 crime types',
    'projects.soon':           'Coming Soon',
    'projects.soon.desc':      'Next project in progress.',

    'skills.title': 'Skills',
    'skills.cat1':  'Languages & Query',
    'skills.cat2':  'Libraries & Frameworks',
    'skills.cat3':  'Visualization & BI',

    'contact.title':    'Contact',
    'contact.subtitle': 'Get in Touch',

    'footer': '© 2026 Sugyeong (Lisu) Lee &nbsp;·&nbsp; <a href="https://github.com/lisu-lee">GitHub</a> &nbsp;·&nbsp; <a href="https://www.linkedin.com/in/lisu-lee">LinkedIn</a>',
  },

  ko: {
    'nav.about':    '소개',
    'nav.projects': '프로젝트',
    'nav.skills':   '스킬',
    'nav.contact':  '연락처',
    'nav.download': '다운로드',
    'nav.resume':   '이력서',
    'nav.cover':    '자기소개서',

    'hero.name': '이수경',
    'hero.sub':  'BCIT에서 데이터 분석을 공부했고, 복잡한 데이터셋에서 의미 있는 패턴을 찾아 사람들이 실제로 활용할 수 있는 인사이트로 만드는 작업을 해왔습니다.',
    'hero.btn1': '프로젝트 보기',
    'hero.btn2': '연락하기',

    'hero.card.label': '최근 프로젝트',
    'hero.card.desc':  'LAPD 공개 데이터 포털의 범죄 기록 80만 건 이상을 분석하여 지역별·시간대별 패턴을 파악했습니다.',
    'hero.card.link':  '프로젝트 보기 →',

    'about.title': '소개',
    'about.p1':    '안녕하세요, 이수경입니다. 캐나다 밴쿠버의 BCIT에서 Computer Information Technology 학위를 마쳤고, Python, SQL, 데이터 시각화를 중심으로 데이터 분석을 공부했습니다. 현재는 한국에서 데이터 분야 취업을 준비하고 있습니다.',
    'about.p2':    '복잡한 데이터에서 패턴을 찾아 의사결정에 도움이 되는 명확한 이야기로 풀어내는 것을 좋아하며, 특히 사용자 행동과 비즈니스 지표에 관심이 많습니다. 신입 또는 인턴 데이터 분석가 포지션을 찾고 있습니다.',

    'about.meta.education':        '학력',
    'about.meta.location':         '위치',
    'about.meta.location.val':     '경기도 부천',
    'about.meta.languages':        '언어',
    'about.meta.languages.val':    '한국어, 영어',
    'about.meta.interests':        '관심 분야',
    'about.meta.interests.val':    '데이터 스토리텔링',
    'about.meta.availability':     '구직 현황',
    'about.meta.availability.val': '구직 중',

    'projects.title':          '프로젝트',
    'projects.lacrime.desc':   'LA시 공개 범죄 데이터셋을 활용한 엔드-투-엔드 데이터 사이언스 프로젝트입니다. 약 79만 건의 LAPD 사건 기록을 대상으로 데이터 정제와 탐색적 분석을 거쳐 범죄 유형을 예측하는 다중 분류 머신러닝 모델을 구축했습니다.',
    'projects.lacrime.result': 'Random Forest 모델: 정확도 0.587, ROC-AUC 0.942 (15개 범죄 유형)',
    'projects.soon':           '준비 중',
    'projects.soon.desc':      '다음 프로젝트를 진행 중입니다.',

    'skills.title': '스킬',
    'skills.cat1':  '언어 & 쿼리',
    'skills.cat2':  '라이브러리 & 프레임워크',
    'skills.cat3':  '시각화 & BI',

    'contact.title':    '연락처',
    'contact.subtitle': '연락하기',

    'footer': '© 2026 이수경 &nbsp;·&nbsp; <a href="https://github.com/lisu-lee">GitHub</a> &nbsp;·&nbsp; <a href="https://www.linkedin.com/in/lisu-lee">LinkedIn</a>',
  }
};

function setLang(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key];
    }
  });

  const heroName = document.getElementById('hero-name');
  const navName  = document.getElementById('nav-name');
  if (heroName) heroName.textContent = translations[lang]['hero.name'];
  if (navName)  navName.textContent  = translations[lang]['hero.name'];

  const footer = document.getElementById('footer-text');
  if (footer) footer.innerHTML = translations[lang]['footer'];

  document.documentElement.lang = lang === 'ko' ? 'ko' : 'en';

  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-ko').classList.toggle('active', lang === 'ko');

  try { localStorage.setItem('portfolio-lang', lang); } catch(e) {}
}

document.addEventListener('DOMContentLoaded', function() {
  let savedLang = 'en';
  try { savedLang = localStorage.getItem('portfolio-lang') || 'en'; } catch(e) {}
  if (savedLang === 'ko') setLang('ko');
});