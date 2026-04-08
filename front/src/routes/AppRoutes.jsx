import { Route, Routes } from "react-router-dom";
import MainLayout from "../components/Layout/MainLayout";
import HomePage from "../pages/HomePage";
import UploadPage from "../pages/UploadPage";
import VideoPage from "../pages/VideoPage";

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
