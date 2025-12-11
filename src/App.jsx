import { CssBaseline, Container } from "@mui/material";
import LandingPage from "./pages/LandingPage.jsx";
import Success from "./pages/Success.jsx";
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </>
  );
}
