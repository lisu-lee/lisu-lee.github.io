const ko = {
  'nav.projects': '프로젝트',
  'nav.skills': '스킬',
  'nav.contact': '연락처',

  'bc.home': '홈',
  'bc.projects': '프로젝트',

  'hdr.sub': 'LAPD 원본 데이터에서 시작해 범죄 유형을 예측하는 튜닝된 다중 분류 모델까지, 데이터 사이언스 전 과정을 다룬 프로젝트입니다.',
  'hdr.github': 'GitHub에서 보기',

  'ov.label': '프로젝트 개요',
  'ov.dataset': '데이터셋',
  'ov.dataset.sub': '범죄 데이터 2020년 – 현재',
  'ov.scale': '규모',
  'ov.scale.val': '약 100만 건',
  'ov.scale.sub': '정제 후 약 79만 1천 행',
  'ov.goal': '목표',
  'ov.goal.val': '범죄 유형 예측',
  'ov.goal.sub': '15개 클래스 분류',
  'ov.viz': '시각화',
  'ov.viz.badge': 'Tableau Public 대시보드 ↓',
  'db.label': '인터랙티브 대시보드',
  'db.note': 'Tableau Public으로 제작했습니다.',
  'db.open': '전체 화면으로 보기 ↗',
  'ov.desc': '로스앤젤레스시는 2020년 이후 신고된 모든 범죄 사건을 공개하고 있습니다. 이 프로젝트는 실제 환경에서 수집된 이 원본 데이터를 정제, 탐색적 분석, 변수 선택, 머신러닝까지 전체 파이프라인에 적용하여, 범죄가 발생한 상황만으로 범죄 유형을 얼마나 정확히 예측할 수 있는지 확인합니다.',

  'pl.label': '파이프라인',
  'pl.s1.num': '1단계',
  'pl.s1.name': '데이터 정제',
  'pl.s1.desc': '원본 100만 건의 기록을 파싱·정규화하고 파생 변수를 생성',
  'pl.s2.num': '2단계',
  'pl.s2.name': '탐색적 분석 (EDA)',
  'pl.s2.desc': '지역·시간·피해자 특성별 범죄 패턴 분석',
  'pl.s3.num': '3단계',
  'pl.s3.name': '변수 선택',
  'pl.s3.desc': '4가지 방법으로 가장 강력한 예측 변수 도출',
  'pl.s4.num': '4단계',
  'pl.s4.name': '모델링',
  'pl.s4.desc': '3개 모델 × 3가지 리샘플링 전략, GridSearchCV로 튜닝',

  'p1.label': '1단계 — 데이터 정제',
  'p1.title': '원본 1,004,991건에서 분석 가능한 깨끗한 데이터셋으로',
  'p1.ch': '과제',
  'p1.h3': '원본 데이터의 상태',
  'p1.li1': '날짜와 시간 컬럼이 문자열로 저장되어 있어, 파싱과 정규화를 거쳐 YEAR, MONTH, DAY_OF_WEEK, TIME_PERIOD를 추출해야 했습니다.',
  'p1.li2': '피해자 나이에 유효하지 않은 값(0, 음수, 120 초과)과 문자열·숫자 혼합 타입이 있었습니다.',
  'p1.li3': '피해자의 성별·출신 코드를 전체 라벨로 변환했습니다 (예: "H" → "Hispanic/Latin/Mexican").',
  'p1.li4': 'MO 코드(범행 수법)는 쉼표로 구분된 정수 형태여서, 사람이 읽을 수 있는 설명 조회 테이블과 결합했습니다.',
  'p1.li5': '무기 및 장소 필드에 결측치가 많았지만(무기 약 67%), "무기 없음" 자체가 의미 있는 정보이므로 그대로 유지했습니다.',
  'p1.out': '<strong>결과:</strong> 상위 15개 범죄 유형으로 필터링한 후 약 79만 건이 남았습니다. 이 유형들이 전체 사건의 대부분을 차지하면서 분류 과제를 다루기 쉬운 규모로 유지해 줍니다. 파생 변수를 포함해 총 35개 컬럼입니다.',

  'p2.label': '2단계 — 탐색적 데이터 분석',
  'p2.title': '시간, 장소, 피해자에서 드러난 주요 패턴',
  'f1.label': '범죄 최다 지역',
  'f1.desc': 'LAPD Central 관할 구역이 일관되게 사건 수 1위입니다. 유동 인구가 많고 토지 이용이 복합적인 밀집 도심지입니다.',
  'f2.label': '가장 많은 요일',
  'f2.val': '금요일',
  'f2.desc': '금요일이 하루 평균 약 640건으로 가장 많고, 다른 요일은 580~615건입니다. 하루 평균으로 보면 평일과 주말은 거의 같습니다.',
  'f3.label': '피해자 최다 연령대',
  'f3.val': '30 – 35세',
  'f3.desc': '피해자는 30–35세가 가장 많고, 중앙값은 37세입니다(나이가 유효한 658,740건 기준). 미성년자(17세 미만)는 비중은 작지만 뚜렷한 별도 집단입니다.',
  'f4.label': '최다 범죄 유형',
  'f4.val': '차량 도난',
  'f4.desc': '도난 차량 사건이 전체의 약 11%로 가장 많고, 단순 폭행(약 8%)과 신원 도용(약 6%)이 뒤를 잇습니다.',
  'p2.hl': '<strong>예상 밖의 발견:</strong> 계절 변동은 예상보다 훨씬 약했습니다. 월별 범죄 건수가 놀라울 만큼 일정했고, 여름철에 급증하는 현상도 없었습니다. 이는 이후 모델 결과에서 시간 관련 변수가 장소·상황 변수보다 낮은 비중을 차지한 것을 예고하는 결과였습니다.',

  'p3.label': '3단계 — 변수 선택',
  'p3.title': '범죄 유형을 실제로 예측하는 변수는 무엇인가?',
  'fs.h1': '방법',
  'fs.h2': '주요 예측 변수',
  'fs.h3': '핵심 결과',
  'fs.r1.m': '분산 필터',
  'fs.r1.f': '분산이 거의 없는 컬럼 제거 (예: Part_Type 플래그)',
  'fs.r1.v': '노이즈 제거',
  'fs.r2.m': '상관관계',
  'fs.r2.f': '장소 코드, 무기 코드, 피해자 출신 — 타깃과 높은 상관관계',
  'fs.r2.v': '장소가 중요',
  'fs.r3.m': '카이제곱',
  'fs.r3.f': '장소 유형, 무기 유형, 피해자 성별 — 통계적으로 유의',
  'fs.r3.v': '상황 &gt; 시간',
  'fs.r4.m': '상호 정보량',
  'fs.r4.f': '장소 코드와 무기 코드가 상위를 차지하고 시간 변수는 하위권',
  'fs.r4.v': '위 결과 재확인',
  'p3.hl': '<strong>4가지 방법 모두에서 일관된 결과:</strong> 장소 유형(범죄가 발생한 곳 — 길거리, 주차장, 주거지), 사용된 무기, 피해자 특성이 범죄 유형의 가장 강력한 예측 변수입니다. 시간대나 요일 같은 시간 변수는 일관되게 낮은 순위였습니다. 범죄가 <em>언제</em> 발생했는지보다 <em>어디서</em>, <em>어떻게</em> 발생했는지가 <em>어떤 종류</em>의 범죄인지를 훨씬 더 잘 알려 줍니다.',

  'p4.label': '4단계 — 모델링 및 평가',
  'p4.title': '3개 모델 × 3가지 리샘플링 전략 = 9가지 조합',
  'p4.intro': '범죄 유형은 심하게 불균형합니다. 절도 하나만으로도 전체 기록에서 과도한 비중을 차지합니다. 정확도와 공정성 사이의 트레이드오프를 파악하기 위해, 각 모델마다 세 가지 클래스 균형 전략을 비교했습니다.',
  'rt.model': '모델',
  'rt.resamp': '리샘플링',
  'rt.acc': '정확도',
  'rt.orig': '원본',
  'rt.under': '언더샘플링',
  'p4.note': '지표별 최고 성능이 강조되어 있습니다. 전체 표에는 9가지 조합이 모두 포함되며, 여기서는 대표적인 행만 표시했습니다.',

  'en.label': '엔지니어링 노트',
  'en.title': '작업 중 발견하고 해결한 문제들',
  'en.n1': '<code>liblinear</code> → <code>saga</code> solver 교체 — 처음 계획했던 solver는 3개 이상의 클래스를 가진 다중 분류 문제를 지원하지 않습니다. Logistic Regression 학습 중 이를 발견하고, 다항(multinomial) 분류를 기본 지원하는 <code>saga</code>로 변경했습니다.',
  'en.n2': '<strong>학습 데이터 서브샘플링</strong> — SVM은 데이터셋이 커질수록 학습 시간이 급격히 늘어납니다(약 79만 행). 그래서 튜닝과 최종 모델 학습에는 층화 추출한 20,000행 샘플을 사용했고, 평가는 전체 테스트 세트 158,202행으로 했습니다. 이 트레이드오프는 직접 측정했습니다. 전체 학습 데이터 632,807행으로 학습한 Random Forest는 정확도 0.636, 매크로 F1 0.535로, 샘플 기반 결과(0.587, 0.473)보다 높았습니다. 따라서 이 페이지의 수치는 전체 데이터로 학습했을 때보다 낮게 나왔을 가능성이 큽니다.',
  'en.n3': '<strong>재현성 수정</strong> — <code>mutual_info_classif</code>를 <code>random_state</code> 인자 없이 호출해서, 실행할 때마다 변수 중요도 순위가 조용히 달라지고 있었습니다. 시드를 고정해 실험 전반에서 일관된 변수 선택이 이루어지도록 수정했습니다.',

  'tk.label': '결론',
  'tk.klabel': '핵심 요약',
  'tk.title': '원본 데이터로 학습한 Random Forest가 가장 좋았지만, SMOTE 결과도 나름의 의미를 지닙니다.',
  'tk.body': '전체적으로 가장 좋은 모델은 <strong>불균형 데이터로 학습한 Random Forest</strong>였습니다(정확도 0.587, ROC-AUC 0.942). 하지만 SMOTE로 균형을 맞춰 학습하면 정확도는 소폭 떨어지는 대신 macro F1이 0.473에서 0.483으로 개선되었습니다. 이는 모델이 우세한 범죄 유형만 잘 맞히는 것이 아니라, <strong>희귀한 범죄 유형에 대해서도 더 공평해졌다</strong>는 뜻입니다. 어느 쪽이 "더 낫다"고 할 수 있는지는 활용 목적에 따라 달라집니다. 전체 성능을 볼 것인지, 모든 클래스에 대한 공정성을 볼 것인지의 문제입니다. 이는 무승부가 아니라, 짚고 넘어갈 가치가 있는 실제 트레이드오프입니다.',

  'foot.repo': 'GitHub 저장소',
  'foot.back': '← 포트폴리오로 돌아가기'
};

function setLang(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    // 첫 실행 때 영어 원문을 저장해 둠
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    const key = el.dataset.i18n;
    el.innerHTML = (lang === 'ko' && ko[key] !== undefined) ? ko[key] : el.dataset.en;
  });

  document.documentElement.lang = lang;
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-ko').classList.toggle('active', lang === 'ko');

  try { localStorage.setItem('portfolio-lang', lang); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', function () {
  let saved = 'en';
  try { saved = localStorage.getItem('portfolio-lang') || 'en'; } catch (e) {}
  if (saved === 'ko') setLang('ko');
});