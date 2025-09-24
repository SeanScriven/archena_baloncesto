import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import RootLayout from "./layouts/RootLayout";
import CssBaseline from "@mui/material/CssBaseline";
import Home from "./pages/Home";
import Inscripciones from "./pages/Inscripciones";
import theme from "./theme"; // import custom theme

function App() {
  useEffect(() => {
    document.title = "Union Baloncesto Archena";
  }, []);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* RootLayout wraps all pages */}
          <Route path="/" element={<RootLayout />}>
            <Route index element={<Home />} /> {/* Landing page */}
            <Route path="inscripciones" element={<Inscripciones />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;