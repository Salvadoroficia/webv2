<template>
  <div id="app">
    <div class="staging">{{msg}}</div>
    <!--<div id="nav">
      <router-link to="/">Home</router-link> |
      <router-link to="/about">About</router-link>
    </div>-->
    <router-view/>
  </div>
</template>

<script>
export default {
  data(){
    return {
      msg: process.env.VUE_APP_TITLE + ' - ' + process.env.VUE_APP_API_URI
    }
  },
  computed: {
    toast(){
      return this.$store.state.toast
    }
  },
  watch:{
    toast(newVal){
      this.$bvToast.toast(newVal.text, {
          title: 'Notificación',
          autoHideDelay: 3000,
          variant: newVal.variant,
          noAutoHide: newVal.noAutoHide,
          solid: true
      })
    }
  }
}
</script>

<style lang="scss">

.staging{
  background-color: yellow;
  position: fixed;
  top: 0;
  z-index: 100;
}

#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  //text-align: center;
  color: #2c3e50;
}
#nav {
  padding: 30px;
  a {
    font-weight: bold;
    color: #2c3e50;
    &.router-link-exact-active {
      color: #42b983;
    }
  }
}
</style>
