import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import LearningSection from "./components/LearningSection";
import TrendingCourses from "./components/TrendingCourses";
import AiBanner from "./components/AiBanner";
import CategoryCourses from "./components/CategoryCourses";
import TrustedCompanies from "./components/TrustedCompanies";
import CareerBanner from "./components/CareerBanner";
import PopularSkills from "./components/PopularSkills";
import Footer from "./components/Footer";

import BusinessPage from "./pages/BusinessPage";
import CoursesPage from "./components/pages/CoursesPage";
import LearningPage from "./components/pages/LearningPage";
import CourseCheckout from "./components/CourseCheckout";

import AICoursesPage from "./components/pages/AICoursesPage";
import CertificationPage from "./components/pages/CertificationPage";
import DataSciencePage from "./components/pages/DataSciencePage";

import CertificationPlayer from "./components/pages/CertificationPlayer";
import DataSciencePlayer from "./components/pages/DataSciencePlayer";

import PremiumCoursePage from "./components/pages/PremiumCoursePage";
import AIPremiumPage from "./components/pages/AIPremiumPage";
import CloudEngineerPage from "./components/pages/CloudEngineerPage";
import DataScientistPage from "./components/pages/DataScientistPage";
import DigitalMarketerPage from "./components/pages/DigitalMarketerPage";
import CareerAcceleratorsPage from "./components/pages/CareerAcceleratorsPage";

function Home() {
  return (
    <>
      <Navbar />
      <Banner />
      <LearningSection />
      <TrendingCourses />
      <AiBanner />
      <CategoryCourses />
      <TrustedCompanies />
      <CareerBanner />
      <PopularSkills />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route
        path="/business"
        element={<BusinessPage />}
      />

      <Route
        path="/courses"
        element={<CoursesPage />}
      />

      <Route
        path="/learning"
        element={<LearningPage />}
      />

      <Route
        path="/checkout"
        element={<CourseCheckout />}
      />

      <Route
        path="/ai-courses"
        element={<AICoursesPage />}
      />

      <Route
        path="/certification-courses"
        element={<CertificationPage />}
      />

      <Route
        path="/data-science-courses"
        element={<DataSciencePage />}
      />

      <Route
        path="/certification/:id"
        element={<CertificationPlayer />}
      />

      <Route
        path="/data-science-player/:id"
        element={<DataSciencePlayer />}
      />

      <Route
        path="/premium-course"
        element={<PremiumCoursePage />}
      />

      <Route
        path="/ai-premium"
        element={<AIPremiumPage />}
      />
      <Route
  path="/cloud-engineer"
  element={<CloudEngineerPage />}
/>

<Route
  path="/data-scientist"
  element={<DataScientistPage />}
/>

<Route
  path="/digital-marketer"
  element={<DigitalMarketerPage />}
/>

<Route
  path="/career-accelerators"
  element={<CareerAcceleratorsPage />}
/>

    </Routes>
  );
}

export default App;