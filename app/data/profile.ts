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
  headline: '문제를 숫자로 정의하고, 선택지를 비교해 근거 있게 해결합니다.',
  intro: [
    '소개 문장 1. 어떤 개발자인지 한두 문장으로 적습니다.',
    '소개 문장 2. 주로 다루는 문제 영역과 일하는 방식을 적습니다.'
  ],
  // public/ 아래에 PDF를 넣고 경로를 적으면 다운로드 버튼이 나타난다. 비워 두면 버튼을 숨긴다.
  resumePdf: '',
  stack: [
    { category: 'Backend', items: ['Java', 'Spring Boot', 'JPA'] },
    { category: 'Data', items: ['MySQL', 'Redis'] },
    { category: 'Infra', items: ['Docker', 'AWS'] },
    { category: 'Frontend', items: ['Vue', 'Nuxt', 'TypeScript'] }
  ] satisfies StackGroup[],
  career: [
    {
      period: '2025.01 ~ 현재',
      organization: '소속 이름',
      role: '역할',
      description: ['맡은 일과 성과 1', '맡은 일과 성과 2']
    }
  ] satisfies CareerItem[],
  education: [
    { period: '20XX.03 ~ 20XX.02', name: '학교 이름', detail: '전공' }
  ],
  contacts: [
    { label: 'GitHub', href: 'https://github.com/dekim2018', text: 'github.com/dekim2018' },
    { label: 'Email', href: 'mailto:you@example.com', text: 'you@example.com' }
  ] satisfies ContactLink[]
}
