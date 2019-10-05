<template>
  <div>
    <div id="nav">
      <router-link to="/protected/tea">Home</router-link> |
      <router-link to="/about">About</router-link>
      <b-button style="float: right" variant="danger" @click="disconnect()">Desconectar</b-button>
    </div>
    <router-view/>
  </div>
</template>

<script>
export default {
  methods: {
    disconnect(){
      this.$store.dispatch('signout')
    }
  }
}
</script>