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

## 내용 수정

| 바꿀 내용 | 파일 |
|---|---|
| 이름, 소개, 기술 스택, 경력, 학력, 연락처 | `app/data/profile.ts` |
| 프로젝트 글 | `content/projects/*.md` |
| 프로젝트 이미지 | `public/images/projects/<slug>/` |
| 이력서 PDF | `public/resume.pdf`에 넣고 `profile.ts`의 `resumePdf`에 `'/resume.pdf'` 입력 |

프로젝트를 추가할 때는 `content/projects/새-slug.md` 파일만 만들면 첫 화면 카드와 상세 페이지가 자동으로 생깁니다. frontmatter 형식은 `content.config.ts`의 스키마를 따르며, 필수 항목이 빠지면 빌드가 실패합니다.
