<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import FormInput from '../components/FormInput.vue';
import AuthLink from '../components/AuthLink.vue';

let router = useRouter();
let userName = ref('');
let userPassword = ref('');

function handleRegister() {
   sessionStorage.setItem('register_step_completed', 'true');
   router.push({ name: 'RegisterNext', query: { username: userName.value } });
}
</script>

<template>
  <div>
    <h1>Registrasi</h1>
  </div>
  <div>
    <AuthLink message="Already have account?" link-text="Login here!" to="/login" />
    <form @submit.prevent="handleRegister">
      <FormInput id="user_name" v-model="userName" type="text" name="user_name" placeholder="Create username (Eg. user_name)" input-style="width: 220px;" />
      <br><br>
      <FormInput id="user_passwords" v-model="userPassword" type="password" name="user_passwords" placeholder="Create new password" input-style="width: 220px;" />
      <br><br>
      <input type="submit" value="Register" />
    </form>
  </div>
</template>