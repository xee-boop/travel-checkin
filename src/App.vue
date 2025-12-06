<template>
  <div id="app">
    <!-- 父组件：切换用户身份的按钮 -->
    <div class="btn-group">
      <button @click="changeUser('普通用户')">切换为普通用户</button>
      <button @click="changeUser('管理员')">切换为管理员</button>
      <button @click="changeUser('开发商')">切换为开发商</button>
    </div>

    <!-- 引入子组件UserModule，通过Props传递userType -->
    <!-- 注意：Vue中传递Props要用“:属性名”（v-bind的简写） -->
    <UserModule :userType="currentUser" />
    <CheckinUpload />
  </div>
</template>

<script>
// 1. 引入子组件
import UserModule from './components/UserModule.vue';
import CheckinUpload from './components/CheckinUpload.vue'
// 父组件的逻辑部分
export default {
  name: 'App', //el:"#app"
  // 2. 注册子组件（必须注册才能在template中使用）
  components: {
    UserModule, //Vue.component()
    CheckinUpload
  },
  // 3. 定义父组件的数据data:{}
  data() {
    return {
      currentUser: '普通用户' // 默认身份是普通用户
    };
  },
  // 4. 定义方法：切换用户身份
  methods: {
    changeUser(type) {
      this.currentUser = type; // 修改currentUser的值
    }
  }
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  padding: 20px;
}
.btn-group {
  margin-bottom: 20px;
}
.btn-group button {
  margin-right: 10px;
  padding: 8px 16px;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}
.btn-group button:hover {
  background: #eee;
}
</style>