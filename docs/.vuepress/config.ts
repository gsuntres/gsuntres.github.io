import { defineUserConfig } from 'vuepress'
import { defaultTheme } from '@vuepress/theme-default'
import { viteBundler } from '@vuepress/bundler-vite'
import { seoPlugin } from '@vuepress/plugin-seo'
import { googleAnalyticsPlugin } from '@vuepress/plugin-google-analytics'
import tailwindcss from '@tailwindcss/vite'
// import { visualizer } from 'rollup-plugin-visualizer'

export default defineUserConfig({
  lang: 'el',
  locales: {
    '/': {
      lang: 'en',
      title: 'GEORGE SUNTRES',
      description: 'Software Engineer in Athens'
    },
    '/el/': {
      lang: 'el',
      title: 'ΣΙΟΥΝΤΡΗΣ ΓΕΩΡΓΙΟΣ',
      description: 'Λύσεις Πληροφορικής και Μηχανογράφησης'
    }
  },
  theme: defaultTheme({
    colorMode: 'light',
    colorModeSwitch: false,
    locales: {
      '/el/': {
        selectLanguageName: 'Ελληνικά',
        selectLanguageText: 'Ελληνικά',
        navbar: [
          { text: 'Αρχή', link: '/el/'}, 
          { text: 'Υπηρεσίες', link: '/el/services' }, 
          { text: 'Σχετικά', link: '/el/about' }, 
          { text: 'Επικοινωνία', link: '/el/contact'}
        ]
      },
      '/': {
        selectLanguageName: 'English',
        selectLanguageText: 'English',
        navbar: [
          { text: 'Home', link: '/' }, 
          { text: 'Services', link: '/services' }, 
          { text: 'About', link: '/about' }, 
          { text: 'Contact', link: '/contact' }
        ]
      }
    },
    sidebar: false,
    lastUpdated: false,
    contributors: false
  }),
  bundler: viteBundler({
    viteOptions: {
      build: {
        emptyOutDir: true
      },
      ssr: {
         noExternal: [ /\.css$/ ]
      },
      plugins: [tailwindcss()]
    }
  }),
  plugins:[
    seoPlugin({
      hostname: 'https://gsuntres.com',
      autoDescription: true
    }),
    googleAnalyticsPlugin({
      id: process.env.GA_ID || ''
    })
  ]
})


