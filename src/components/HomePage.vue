<template>
  <div class="home-page">
    <h1>Welcome to the Home Page</h1>
    <p>This is the home page of our Vue application.</p>
  </div>
  <div>
    <router-link to="/postspage"> go to posts page</router-link>
  </div>
</template>

<script>
export default {};
</script>

<style scoped>
.home-page {
  text-align: center;
  margin-top: 50px;
}

.home-page h1 {
  font-size: 2em;
  color: #42b983;
}

.home-page p {
  font-size: 1.2em;
  color: #333;
}
</style>
