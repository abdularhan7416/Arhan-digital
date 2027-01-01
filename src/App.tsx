import PayInvoice from "@/pages/PayInvoice";
import IndiaPage from "@/pages/IndiaPage";
import HyderabadPage from "@/pages/HyderabadPage";
import IndustryPage from "@/pages/IndustryPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  FloatingWhatsApp,
  MobileActionBar,
} from "@/components/FloatingWhatsApp";
import { PageWrapper } from "@/components/PageWrapper";
import HomePage from "@/pages/HomePage";
import ServicesPage from "@/pages/ServicesPage";
import ServiceDetailPage from "@/pages/ServiceDetailPage";
import PortfolioPage from "@/pages/PortfolioPage";

import AboutPage from "@/pages/AboutPage";
import BlogPage from "@/pages/BlogPage";
import ArticlePage from "@/pages/ArticlePage";
import ContactPage from "@/pages/ContactPage";
import PrivacyPage from "@/pages/PrivacyPage";
import TermsPage from "@/pages/TermsPage";
import NotFoundPage from "@/pages/NotFoundPage";
import { lazy, Suspense } from "react";
import VideoGalleryPage from "@/pages/VideoGalleryPage";

const AdminPage = lazy(() => import("@/pages/AdminPage"));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/admin"
          element={
            <Suspense fallback={<p className="p-12">Loading dashboard…</p>}>
              <AdminPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <div className="flex-1 pb-16 md:pb-0">
                <PageWrapper>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/digital-marketing-agency-india" element={<IndiaPage />} />
                    <Route path="/digital-marketing-agency-hyderabad" element={<HyderabadPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route
                      path="/services/ai-video-creation"
                      element={<VideoGalleryPage />}
                    />
                    <Route
                      path="/services/:slug"
                      element={<ServiceDetailPage />}
                    />
                    <Route path="/portfolio" element={<PortfolioPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/blog" element={<BlogPage />} />
                    <Route path="/blog/:slug" element={<ArticlePage />} />
                    <Route path="/industries/:slug" element={<IndustryPage />} />
                    <Route path="/pay-invoice" element={<PayInvoice />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/privacy-policy" element={<PrivacyPage />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </PageWrapper>
              </div>
              <Footer />
              <FloatingWhatsApp />
              <MobileActionBar />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
