import { Route, Routes } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import PageWithSidebar from "../components/layout/PageWithSidebar";
import HomePage from "../pages/home/HomePage";
import UploadPage from "../pages/upload/UploadPage";
import VideoPage from "../pages/video/VideoPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="upload" element={<UploadPage />} />
        <Route element={<PageWithSidebar />}>
          <Route index element={<HomePage />} />
          <Route path=":id" element={<VideoPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
