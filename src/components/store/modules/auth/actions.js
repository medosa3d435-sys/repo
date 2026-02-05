import axios from "axios";
import { SET_USER_TOKEN_DATA_MUTATIONS, SIGNUP_ACTION, LOGIN_ACTION, LOGOUT_ACTION, AUTH_ACTION, AUTH_LOIN_ACTION } from "../../storeconstans";
import SignupValidation from "@/components/services/signupvalidton";
export default {
  [LOGOUT_ACTION](context) {
    context.commit(SET_USER_TOKEN_DATA_MUTATIONS, {
      email: null,
      token: null,
      expiresIn: null,
      refreshToken: null,
      userId: null
    })
    localStorage.removeItem("userdata")
  },
  async [LOGIN_ACTION](context, payload) {
    return context.dispatch(AUTH_ACTION, {
      ...payload, url: 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyB7wIC7dTZs90SiPSdpv-ZddIc6wvKK9II'
    })
  },
  async[SIGNUP_ACTION](context, payload) {
    return context.dispatch(AUTH_ACTION, {
      ...payload, url: "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyB7wIC7dTZs90SiPSdpv-ZddIc6wvKK9II"
    })
  },
  [AUTH_LOIN_ACTION](context) {
    let userdata = localStorage.getItem('userdata');
    if (userdata) {
      context.commit(SET_USER_TOKEN_DATA_MUTATIONS, JSON.parse(userdata))
    }
  },
  async [AUTH_ACTION](context, payload) {
    let postData = {
      email: payload.email,
      password: payload.password,
      returnSecureToken: true
    }
    let response = '';
    try {
      response = await axios.post(payload.url, postData)
    }
    catch (err) {



      let errorMessage = SignupValidation.getErrorMessageFromCode(err.response.data.error.errors[0].message)
      // throw errorMessage;
      console.log(errorMessage);
      throw errorMessage



    };

    if (response.status === 200) {
      let tokendata = {
        email: response.data.email,
        token: response.data.idToken,
        expiresIn: response.data.expiresIn,
        refreshToken: response.data.refreshToken,
        userId: response.data.localId
      };
      localStorage.setItem('userdata', JSON.stringify(tokendata))
      context.commit(SET_USER_TOKEN_DATA_MUTATIONS, tokendata)
    }
  }
  ,


}

