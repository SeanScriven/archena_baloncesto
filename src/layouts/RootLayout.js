import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function RootLayout() {
  return (
    <>
      <Header />
      {/* Outlet renders the child route content */}
      <Outlet />
      <Footer />
    </>
  );
}

export default RootLayout;