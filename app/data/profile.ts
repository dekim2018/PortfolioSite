// 사이드바와 첫 화면(이력서)이 함께 읽는 프로필 데이터.
// 이 파일만 고치면 두 곳이 같이 바뀐다.

export interface CareerItem {
  period: string
  organization: string
  role: string
  description: string[]
}

export interface StackGroup {
  category: string
  items: string[]
}

export interface ContactLink {
  label: string
  href: string
  text: string
}

export const profile = {
  name: '김다은',
  role: '백엔드 개발자',
  // 사이드바 이름 아래에 작은 글씨로 들어가는 영문 직함
  roleEn: 'backend developer',
  // 사이드바 상단에 보이는 이메일. 공개 저장소이므로 공개해도 되는 주소를 적는다
  email: 'you@example.com',
  headline: '결제 데이터가 어긋나는 원인을 찾아 구조로 해결하는 3년차 백엔드 개발자입니다.',
  intro: [
    '약 3년간 결제 서비스를 개발하고 운영했습니다. 화면마다 다르던 결제 금액은 집계 기준을 하나로 통일해 맞췄고, 반복되던 송금 상태 오류는 원본과 대조해 스스로 복구하는 스케줄러로 해결했습니다.',
    '최근에는 커머스 팀 프로젝트에서 정산과 쿠폰을 맡아, 결제 응답을 받지 못해도 돈이 두 번 나가지 않는 지급 구조를 만들었습니다. 같은 문제가 두 번 생기면 코드보다 구조를 바꿔 같은 문제가 생기지 않게 해결합니다.'
  ],
  // public/ 아래에 PDF를 넣고 경로를 적으면 다운로드 버튼이 나타난다. 비워 두면 버튼을 숨긴다.
  resumePdf: '',
  stack: [
    { category: 'Backend', items: ['Java', 'Spring Boot', 'Spring WebFlux', 'JPA', 'Node.js'] },
    { category: 'Data', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Apache Kafka'] },
    { category: 'Infra', items: ['Linux', 'Nginx', 'Docker', 'Git'] },
    { category: 'Frontend', items: ['Vue', 'JavaScript'] }
  ] satisfies StackGroup[],
  career: [
    {
      period: '2021.04 ~ 2024.03',
      organization: '(주)유디아이디',
      role: '풀스택 개발자 · 팀원 · 정규직',
      description: [
        '부동산, 중고 거래, 배달대행비 카드 결제 서비스(단비페이, 중고페이, 바로가페이) 개발 및 운영',
        '중고페이와 바로가페이의 어드민 전 메뉴를 개발해 각각 약 1.5개월, 약 2주 만에 상용 오픈',
        '사내 공용 데이터 수집 API(잭팟) 단독 개발'
      ]
    }
  ] satisfies CareerItem[],
  education: [
    { period: '2018.03 ~ 2020.02', name: '명지전문대학', detail: '소프트웨어콘텐츠과 전문학사 졸업' }
  ],
  contacts: [
    { label: 'GitHub', href: 'https://github.com/dekim2018', text: 'github.com/dekim2018' },
    { label: 'Email', href: 'mailto:you@example.com', text: 'you@example.com' }
  ] satisfies ContactLink[]
}
