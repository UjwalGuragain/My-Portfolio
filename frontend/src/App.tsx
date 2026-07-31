import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { LoadingScreen } from "./components/LoadingScreen";
import { Shell } from "./components/Shell";
import { ToastProvider } from "./components/Toast";
import ProjectDemoPage from "./pages/ProjectDemoPage";
import CertificatePage from "./pages/CertificatePage";

const HomePage = lazy(() => import("./pages/HomePage"));
const ResumePage = lazy(() => import("./pages/ResumePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

export default function App() {
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setBooted(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  if (!booted) {
    return <LoadingScreen />;
  }

  return (
    <ToastProvider>
      <BrowserRouter>
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route element={<Shell />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects/:slug/demo" element={<ProjectDemoPage />} />
              <Route path="/certificates/:certificateId" element={<CertificatePage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ToastProvider>
  );
}
