import getters from "./getters"
import actions from "./actions"
import mutaions from "./mutaions";
export default
  {
    namespaced: true,
    state() {
      return {
        Token: '',
        email: '',
        refreshToken: '',
        expiresIn: '',
        userId: '',
      };
    },
    mutaions,
    getters,
    actions
  }
