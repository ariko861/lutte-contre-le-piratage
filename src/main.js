import { mount } from 'svelte'
// Polices du thème « École » : téléchargées seulement quand ce thème les utilise
import '@fontsource/andika/400.css'
import '@fontsource/andika/700.css'
import '@fontsource/patrick-hand/400.css'
import './app.css'
import App from './App.svelte'

const app = mount(App, {
  target: document.getElementById('app'),
})

export default app
