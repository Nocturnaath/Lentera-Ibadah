const PROFILE = "lentera.demo.profile";
const CREDENTIAL = "lentera.demo.credential";
const read = (key) => { try { return JSON.parse(sessionStorage.getItem(key) || "null"); } catch { return null; } };
export const getProfile = () => read(PROFILE);
export const saveProfile = (value) => sessionStorage.setItem(PROFILE, JSON.stringify(value));
export const logout = () => { sessionStorage.removeItem(PROFILE); sessionStorage.removeItem(CREDENTIAL); };
const hex = (bytes) => [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
async function hash(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const result = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256);
  return hex(new Uint8Array(result));
}
export async function registerAccount(data) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const email = data.email.trim().toLowerCase();
  sessionStorage.setItem(CREDENTIAL, JSON.stringify({ email, salt: hex(salt), hash: await hash(data.password, salt) }));
  const profile = { ...data, email };
  delete profile.password; delete profile.confirmPassword;
  saveProfile(profile);
  return profile;
}
export async function loginAccount(email, password) {
  const credential = read(CREDENTIAL);
  if (!credential || credential.email !== email.trim().toLowerCase()) throw new Error("Akun belum ditemukan pada tab ini. Silakan daftar terlebih dahulu.");
  const salt = Uint8Array.from(credential.salt.match(/.{2}/g), (byte) => Number.parseInt(byte, 16));
  if (await hash(password, salt) !== credential.hash) throw new Error("Kata sandi tidak sesuai.");
  return getProfile();
}
