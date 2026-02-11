<template>
  <div>
    <!-- Demo 1：不用 v-model -->
    <div>
      <h3>❌ 不用 v-model（手动版）</h3>
      <input
          type="text"
          :value="title1"
          @input="handleInput"
      />
      <p>你输入的是：{{ title1 }}</p>
    </div>

    <hr />

    <!-- Demo 2：使用 v-model -->
    <div>
      <h3>✅ 使用 v-model（推荐写法）</h3>
      <input type="text" v-model="title2" />
      <p>你输入的是：{{ title2 }}</p>
    </div>

    <hr />

    <!-- Demo 3：进阶搜索框 -->
    <div>
      <h3>🔍 搜索框示例（v-model + v-on）</h3>
      <input v-model="keyword" placeholder="请输入关键字" />
      <button @click="search">搜索</button>
      <p>当前搜索关键词：{{ keyword }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "Test01",
  data() {
    return {
      title1: '',   // Demo 1
      title2: '',   // Demo 2
      keyword: ''   // Demo 3
    }
  },
  methods: {
    // Demo 1 手动赋值
    handleInput(e) {
      this.title1 = e.target.value
    },
    // Demo 3 搜索逻辑
    search() {
      alert('你搜索的是：' + this.keyword)
    }
  }
}
</script>

<style scoped>
div {
  margin-bottom: 20px;
}
input {
  padding: 5px 8px;
  margin-right: 8px;
}
button {
  padding: 5px 12px;
}
hr {
  margin: 20px 0;
}
</style>
