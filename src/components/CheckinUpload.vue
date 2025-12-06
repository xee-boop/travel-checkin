<template>
  <div class="checkin-upload">
    <!-- Element UI图片上传组件 -->
    <el-upload
      action="#"
      list-type="picture-card"
      :on-change="handleFileChange"
      :on-remove="handleFileRemove"
      :file-list="fileList"
      :auto-upload="false"
      :loading="isLoading"
    >
      <i class="el-icon-plus"></i>
    </el-upload>

    <!-- 评论输入框 -->
    <el-input
      placeholder="请输入评论内容"
      v-model="comment"
      style="margin:10px 0"
    ></el-input>

    <!-- 提交打卡按钮：修正disabled里的变量名拼写 -->
    <el-button
      type="primary"
      @click="handleUpload"
      :loading="isLoading"
      :disabled="!selectedFile || !comment"
    >
      提交打卡
    </el-button>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'CheckinUpload',
  // 1. 修正data()：必须返回对象，不能直接给this赋值
  data() {
    return {
      selectedFile: null, // 修正拼写：selectedFile（不是seletedFile）
      comment: '',
      fileList: [],
      isLoading: false
    }; // 语句末尾加分号
  },
  methods: {
    // 2. 修正文件选择逻辑：取file.raw（原生文件对象）
    handleFileChange(file, fileList) {
      this.selectedFile = file.raw; // 关键：Element UI的file需取raw才是原生File对象
      this.fileList = fileList; // 同步组件的文件列表
    },
    // 3. 修正文件删除逻辑：同步传入的fileList，而非直接清空
    handleFileRemove(file, fileList) {
      this.selectedFile = null;
      this.fileList = fileList; // 保持和组件状态一致
    },
    // 4. 修正上传逻辑：语法+参数+请求头
    async handleUpload() {
      // 前置校验：防止空提交
      if (!this.selectedFile || !this.comment) {
        this.$message.warning('请选择图片并输入评论！');
        return;
      }

      this.isLoading = true; // 加分号
      try {
        const formData = new FormData(); // 加分号
        // 修正：append是方法调用，不是赋值
        formData.append('image', this.selectedFile);
        formData.append('comment', this.comment);

        // 5. 修正axios请求：接口地址+请求头+拼写
        const response = await axios.post(
          'http://localhost:8081/api/checkin/upload', // 替换为你的真实后端接口
          formData,
          {
            headers: { // 修正：headers（复数）
              'Content-Type': 'multipart/form-data' // 修正：大小写+拼写+值为字符串
            }
          }
        ); // 加分号

        // 处理响应
        if (response.data.success) {
          this.$message.success('上传成功');
          // 重置状态
          this.selectedFile = null;
          this.comment = '';
          this.fileList = [];
        } else {
          this.$message.warning(response.data.message); // 加分号
        }
      } catch (error) {
        this.$message.error('上传失败，请重试！'); // 加分号
        console.error('上传错误：', error); // 打印错误，方便调试
      } finally {
        this.isLoading = false; // 加分号
      }
    }
  }
}; // 组件导出末尾加分号
</script>

<style scoped>
.checkin-upload {
  width: 400px;
  margin: 20px;
}
</style>