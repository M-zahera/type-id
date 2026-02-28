import { useState } from "react";
import Navbar from "./components/navbar/Navbar";
import Background from "./components/background/Background";
import Signup from "./components/Signup/Signup";
import Signin from "./components/Signin/Signin";
import Dashboard from "./pages/AdminDashboard";
import Home from "./Home/Home";
const App = () => {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen w-full bg-[#0f172a]">
      {/* 1. Only show Navbar if the current page is NOT dashboard */}
      {page !== "dashboard" && <Navbar setPage={setPage} />}

      {/* 2. Content Area */}
      <main className="w-full">
        {page === "home" && <Home />}

        {page === "signup" && <Signup setPage={setPage} />}
        {page === "signin" && <Signin setPage={setPage} />}
        {page === "dashboard" && <Dashboard />}
      </main>
    </div>
  );
};

export default App;