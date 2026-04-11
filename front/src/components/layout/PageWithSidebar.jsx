import Sidebar from "./Sidebar";
import "../../assets/styles/Home.css";

export default function PageWithSidebar({ children }) {
  return (
    <div className="home-with-sidebar">
      <Sidebar />
      <div className="home-with-sidebar-main">{children}</div>
    </div>
  );
}
