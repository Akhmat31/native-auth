<script setup>
import { useRouter } from 'vue-router';

let router = useRouter();

function getStarted() {
    router.push('/login');
}
</script>
<template>
  <div class="wrapper">
    <div>
      <h1>Start building!</h1>
      <p>Create your best and trusted services at our server!</p>
    </div>
    <div class="btn-section">
      <button @click="getStarted">
        Get started!
      </button>
    </div>
  </div>
</template>