<template>
  <!-- HTML代码 -->
  <div>
    <!-- 插值表达式：{{title}} 用于把 data 里的 title 渲染到页面上 -->
    <h2>{{title}}</h2>

    <div>
      <!-- v-on:click 事件绑定：点击按钮时触发 methods 里的 GetData 方法 -->
      <button v-on:click="GetData">获取数据</button>

      <!-- v-on:click 事件绑定：点击按钮时触发 setData 方法 -->
      <button v-on:click="setData">修改数据</button><br>

      <!-- v-model 双向绑定：input 输入框的值与 data 中的 title 实时同步 -->
      <input v-model="title"><br>
    </div>

    <div>
      <!-- v-if 条件渲染：当 flag 为 true 时才会渲染这个 h2，
           flag 为 false 时，该 h2 会从 DOM 中直接移除 -->
      <h2 v-if="flag">{{TestIf}}</h2>

      <!-- v-on 绑定点击事件：点击显示按钮时，把 flag 改为 true -->
      <button v-on:click="show">显示</button>

      <!-- v-on 绑定点击事件：点击隐藏按钮时，把 flag 改为 false -->
      <button v-on:click="hide">隐藏</button>
    </div><br>

    <div>
      <table border="1" width="200px" style="margin: 0 auto;">
        <tr>
          <td>编号</td>
          <td>姓名</td>
          <td>年龄</td>
        </tr>

        <!-- v-for 列表渲染：遍历 datas 数组，
             每个 item 对应数组中的一条数据 -->
        <tr v-for="item in datas">
          <!-- 通过插值表达式把 item 中的字段渲染到表格中 -->
          <td>{{item.id}}</td>
          <td>{{item.name}}</td>
          <td>{{item.age}}</td>
        </tr>
      </table>
    </div>

    <div>
      <!-- v-model 双向绑定：文本框内容与 title 实时同步 -->
      <input type="text" v-model="title"/>

      <!-- v-model 绑定复选框数组：
           勾选的值会自动 push 到 hobbys 数组中 -->
      <input type="checkbox" value="读书" v-model="hobbys"/>读书
      <input type="checkbox" value="写字" v-model="hobbys"/>写字
      <input type="checkbox" value="画画" v-model="hobbys"/>画画

      <!-- 直接展示当前选中的爱好数组 -->
      {{hobbys}}
    </div>
  </div>

  <!-- 注意：Vue 里的 template 只能有一个根节点（这里是最外层的 div） -->
</template>

<script>
export default {
  name: "Test",
  data(){
    return{
      // 普通数据：用于插值表达式 {{title}} 和 v-model 双向绑定
      title:"秋怡",

      // 控制 v-if 显示/隐藏的条件变量
      flag:true,

      // v-if 中展示的文本内容
      TestIf:"无颜",

      // v-for 使用的数据源数组
      datas:[
        {
          id:1,
          name:'秋怡',
          age:22
        },
        {
          id:2,
          name:'无颜',
          age:23
        },
        {
          id:3,
          name:'嘉晓',
          age:24
        }
      ],

      // v-model 绑定复选框时，通常用数组接收选中的值
      hobbys:[]
    }
  },
  methods:{
    // 被 v-on:click 绑定的方法
    GetData(){
      alert(this.title);
    },
    // 修改 data 中的 title，页面会自动更新（响应式）
    setData(){
      this.title = '无颜'
    },
    // 控制 v-if 显示
    show(){
      this.flag=true
    },
    // 控制 v-if 隐藏
    hide(){
      this.flag=false
    }
  }
}
// JS代码
</script>

<style scoped>
/* CSS代码 */
</style>
