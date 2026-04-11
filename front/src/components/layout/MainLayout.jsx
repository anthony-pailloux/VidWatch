import Footer from "./Footer";
import Header from "./Header";
import { Outlet } from "react-router";
import "../../assets/styles/Layout.css";

function MainLayout() {
  return (
    <div className="layout">
      <Header />

      <main className="layout-main">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
