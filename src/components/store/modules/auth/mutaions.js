import { SET_USER_TOKEN_DATA_MUTATIONS } from "../../storeconstans";

export default {
  [SET_USER_TOKEN_DATA_MUTATIONS](state, payload) {
    state.email = payload.email
    state.token = payload.token
    state.expiresId = payload.expiresId
    state.refreshToken = payload.refreshtoken
    state.userId = payload.localId
  }
}
