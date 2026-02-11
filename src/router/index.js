import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Test from "@/views/Test";
import Test01 from '@/views/Test01';

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },{
    path: '/Test01',
    component: Test01
  }
    ,
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/Test',
    component: Test
  }
]

const router = new VueRouter({
  // mode 不写时，Vue Router 默认使用 hash 模式
  // 等价于：mode: 'hash'
  mode: 'hash',

  // ================== 关于 hash 模式的重要说明 ==================
  // 1️⃣ hash 模式下，URL 形如：
  //    http://localhost:8080/#/test
  //
  // 2️⃣ # 后面的内容（如 #/test）不会发送给服务器，
  //    浏览器实际请求的是：
  //    GET http://localhost:8080/
  //
  // 3️⃣ Vue Router 在前端读取 #/test，
  //    然后根据路由表渲染对应组件（如 Test.vue）
  //
  // 4️⃣ 因为服务器只接收到 /，
  //    所以刷新页面不会 404（不依赖后端路由）
  //
  // 5️⃣ 如果访问 http://localhost:8080/test（不带 #），
  //    浏览器会真的请求服务器 /test，
  //    而服务器通常没有这个真实路径 → 直接 404
  //
  // 6️⃣ hash 模式优点：
  //    - 不需要后端配合
  //    - 不需要 Nginx / Spring Boot 额外配置
  //    - 开发阶段最稳妥，刷新不丢页面
  //
  // 7️⃣ 对比：
  //    hash 模式：   http://localhost:8080/#/test   （前端处理，不易 404）
  //    history 模式：http://localhost:8080/test     （需后端转发，否则 404）
  // ============================================================

  routes
})


export default router
