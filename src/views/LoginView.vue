<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import FormInput from '../components/FormInput.vue';
import AuthLink from '../components/AuthLink.vue';
import { getClientToken } from '../utils/token.js';

let router = useRouter();
let userName = ref('');
let userPassword = ref('');
let token = getClientToken(); // demo saja, a.k.a token sementara
function handleLogin() {
    router.push({ name: 'Dashboard', params: { token } });
}
</script>

<template>
  <div>
    <h1>Login first!</h1>
  </div>
  <div>
    <AuthLink message="Don't have account?" link-text="Register account here!" to="/register" />
    <form @submit.prevent="handleLogin">
      <FormInput id="user_name" v-model="userName" type="text" name="user_name" placeholder="Username...." />
      <br><br>
      <FormInput id="user_passwords" v-model="userPassword" type="password" name="user_passwords" placeholder="Password...." />
      <br><br>
      <input type="submit" value="Login" />
    </form>
  </div>
</template>