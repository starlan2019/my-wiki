import DefaultTheme from 'vitepress/theme'
import '@fontsource-variable/noto-sans-sc'
import './styles/tokens.css'
import './styles/wiki.css'
import './styles/home.css'
import Layout from './Layout.vue'

export default {
  extends: DefaultTheme,
  Layout,
}
