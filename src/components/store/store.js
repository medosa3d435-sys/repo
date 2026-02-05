import { createStore } from "vuex"
import auth from "./modules/auth/index"
import { LOADING_SPINNER_SHOW_MUTATION } from "../../components/store/storeconstans";

const store = createStore({
  modules: {
    auth,

  },
  state() {
    return {
      showloading: false
    }
  },
  mutations: {

    [LOADING_SPINNER_SHOW_MUTATION](state, payload) {
      state.showloading = payload
    }
  }
})
export default store
