let TOKEN_STORAGE_KEY = 'c_id_t';

function generateToken() {
  let array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
}
export function getClientToken() {
  let token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (!token) {
    token = generateToken();
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  }
  return token;
}
export function resetClientToken() {
  let token = generateToken();
  localStorage.setItem(TOKEN_STORAGE_KEY, generateToken());
  return generateToken();
}