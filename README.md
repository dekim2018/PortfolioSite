# PortfolioSite

Nuxt 4와 Nuxt Content로 만든 정적 포트폴리오 사이트입니다. 제작 흐름은 [docs/site-build-flow.md](docs/site-build-flow.md)에 정리되어 있습니다.

## 버전

| 항목 | 버전 |
|---|---|
| Node.js | 22.5 이상 (내장 `node:sqlite` 사용) |
| Nuxt | 4.7.0 |
| Nuxt Content | 3.17.0 |
| Tailwind CSS | 4.3.5 |

## 실행

```bash
npm install
npm run dev          # 개발 서버, http://localhost:3000
npm run generate     # 정적 파일 생성, 결과는 .output/public
npx serve .output/public   # 빌드 결과 확인
```

## 화면 구성

| 경로 | 내용 |
|---|---|
| `/` | 이력서 (첫 화면) |
| `/projects` | 프로젝트 목록 |
| `/projects/[slug]` | 프로젝트 상세 |

왼쪽 사이드바에 이름과 이메일, 메뉴 트리, 다크 모드와 인쇄 버튼이 있습니다. 예전 주소 `/resume`은 `/`로 이동합니다.

## 내용 수정

| 바꿀 내용 | 파일 |
|---|---|
| 이름, 영문 직함, 이메일, 소개, 기술 스택, 경력, 학력, 연락처 | `app/data/profile.ts` |
| 색, 글꼴 같은 디자인 값 | `app/assets/css/main.css` (규칙은 [DESIGN.md](DESIGN.md)) |
| 프로젝트 글 | `content/projects/*.md` |
| 프로젝트 이미지 | `public/images/projects/<slug>/` |
| 이력서 PDF | `public/resume.pdf`에 넣고 `profile.ts`의 `resumePdf`에 `'/resume.pdf'` 입력 |

프로젝트를 추가할 때는 `content/projects/새-slug.md` 파일만 만들면 사이드바 메뉴, 이력서의 프로젝트 항목, Portfolio 목록, 상세 페이지가 자동으로 생깁니다. 사이드바의 프로젝트 아래에는 글의 `##` 제목이 하위 항목으로 나타납니다. frontmatter 형식은 `content.config.ts`의 스키마를 따르며, 필수 항목이 빠지면 빌드가 실패합니다.
