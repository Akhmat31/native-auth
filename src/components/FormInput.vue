<script setup>
defineProps({
  type: {
    type: String,
    default: 'text',
  },
  name: {
    type: String,
    required: true,
  },
  id: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    default: '',
  },
  modelValue: {
    type: String,
    default: '',
  },
  inputStyle: {
    type: String,
    default: '',
  },
});

defineEmits(['update:modelValue']);
</script>

<template>
  <input
    :id="id"
    :type="type"
    :name="name"
    :placeholder="placeholder"
    :style="inputStyle"
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
  >
</template>