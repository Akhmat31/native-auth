<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import FormInput from '../components/FormInput.vue';
import { getClientToken } from '../utils/token.js';

let route = useRoute();
let router = useRouter();

let displayUsername = computed(() => route.query.username || ''); //qparam sementara tuk pengganti token
let fullName = ref('');
let email = ref('');
let description = ref('');
let token = getClientToken();
    
function handleSubmit() {
    sessionStorage.removeItem('register_step_completed'); // disimpan di sesstorage pengganti sementara cookie & auth token
    router.push({ name: 'Dashboard', params: { token } });
}
</script>
<template>
  <div>
    <h1>Welcome {{ displayUsername }}</h1>
  </div>
  <div>
    <form @submit.prevent="handleSubmit">
      <FormInput id="username" v-model="fullName" type="text" name="username" placeholder="What's your name?" input-style="width: 220px;" />
      <br><br>
      <FormInput id="email" v-model="email" type="email" name="email" placeholder="Your personal email" input-style="width: 220px;" />
      <br><br>
      <FormInput id="description" v-model="description" type="text" name="description" placeholder="What's your role at?" input-style="width: 220px;" />
      <br><br>
      <input type="submit" value="Register" />
    </form>
  </div>
</template>