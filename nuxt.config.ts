// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: [
    "@nuxt/ui",
    "@pinia/nuxt",
    "@nuxt/eslint",
    "nuxt-auth-utils"
  ],
  css: ["~/assets/css/main.css"],
  srcDir: "app",
  compatibilityDate: "2024-11-01",
  app: {
    head: {
      title: 'Ledgerrection - 교회 재정 관리 시스템',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '회계 데이터에 생명을 불어넣는 지능형 교회 재정 관리 시스템' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ]
    }
  },
  runtimeConfig: {
    roadAddressApiKey: process.env.ROAD_ADDRESS_API_KEY || 'devU01TX0FVVEgyMDI2MDYwMzAwMTA0NzExODk4OTg=',
    session: {
      password: process.env.NUXT_SESSION_PASSWORD || '',
      cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'lax'
      }
    }
  },
  nitro: {
    experimental: {
      openAPI: true
    },
    externals: {
      inline: ['xlsx'] // Github Actions 런너의 절대경로 하드코딩 버그 방지
    }
  },
  build: {
    transpile: ['xlsx']
  }
})
