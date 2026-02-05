<template>
  <div>
    <h1 class="text-dark">Posts page</h1>
  </div>
</template>
<script>
import { mapGetters, mapMutations } from "vuex";
import { GET_USER_TOKEN_GETTER, LOADING_SPINNER_SHOW_MUTATION } from "./store/storeconstans";
import axiosinestance from "./services/axiostoken";
export default {
  data() {
    return {
      posts: [],
    };
  },
  computed: {
    ...mapGetters("auth", {
      token: GET_USER_TOKEN_GETTER,
    }),
  },
  mounted() {
    axiosinestance
      .get(`https://vue-auth123-b0c46-default-rtdb.firebaseio.com/posts.json?auth=`)
      .then((response) => {
        this.formatposts(response.data);
      });
  },
  methods: {
    ...mapMutations({
      showloading: LOADING_SPINNER_SHOW_MUTATION,
    }),
    formatposts(posts) {
      for (let key in posts) {
        this.posts.push({ ...posts[key], id: key });
      }
      console.log(this.posts);
    },
  },
};
</script>

<style scoped></style>
