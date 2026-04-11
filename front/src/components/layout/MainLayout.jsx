import { useState } from "react";
import Footer from "./Footer";
import Header from "./Header";
import { Outlet } from "react-router";
import "../../assets/styles/Layout.css";

function MainLayout() {
  const [filters, setFilters] = useState({ title: "", theme: "" });

  return (
    <div className="layout">
      <Header filters={filters} setFilters={setFilters} />

      <main className="layout-main">
        <Outlet context={{ filters, setFilters }} />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
