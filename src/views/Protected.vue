<template>
  <div>
    <div id="nav">
      <router-link to="/protected/tea">Home</router-link> |
      <router-link to="/protected/employee">Empleados</router-link> |
      <router-link to="/protected/user">Usuarios de aplicación</router-link> |
      <router-link :to="{name: 'memorandumv3'}">Memorandum</router-link> |
      <router-link :to="{name: 'absent'}">Ausentes</router-link>
      <!--<router-link to="/about">About</router-link>-->
      <b-button style="float: right" variant="danger" @click="disconnect()">Desconectar</b-button>
    </div>
    <b-container>
      <b-row align-h="center">      
        <b-col sm="8">
          <router-view/>
        </b-col>
      </b-row>
    </b-container>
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