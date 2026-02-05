<template>
  <NavBar />
  <TheLoader v-if="showloading"></TheLoader>
  <div class="container">
    <div class="row">
      <div class="col-md-12">
        <div>
          <RouterView></RouterView>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import NavBar from "./components/NavBar.vue";
import TheLoader from "./components/TheLoader.vue";
import { AUTH_LOIN_ACTION } from "./components/store/storeconstans";
export default {
  name: "App",
  components: {
    TheLoader,
    NavBar,
  },
  created() {
    this.$store.dispatch(`auth/${AUTH_LOIN_ACTION}`);
  },
  computed: {
    ...mapState({
      showloading: (state) => state.showloading,
    }),
  },
};
</script>
<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
</style>
