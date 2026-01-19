import { Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import MainPage from "./Pages/MainPage";
import SignInPage from "./pages/SignInPage";
import AdminHandle from "./Pages/AdminHandle";
import RedirectHandler from "./Pages/RedirectHandler";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className=" w-full h-full bg-amber-100">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/main" element={<MainPage />} />
             <Route path="/adminhandle" element={<AdminHandle />} />
            <Route path="/redirect" element={<RedirectHandler />} />

        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
