<template>
<b-container>
  <b-row align-h="center">
  <b-col sm="8">
  <div>
    <div id="nav">
      <img id="profile-img" src="../assets/logo_300.png" width="50" height="50"/>
      <b-dropdown text="Secciones">
          <b-dropdown-item href="#" v-for="action in actions" :key="action.code">
              <span @click="select(action.code)">{{action.text}}</span>
          </b-dropdown-item>
      </b-dropdown>
      <b-dropdown variant="warning" style="float: right" :text="userEmail">
          <b-dropdown-item href="#">
              <span @click="show=true">Cambiar contraseña</span>
          </b-dropdown-item>
          <b-dropdown-item href="#">
              <span @click="disconnect()">Cerrar sesión</span>
          </b-dropdown-item>
          <b-dropdown-item href="#">
              <span @click="disconnectAll()">Cerrar todas las sesiones</span>
          </b-dropdown-item>          
      </b-dropdown>
      <b-button style="float: right" @click="refresh()" variant="link">Refrescar app</b-button>
      <!--<b-button style="float: right" variant="danger" @click="disconnect()">Desconectar</b-button>-->
    </div>
  </div>
  </b-col>
    </b-row>
    <!--<router-view/>-->
    <!--<b-container>-->
      <b-row align-h="center">
        <b-col sm="8">
          <router-view/>
        </b-col>
      </b-row>
    <!--</b-container>-->
    <b-modal title="Cambiar contraseña" v-model="show" :hide-footer="true">
        <div>
            <div>Introduce el password</div>
            <b-form-input type="password" v-model="password"></b-form-input>
            <div>Repite el password</div>
            <b-form-input type="password" v-model="passwordRepeat"></b-form-input>
            <b-button :disabled="!equalPasswords" @click="changePassword()">Actualizar contraseña</b-button>
        </div>
    </b-modal>
</b-container>
</template>

<script>
import { getUserData } from './../user'

export default {
  data(){
    return {
      show: false,
      password: null,
      passwordRepeat: null,
    }
  },
  computed: {
    equalPasswords(){
      return this.password === this.passwordRepeat && this.password !== null
    },
    userEmail(){
      return 'Cuenta de ' + getUserData('email')
    },
    role(){
      return getUserData('role')
    },
    actions(){
      return [
      {
          text: 'Usuarios',
          code: 'users',
          roles: ['admin', 'terapeuta', 'administrativa']
      },
      {
          text: 'Padres',
          code: 'parents',
          roles: ['admin', 'terapeuta', 'administrativa']
      },
      {
          text: 'Empleados',
          code: 'employees',
          roles: ['admin', 'terapeuta', 'administrativa']
      },
      {
          text: 'Usuarios de aplicación',
          code: 'userapp',
          roles: ['admin']
      },
      {
          text: 'Memorandum',
          code: 'memorandum',
          roles: ['admin', 'terapeuta']
      },
      {
          text: 'Ausentes',
          code: 'absent',
          roles: ['admin', 'terapeuta']
      }
      ]//.filter(x => x.roles.includes(this.role))
      .filter(x => x.roles.reduce((prev, curr) => prev || this.role.startsWith(curr), false) == true)
    }
  },
  methods: {
    changePassword(){
      this.$store.dispatch('user/patchField', 
          {
              id: getUserData('id'),
              field: 'password', 
              value: this.password,
              fetch: 'search',
              dest: 'items'
          })
      this.show = false
    },
    select(code){
      if(code === 'users'){
          this.$router.push({name: 'tea'})
      }
      else if(code === 'parents'){
          this.$router.push({name: 'parent'})
      }
      else if(code === 'employees'){
          this.$router.push({name: 'employee'})
      }
      else if(code === 'userapp'){
          this.$router.push({name: 'user'})
      }
      else if(code === 'memorandum'){
          this.$router.push({name: 'memorandumv3'})
      }
      else if(code === 'absent'){
          this.$router.push({name: 'absent'})
      }
    },
    disconnect(){
      this.$store.dispatch('signout')
    },
    disconnectAll(){
      this.$store.dispatch('user/patchField', 
          {
              id: getUserData('id'),
              field: 'timestamp', 
              value: 0
          })
      this.$store.dispatch('signout')
    },
    refresh(){
      window.location.reload(true)
    }
  }
}
</script>