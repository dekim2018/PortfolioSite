import tailwindcss from '@tailwindcss/vite'

// 화면이 그려지기 전에 저장된 테마를 적용해서 새로고침 때 색이 깜빡이지 않게 한다
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()`

export default defineNuxtConfig({
  compatibilityDate: '2026-11-29',
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()]
  },
  content: {
    experimental: {
      // Node 22.5 이상에 내장된 node:sqlite를 사용해 별도 네이티브 모듈 설치를 피한다
      sqliteConnector: 'native'
    }
  },
  routeRules: {
    // 이력서가 첫 화면으로 옮겨졌다. 예전 주소로 들어와도 첫 화면으로 보낸다
    '/resume': { redirect: '/' }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ko' },
      titleTemplate: '%s | 김다은',
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      script: [{ innerHTML: themeInitScript, tagPosition: 'head' }]
    }
  }
})
