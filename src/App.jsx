import { useEffect, useState } from "react";
import Homepage from "./pages/Homepage.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Profile from "./pages/Profile.jsx";
import { getProfile, logout, saveProfile } from "./storage.js";
import { Header, Footer, Toast } from "./shared.jsx";

export default function App() {
  const [route, setRoute] = useState(location.hash.slice(1) || "home");
  const [profile, setProfile] = useState(getProfile());
  const [toast, setToast] = useState("");
  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(""), 3200); };

  useEffect(() => {
    const changeRoute = () => setRoute(location.hash.slice(1) || "home");
    window.addEventListener("hashchange", changeRoute);
    return () => window.removeEventListener("hashchange", changeRoute);
  }, []);
  useEffect(() => {
    if (["dashboard", "profil"].includes(route) && !profile) location.hash = "login";
  }, [route, profile]);

  const navigate = (next) => { location.hash = next; setRoute(next); };
  const signOut = () => { logout(); setProfile(null); navigate("home"); notify("Anda telah keluar."); };
  let page;
  if (route === "login") page = <Login onLogin={(user) => { setProfile(user); navigate("dashboard"); notify("Berhasil masuk."); }} onForgot={() => notify("Reset kata sandi belum tersedia pada demo.")} />;
  else if (route === "register") page = <Register onRegister={(user) => { setProfile(user); navigate("dashboard"); notify("Akun demo berhasil dibuat."); }} />;
  else if (route === "profil" && profile) page = <Profile profile={profile} onSave={(next) => { saveProfile(next); setProfile(next); notify("Profil berhasil diperbarui."); }} />;
  else if (route === "dashboard" && profile) page = <Dashboard profile={profile} onLogout={signOut} />;
  else if (["dashboard", "profil"].includes(route) && !profile) page = <Login onLogin={(user) => { setProfile(user); navigate("dashboard"); }} onForgot={() => notify("Reset kata sandi belum tersedia pada demo.")} />;
  else page = <Homepage />;

  const authPage = ["login", "register"].includes(route);
  return <>{!authPage && <Header profile={profile} onLogout={signOut} />}<main id="main" className={authPage ? "auth-main" : `main-shell ${route === "home" ? "public-main" : ""}`}>{page}</main>{route === "home" && <Footer />}<Toast message={toast} /></>;
}
