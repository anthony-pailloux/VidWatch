import { Route, Routes } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import HomePage from "../pages/home/HomePage";
import UploadPage from "../pages/upload/UploadPage";
import VideoPage from "../pages/video/VideoPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/:id" element={<VideoPage />} />
      </Route>
    </Routes>
  );
}
