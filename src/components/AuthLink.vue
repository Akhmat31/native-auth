<script setup>
import { RouterLink } from 'vue-router';

defineProps({
  message: {
    type: String,
    required: true,
  },
  linkText: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <div>
    <p>
      {{ message }} <RouterLink :to="to">
        <b>{{ linkText }}</b>
      </RouterLink>
    </p>
  </div>
</template>