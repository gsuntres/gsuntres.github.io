import { defineUserConfig } from 'vuepress'
import { defaultTheme } from '@vuepress/theme-default'
import { viteBundler } from '@vuepress/bundler-vite'
import { seoPlugin } from '@vuepress/plugin-seo'
import { googleAnalyticsPlugin } from '@vuepress/plugin-google-analytics'
// import { visualizer } from 'rollup-plugin-visualizer'

export default defineUserConfig({
  lang: 'el',
  locales: {
    '/': {
      lang: 'en',
      title: 'GEORGE SUNTRES',
      description: 'Software Engineer, George Suntres, Athens, Greece'
    },
    '/el/': {
      lang: 'el',
      title: 'ΣΙΟΥΝΤΡΗΣ ΓΕΩΡΓΙΟΣ',
      description: 'Λύσεις Πληροφορικής και Μηχανογράφησης'
    }
  },
  theme: defaultTheme({
    locales: {
      '/el/': {
        navbar: [
          { text: 'Αρχή', link: '/el/'}, 
          { text: 'Σχετικά', link: '/el/about' }, 
          { text: 'Υπηρεσίες', link: '/el/services' }, 
          { text: 'Επικοινωνία', link: '/el/contact'}
        ]
      },
      '/': {
        navbar: [
          { text: 'Home', link: '/' }, 
          { text: 'About', link: '/about' }, 
          { text: 'Services', link: '/services' }, 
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
      }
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


