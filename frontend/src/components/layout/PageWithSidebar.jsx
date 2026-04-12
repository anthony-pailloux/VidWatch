import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import "../../assets/styles/Home.css";

export default function PageWithSidebar() {
  return (
    <div className="home-with-sidebar">
      <Sidebar />
      <div className="home-with-sidebar-main">
        <Outlet />
      </div>
    </div>
  );
}
