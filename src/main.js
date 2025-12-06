import Vue from 'vue'
import App from './App.vue'
// 引入Element UI
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

Vue.use(ElementUI) // 注册Element UI组件

Vue.config.productionTip = false

new Vue({
  render: h => h(App),
}).$mount('#app')