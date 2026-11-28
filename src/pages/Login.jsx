import { useState } from "react";
import { Brand, PasswordField } from "../shared.jsx";
import { loginAccount } from "../storage.js";

export default function Login({ onLogin, onForgot }) {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault(); setBusy(true); setError("");
    try { onLogin(await loginAccount(email, password)); }
    catch (reason) { setError(reason.message); }
    finally { setBusy(false); }
  };
  return <form className="auth-card login-card" onSubmit={submit}>
    <Brand/><h1>Selamat datang di Lentera Ibadah</h1><p>Masukkan email dan kata sandi yang sudah terdaftar.</p>
    <div className="form-grid"><div className="field field-full"><label htmlFor="loginEmail">Email</label><input id="loginEmail" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required/></div><PasswordField id="loginPassword" label="Kata sandi" name="password" value={password} onChange={(event) => setPassword(event.target.value)}/></div>
    <div className="forgot-row"><button className="text-link" type="button" onClick={onForgot}>Lupa kata sandi?</button></div><p className="inline-error" role="alert">{error}</p><div className="form-actions"><button className="button" type="submit" disabled={busy}>{busy ? "Memeriksa…" : "Masuk"}</button></div><p className="form-foot">Belum punya akun? <a href="#register">Daftar sekarang</a></p>
  </form>;
}
