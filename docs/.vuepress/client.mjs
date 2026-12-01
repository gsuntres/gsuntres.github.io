import { defineClientConfig } from 'vuepress/client'
import { addLocale, useLocale } from 'ttag'
import ElementPlus from 'element-plus'
import { ID_INJECTION_KEY } from 'element-plus'
import ContactInfo from './components/ContactInfo.vue'
import ContactForm from './components/ContactForm.vue'
import greek from './components/i18n/el.po.json'
import 'element-plus/dist/index.css'
import './styles/index.css'

export default defineClientConfig({
    enhance({ app, router }) {
        addLocale('el', greek)
        
        const setLocaleFromPath = (path) => {
            const isGreek = (path === '/el' || path.startsWith('/el/'))
            useLocale(isGreek ? 'el' : 'en')
        }

        setLocaleFromPath(router.currentRoute.value.path)
        
        router.afterEach((to) => setLocaleFromPath(to.path))
        router.onError((err) => {
            console.log('** ROUTER ERROR: ', err)
        })

        app.use(ElementPlus)
        app.provide(ID_INJECTION_KEY, {
            prefix: 1024,
            current: 0
        })
        app.component('ContactInfo', ContactInfo)
        app.component('ContactForm', ContactForm)
    }
})
