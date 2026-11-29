import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

import HomePage from "./pages/HomePage";
import StyleGuidePage from "./pages/StyleGuidePage";

// Starter shell. Add your page to `pages` below and it appears in the nav.
// Keep shared data in App state and pass it down to pages through props.
const pages = [
  { id: "home", label: "Home" },
  { id: "styles", label: "Style Guide" },
  // { id: "browse", label: "Find a Tutor" },
];

function App() {
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState(null);

  function navigate(newPage) {
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  // type: "success" | "info" | "error"
  function showToast(message, type = "success") {
    setToast({ message, type, id: Date.now() });
  }

  let content;
  if (page === "styles") {
    content = <StyleGuidePage onToast={showToast} />;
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
