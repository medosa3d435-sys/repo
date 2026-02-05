<template>
  <nav class="navbar">
    <ul>
      <li>
        <RouterLink class="nav-link" to="/">Home</RouterLink>
      </li>
      <li v-if="!isAuthenticated">
        <RouterLink class="nav-link" to="/login">login</RouterLink>
      </li>
      <li v-if="!isAuthenticated">
        <RouterLink class="nav-link" to="/signup">signup</RouterLink>
      </li>
      <li v-if="isAuthenticated">
        <RouterLink class="nav-link" to="/postspage">posts</RouterLink>
      </li>
      <li class="nav-item" v-if="isAuthenticated">
        <a href="#" class="nav-link" @click.prevent="onlogout()">log out</a>
      </li>
    </ul>
  </nav>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import { IS_USER_AUTHENTICATED_GETTER, LOGOUT_ACTION } from "./store/storeconstans";

export default {
  name: "NavBar",
  computed: {
    ...mapGetters("auth", {
      isAuthenticated: IS_USER_AUTHENTICATED_GETTER,
    }),
  },
  methods: {
    ...mapActions("auth", {
      logout: LOGOUT_ACTION,
    }),
    onlogout() {
      this.logout();
      this.$router.replace("/login");
    },
  },
};
</script>

<style scoped>
.navbar {
  background-color: #333;
  overflow: hidden;
}

.navbar ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
}

.navbar li {
  float: left;
}

.navbar li a {
  display: block;
  color: white;
  text-align: center;
  padding: 14px 16px;
  text-decoration: none;
}

.navbar li a:hover {
  background-color: #ddd;
  color: black;
}
</style>
