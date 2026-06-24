import { createApp } from 'vue'
import 'vant/lib/index.css'
import App from './App.vue'
import router from './router'
import { Button, Card, Tabbar, TabbarItem,NavBar,NoticeBar,Field, CellGroup,Popup,Picker  } from 'vant'

const app = createApp(App)
app.use(router)
app.use(Button)
app.use(Field)
app.use(CellGroup)
app.use(Card)
app.use(Popup)
app.use(Picker)
app.use(NoticeBar)
app.use(NavBar)
app.use(Tabbar)
app.use(TabbarItem)
app.mount('#app')