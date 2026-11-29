# 포트폴리오 사이트 제작 플로우

이 문서는 포트폴리오 사이트를 처음 만드는 순간부터 배포하고 운영하는 단계까지의 전체 흐름을 정리한 것이다. 저장소의 `docs/` 폴더에 두고, 작업하면서 체크리스트를 갱신한다.

작성일: 2026-11-29

## 1. 목표와 범위

프로젝트 수를 줄이고 한 프로젝트를 깊게 서술하는 방식을 따른다.

| 경로 | 역할 | 구성 |
|---|---|---|
| `/` | 첫 화면 (이력서) | 이름과 소개, 기술 스택, 경력, 프로젝트 요약, 학력, PDF 다운로드 버튼 |
| `/projects` | 프로젝트 목록 | 프로젝트 카드 3개 |
| `/projects/[slug]` | 프로젝트 상세 | 문제와 배경, 해결 과정(검토한 선택지 포함), 결과 |

> 2026-11-30 변경: 왼쪽 사이드바가 있는 문서형 레이아웃으로 바꿨다. 첫 화면이 이력서가 되었고, 히어로가 있던 홈 화면과 `/resume` 페이지는 없앴다(`/resume`으로 들어오면 `/`로 이동한다). 디자인 규칙은 저장소 루트의 `DESIGN.md`에 있다. 이 문서 4.3절과 4.7절의 폴더 구조와 예시 코드는 처음 만들 때 기준이므로, 지금 구조는 실제 코드와 `README.md`를 본다.

프로젝트 slug 예시는 `live-broadcast`, `collab-editor`, `error-monitoring`이다. 실제 이름은 저장소 이름과 맞춘다.

## 2. 기술 선택

| 항목 | 선택 | 이유 |
|---|---|---|
| 프레임워크 | Nuxt 4 | Vue 기반이고 파일 기반 라우팅과 정적 생성을 지원한다 |
| 글 관리 | Nuxt Content v3 | 프로젝트 글을 마크다운으로 쓰고 frontmatter를 스키마로 검증한다 |
| 스타일 | Tailwind CSS v4 | 설정 파일 없이 CSS 한 줄로 시작할 수 있다 |
| 렌더링 | 정적 생성(SSG) | 서버가 필요 없고 응답이 빠르며 검색에 잘 잡힌다 |
| 배포 | Vercel | GitHub 저장소 연결만으로 push마다 자동 배포된다 |
| 도메인 | kro.kr 무료 도메인 | 비용 없이 시작할 수 있다. 유료 도메인으로 바꿔도 절차는 같다 |

Nuxt 3이 아니라 Nuxt 4를 쓰는 이유: Nuxt 3은 2026-07-31에 지원이 끝나서 보안 패치가 더 나오지 않는다. 지금 새로 만드는 프로젝트는 Nuxt 4로 시작한다. Vue 문법과 개념은 같고, 소스 코드가 `app/` 폴더 아래로 들어가는 점이 가장 큰 차이다. ([Nuxt 로드맵](https://nuxt.com/docs/3.x/community/roadmap))

## 3. 전체 흐름

```mermaid
flowchart LR
    A[글 초안 작성] --> B[프로젝트 생성]
    B --> C[콘텐츠 스키마 정의]
    C --> D[페이지 구현]
    D --> E[로컬 확인]
    E --> F[정적 빌드]
    F --> G[GitHub push]
    G --> H[Vercel 자동 배포]
    H --> I[도메인 연결]
    I --> J[글 추가와 수정 반복]
    J --> G
```

실행 시점의 동작은 다음과 같다.

1. 빌드할 때 Nuxt Content가 `content/` 아래 마크다운을 읽어서 SQLite 데이터베이스로 만든다.
2. `nuxt generate`가 모든 경로(`/`, `/projects/각 slug`, `/resume`)를 미리 HTML로 렌더링한다.
3. 방문자는 완성된 HTML을 바로 받는다. 이후 페이지 이동은 Vue가 브라우저 안에서 처리한다.

## 4. 단계별 작업

### 4.1 글 초안부터 쓴다

코드보다 글이 먼저다. 프로젝트마다 아래 내용을 메모 수준으로라도 채운 다음 개발을 시작한다. 이 내용이 비어 있으면 사이트를 다 만들어도 넣을 것이 없다.

- 이 서비스에만 있는 문제가 무엇이었는지
- 어떤 선택지를 검토했고 무엇을 왜 버렸는지
- 최종 해결 방식
- 측정한 수치와 측정 조건

### 4.2 프로젝트 생성

Node.js 22 이상이 필요하다.

```bash
npm create nuxt@latest portfolio
cd portfolio
npm install @nuxt/content zod
npm install tailwindcss @tailwindcss/vite @tailwindcss/typography
npm run dev
```

처음 `npm run dev`를 실행하면 Nuxt Content가 SQLite 커넥터 설치를 물어볼 수 있다. 수락하면 된다.

설치가 끝나면 `npm view nuxt version`으로 실제 설치된 버전을 확인하고 `README.md`에 적어 둔다.

### 4.3 폴더 구조

```
portfolio/
├── app/
│   ├── app.vue
│   ├── assets/css/main.css
│   ├── components/
│   │   ├── home/            # HeroSection, AboutSection, ProjectCard 등
│   │   └── content/         # 마크다운 안에서 쓰는 컴포넌트
│   ├── data/profile.ts      # 소개, 기술 스택, 경력, 연락처 데이터
│   ├── layouts/default.vue  # 상단 메뉴와 푸터
│   └── pages/
│       ├── index.vue
│       ├── resume.vue
│       └── projects/[slug].vue
├── content/
│   └── projects/
│       ├── live-broadcast.md
│       ├── collab-editor.md
│       └── error-monitoring.md
├── public/
│   ├── images/projects/     # 아키텍처 그림, 그래프
│   ├── og.png               # 링크 공유 미리보기 이미지
│   └── resume.pdf
├── docs/
│   └── site-build-flow.md   # 이 문서
├── content.config.ts
├── nuxt.config.ts
└── package.json
```

### 4.4 설정 파일

`nuxt.config.ts`

```ts
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()]
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ko' },
      titleTemplate: '%s | 이름'
    }
  }
})
```

`app/assets/css/main.css`

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
```

### 4.5 콘텐츠 스키마

`content.config.ts`에서 프로젝트 글의 frontmatter 형식을 정한다. 형식에 맞지 않는 글은 빌드 단계에서 걸러지므로, 필수 항목을 빠뜨린 채 배포되는 일이 없다.

```ts
import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        order: z.number(),
        period: z.string(),
        role: z.string(),
        stack: z.array(z.string()),
        summary: z.string(),
        highlights: z.array(z.string()),
        github: z.string().optional(),
        demo: z.string().optional()
      })
    })
  }
})
```

`title`과 `description`은 기본 제공 항목이라 스키마에 적지 않아도 된다.

### 4.6 프로젝트 글 작성 형식

상세 글은 주제마다 h3 세 개(문제와 배경, 해결 과정, 결과)로 고정하고, 해결 과정 안에서 단계별로 나눠 쓴다. 주제 제목에는 결과 수치를 넣는다.

`content/projects/live-broadcast.md` 예시

```md
---
title: 실시간 방송 플랫폼
description: 한 줄 요약. 검색 결과와 링크 미리보기에 그대로 노출된다.
order: 1
period: 2025.01 ~ 2025.06
role: 개인 프로젝트 (설계, 구현, 운영)
stack: [Java, Spring Boot, Redis, Vue]
summary: 첫 화면 카드에 들어갈 두세 문장 요약
highlights:
  - 핵심 성과 1 (전 수치 → 후 수치)
  - 핵심 성과 2
  - 핵심 성과 3
github: https://github.com/계정/저장소
demo: https://서비스주소
---

![전체 구조](/images/projects/live-broadcast/architecture.png)

## 주제 1. 결과 수치가 들어간 제목

### 문제와 배경

무슨 일이 있었고 왜 문제였는지 쓴다. 불릿 서너 개 분량이면 충분하다.

### 해결 과정

**평가 기준**: 무엇을 어떻게 측정했는지 먼저 밝힌다.

**검토한 선택지**

| 선택지 | 장점 | 한계 | 판단 |
|---|---|---|---|
| A안 | | | 기각 |
| B안 | | | 기각 |
| **C안** | | | **채택** |

채택한 방식의 구현 내용을 단계별로 쓴다. 단계마다 무엇을 더했는지, 왜 필요했는지, 수치가 얼마나 바뀌었는지 순서로 적는다.

### 결과

- **전 수치 → 후 수치** (측정 조건)
- 감수한 트레이드오프와 그 크기

## 주제 2. ...
```

글을 쓸 때 지킬 규칙

- 수치는 `A → B` 형태로 쓰고 굵게 표시한다. 괄호 안에 측정 조건을 붙인다. 예: p95 565ms → 231ms (가상 사용자 1,000명, 5분)
- 버린 선택지는 버린 이유와 함께 남긴다. 조건이 달랐다면 다른 선택을 했을 경우도 적는다.
- 얻은 것만 쓰지 않고 잃은 것(트레이드오프)도 수치로 적는다.
- 그림은 글 맨 위에 구조도 한 장을 둔다. 다이어그램 도구에서 PNG나 SVG로 내보내 `public/images/projects/` 아래에 넣는다.
- 측정하지 않은 수치는 쓰지 않는다. 수치가 없으면 먼저 측정한다.

한 프로젝트의 주제가 세 개를 넘어 페이지가 지나치게 길어지면, 나중에 `/projects/[slug]/[topic]` 구조로 나눌 수 있다. 처음에는 한 페이지로 시작한다.

### 4.7 페이지 구현

`app/pages/index.vue`에서 프로젝트 목록을 읽는다.

```vue
<script setup lang="ts">
const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('projects').order('order', 'ASC').all()
)

useSeoMeta({
  title: '백엔드 개발자',
  description: '사이트 소개 문장',
  ogImage: '/og.png'
})
</script>

<template>
  <HomeHeroSection />
  <HomeAboutSection />
  <section id="projects">
    <HomeProjectCard v-for="p in projects" :key="p.path" :project="p" />
  </section>
  <HomeStackSection />
  <HomeCareerSection />
  <HomeContactSection />
</template>
```

`app/pages/projects/[slug].vue`에서 글 하나를 읽어 렌더링한다.

```vue
<script setup lang="ts">
const route = useRoute()
const path = `/projects/${route.params.slug}`

const { data: project } = await useAsyncData(path, () =>
  queryCollection('projects').path(path).first()
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: '프로젝트를 찾을 수 없습니다', fatal: true })
}

useSeoMeta({
  title: project.value.title,
  description: project.value.description
})
</script>

<template>
  <article v-if="project">
    <header>
      <h1>{{ project.title }}</h1>
      <p>{{ project.period }} / {{ project.role }}</p>
      <ul>
        <li v-for="s in project.stack" :key="s">{{ s }}</li>
      </ul>
    </header>
    <ContentRenderer :value="project" class="prose max-w-none" />
    <NuxtLink to="/#projects">프로젝트 목록으로</NuxtLink>
  </article>
</template>
```

구현 순서

1. `layouts/default.vue`에 상단 메뉴(Home, Projects, Resume)와 푸터를 만든다.
2. `app/data/profile.ts`에 소개, 기술 스택, 경력, 연락처를 객체로 정리한다. 첫 화면과 `/resume`이 같은 데이터를 읽게 해서 내용이 어긋나지 않게 한다.
3. 첫 화면 섹션을 위에서부터 차례로 만든다.
4. 프로젝트 상세 페이지를 만들고 글 한 편으로 표, 이미지, 코드 블록이 제대로 보이는지 확인한다.
5. `/resume` 페이지를 만들고 `public/resume.pdf` 다운로드 버튼을 단다.
6. 모바일 폭(375px)에서 표가 넘치지 않는지 확인한다.

### 4.8 로컬 확인과 정적 빌드

```bash
npm run dev          # 개발 서버, http://localhost:3000
npx nuxt generate    # 정적 파일 생성, 결과는 .output/public
npx serve .output/public   # 빌드 결과를 실제 배포와 같은 형태로 확인
```

`nuxt generate`는 첫 화면에서 링크를 따라가며 페이지를 찾는다. 프로젝트 카드가 상세 페이지로 링크되어 있으면 세 개의 상세 페이지가 자동으로 생성된다. 빌드 로그에 `/projects/...` 경로 세 개가 찍히는지 확인한다.

### 4.9 Git 저장소

```bash
git init
git add .
git commit -m "chore: Nuxt 프로젝트 초기 설정"
git branch -M main
git remote add origin https://github.com/계정/portfolio.git
git push -u origin main
```

`.gitignore`에 아래 항목이 있는지 확인한다. Nuxt가 기본으로 만들어 주지만 빠진 것이 있으면 추가한다.

```
node_modules
.nuxt
.output
.data
dist
.env
```

작업 규칙

- `main`은 항상 배포 가능한 상태로 둔다. main에 올라간 내용이 곧 실제 사이트다.
- 큰 작업은 브랜치를 만들어 진행한다. 예: `feat/project-detail`, `content/live-broadcast`
- 커밋 접두어는 `feat`(기능), `content`(글), `fix`(수정), `chore`(설정), `docs`(문서)로 나눈다.

### 4.10 배포

1. [vercel.com](https://vercel.com)에 GitHub 계정으로 로그인하고 저장소를 가져온다.
2. Framework Preset이 Nuxt로 잡혔는지 확인한다.
3. Build Command를 `npx nuxt generate`로 바꾼다. 기본값인 `nuxt build`는 서버 함수 방식으로 배포되므로 정적 사이트에는 필요 없다.
4. Deploy를 누른다. 이후에는 main에 push할 때마다 자동으로 다시 배포된다.
5. 브랜치를 push하면 미리보기 주소가 따로 생긴다. 글을 올리기 전에 이 주소에서 확인한다.

첫 배포 후 상세 페이지 주소를 직접 입력해서 열리는지, 새로고침해도 404가 나지 않는지 확인한다.

### 4.11 도메인 연결

1. [내도메인.한국](https://내도메인.한국)에서 원하는 이름의 `kro.kr` 주소를 등록한다.
2. Vercel 프로젝트의 Settings > Domains에 그 주소를 추가한다.
3. Vercel 화면에 표시되는 CNAME 값을 내도메인.한국의 DNS 설정에 입력한다.
4. 반영까지 몇 분에서 몇 시간이 걸린다. HTTPS 인증서는 Vercel이 자동으로 발급한다.

무료 도메인은 주기적으로 연장해야 하고 서비스 정책에 따라 회수될 수 있다. 이력서에 주소를 적어 제출한 뒤 사이트가 끊기면 곤란하므로, 연장 일정을 캘린더에 등록해 둔다.

### 4.12 공개 전 점검

- [ ] 메신저에 링크를 붙였을 때 제목, 설명, 이미지가 뜬다
- [ ] 모바일에서 표와 코드 블록이 화면을 넘지 않는다
- [ ] 모든 GitHub, 데모 링크가 열린다
- [ ] 이력서 PDF가 내려받아진다
- [ ] 글의 수치마다 측정 조건이 적혀 있다
- [ ] 오탈자와 맞춤법을 확인했다
- [ ] Lighthouse 성능과 접근성 점수를 확인했다

## 5. 운영 흐름

프로젝트를 추가할 때

1. `content/projects/새-slug.md`를 만들고 frontmatter를 채운다.
2. 이미지를 `public/images/projects/새-slug/`에 넣는다.
3. `npm run dev`로 확인한다.
4. 브랜치에 push해서 미리보기 주소로 확인하고 main에 병합한다.

코드는 건드릴 필요가 없다. 첫 화면 카드와 상세 페이지가 글 파일에서 자동으로 만들어진다.

글을 고칠 때는 마크다운 파일만 수정해서 push한다.

## 6. 진행 체크리스트

- [ ] 프로젝트 3개의 글 초안 (문제, 버린 대안, 해결, 수치)
- [x] Nuxt 프로젝트 생성과 설정
- [x] 콘텐츠 스키마 정의
- [x] 레이아웃과 상단 메뉴
- [x] 첫 화면 6개 섹션
- [x] 프로젝트 상세 페이지
- [ ] 이력서 페이지와 PDF (페이지 완료, PDF 파일 추가 필요)
- [x] 정적 빌드 확인
- [x] GitHub 저장소 push
- [ ] Vercel 배포
- [ ] 도메인 연결
- [ ] 공개 전 점검

## 7. 참고 자료

- [Nuxt 공식 문서](https://nuxt.com/docs)
- [Nuxt Content 설치](https://content.nuxt.com/docs/getting-started/installation)
- [Nuxt Content 컬렉션 정의](https://content.nuxt.com/docs/collections/define)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
