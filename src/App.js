import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

import HomePage from "./pages/HomePage";
import StyleGuidePage from "./pages/StyleGuidePage";
import RegisterPage from "./pages/RegisterPage";
import BrowsePage from "./pages/BrowsePage";
import ProfilePage from "./pages/ProfilePage";
import StaffPanelPage from "./pages/StaffPanelPage";

import { INITIAL_USERS, MODULES, AVATAR_COLOURS } from "./data/seedData";

// Starter shell. Add your page to `pages` below and it appears in the nav.
// Keep shared data in App state and pass it down to pages through props.
const pages = [
  { id: "home", label: "Home" },
  { id: "browse", label: "Find a Tutor" },
  { id: "profile", label: "My Profile" },
  { id: "staff", label: "Staff Panel" },
  { id: "register", label: "Register" },
  { id: "styles", label: "Style Guide" },
];

function App() {
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState(null);

  // ---- Part 1: users, registration & tutor approval ----
  const [users, setUsers] = useState(INITIAL_USERS);
  const [currentUserId, setCurrentUserId] = useState(null); // who is "logged in" after registering
  const [viewedUserId, setViewedUserId] = useState(null); // whose profile is open (null = my own)
  const modules = MODULES;

  function navigate(newPage) {
    if (newPage === "profile") setViewedUserId(null);
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  // type: "success" | "info" | "error"
  function showToast(message, type = "success") {
    setToast({ message, type, id: Date.now() });
  }

  function registerUser(form) {
    const newUser = {
      ...form,
      id: Date.now(),
      status: form.role === "tutor" ? "Pending" : "Approved",
      color: AVATAR_COLOURS[users.length % AVATAR_COLOURS.length],
      joined: new Date().toISOString().slice(0, 10),
      reviews: [],
    };
    setUsers([...users, newUser]);
    setCurrentUserId(newUser.id);
    showToast(form.role === "tutor" ? "Application sent! Staff will review it soon." : `Welcome, ${form.name}!`);
    navigate("profile");
  }

  function updateUser(id, changes) {
    setUsers(users.map((u) => (u.id === id ? { ...u, ...changes } : u)));
  }

  // status: "Approved" | "Rejected" | "Pending"
  function setTutorStatus(id, status, reason = "") {
    updateUser(id, { status, rejectReason: status === "Rejected" ? reason : "" });
    const tutor = users.find((u) => u.id === id);
    showToast(`${tutor.name} is now ${status.toLowerCase()}.`, status === "Rejected" ? "info" : "success");
  }

  function openProfile(id) {
    setViewedUserId(id);
    setPage("profile");
    window.scrollTo(0, 0);
  }

  let content;
  if (page === "styles") {
    content = <StyleGuidePage onToast={showToast} />;
  } else if (page === "register") {
    content = <RegisterPage users={users} modules={modules} onRegister={registerUser} onNavigate={navigate} />;
  } else if (page === "browse") {
    content = <BrowsePage users={users} modules={modules} onViewProfile={openProfile} />;
  } else if (page === "profile") {
    content = (
      <ProfilePage
        users={users}
        userId={viewedUserId ?? currentUserId}
        currentUserId={currentUserId}
        onUpdateUser={updateUser}
        onNavigate={navigate}
        onToast={showToast}
      />
    );
  } else if (page === "staff") {
    content = <StaffPanelPage users={users} onSetTutorStatus={setTutorStatus} onViewProfile={openProfile} />;
  } else {
    content = <HomePage onNavigate={navigate} />;
  }

  return (
    <div className="app">
      <Header pages={pages} page={page} onNavigate={navigate} />
      <main className="container">{content}</main>
      <Footer />
      {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default App;
