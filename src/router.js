import { createRouter, createWebHistory } from "vue-router"
import LogIn from "./components/LogIn.vue";
import SignUp from "./components/SignUp.vue";
import PostsPage from "./components/PostsPage.vue";
import HomePage from "./components/HomePage.vue";
import { IS_USER_AUTHENTICATED_GETTER } from "./components/store/storeconstans";
import store from '../src/components/store/store'; // Adjust the path as necessary

const routes = [
  { path: '', component: HomePage }
  ,
  {
    path: '/login', component: LogIn, meta: { auth: false }
  },
  {
    path: '/signup', component: SignUp, meta: { auth: false }
  },
  {
    path: '/postspage', component: PostsPage, meta: { auth: true }
  }
];
const router = createRouter({
  history: createWebHistory(),
  routes,
})
router.beforeEach((to, from, next) => {
  if ('auth' in to.meta && to.meta.auth && !store.getters[`auth/${IS_USER_AUTHENTICATED_GETTER}`]) {

    next('/login');
  } else if ('auth' in to.meta && !to.meta.auth && store.getters[`auth/${IS_USER_AUTHENTICATED_GETTER}`]) {
    next('/postspage')
  }
  else {
    next()
  }


})
export default router
