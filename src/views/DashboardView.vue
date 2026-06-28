<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

let route = useRoute();
let router = useRouter();

let username = ref('User');
let email = ref('user@example.com');

function editUsername() {
    let newUsername = prompt('Enter new username:', username.value);
    if (newUsername !== null) {
        newUsername = newUsername.trim();
    } else if (!newUsername) {
        alert('Username can\'t be empty!');
    }
    if (!(/^[a-zA-Z0-9_]{3,15}$/).test(newUsername)) {
        alert('Username have to 3-15 characters! and please do not using backspace or other special characters!');
    } else {
        username.value = newUsername;
        alert('Username successfully changed!');
    }
}
function editEmail() {  
    let newEmail = prompt('Enter new email:', email.value);
    if (newEmail !== null) {
        newEmail = newEmail.trim();
    } else if (!newEmail) {
        alert('Invalid email');
    }
    if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(newEmail)) {
        alert('Wrong email format! Try again (E.g: user@example.net)');
    } else {
        email.value = newEmail;
        alert('Email successfully changed!');
    }
}
function handleLogout() {
    router.push('/');
}
</script>
<template>
  <div>
    <h1>Welcome to our websites!</h1>
    <p>This website is under maintenance, please be patient ^_^</p>
  </div>
  <div>
    <table>
      <tr>
        <td style="padding-right: 1.2rem;">
          <b>Username: </b>
        </td>
        <td>{{ username }}</td>
        <td>
          <button @click="editUsername">
            edit username
          </button>
        </td>
      </tr>
      <tr>
        <td><b>Email: </b></td>
        <td>{{ email }}</td>
        <td>
          <button @click="editEmail">
            edit email
          </button>
        </td>
      </tr>
    </table>
    <br><br>
    <form @submit.prevent="handleLogout">
      <input type="submit" value="Log out" />
    </form>
  </div>
</template>