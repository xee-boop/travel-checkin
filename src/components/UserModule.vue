<template>
  <!-- 子组件：用户模块 -->
  <div class="user-module">
    <!-- 显示当前用户身份 -->
    <h3>当前身份：{{ userType }}</h3>
    <!-- 用v-if根据用户类型显示不同按钮 -->
    <button v-if="userType === '普通用户'">打卡社区</button>
    <button v-if="userType === '管理员'">审核评论</button>
    <button v-if="userType === '开发商'">管理景点</button>
  </div>
</template>

<script>
// 子组件的逻辑部分
export default {
  // Props：接收父组件传递的数据
  props: {
    // 定义接收的属性名是userType
    userType: {
      type: String, // 类型是字符串
      required: true // 父组件必须传递这个属性（必填）
    }
    //template:``
  }
};
</script>

<style scoped>
/* scoped：样式只作用于当前组件，不会影响其他组件 */
.user-module {
  margin: 20px;
  padding: 15px;
  border: 1px solid #eee;
  border-radius: 4px;
}
button {
  margin-right: 10px;
  padding: 6px 12px;
  background: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>