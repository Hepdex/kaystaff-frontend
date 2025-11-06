import Home from "./Pages/Home"
import AboutUs from "./Pages/About";
import ServicesPage from "./Pages/ServicesPage";
import ContactPage from "./Pages/Contact";
import HireTalentsPage from "./Pages/HireTalents";
import RemoteJobsPage from "./Pages/RemoteJobs";
import JobSearch from "./Pages/JobSearch";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Resume from "./Components/Resume";
import LoginAdmin from "./Pages/LoginAdmin";
import Faq from "./Pages/Faq";
import PolicyPage from "./Pages/Policy";
import TermsPage from "./Pages/TermsPage";
import AccessibilityPage from "./Pages/AccessibilityPage";
import EthicsPage from "./Pages/EthicsPage";
import SitemapPage from "./Pages/Sitemap";
import CarreerPage from "./Pages/CarreerPage";
import DashboardPage from "./Pages/DasboardPage";
import DashboardMain from "./Components/DashboardMain";
import DashboardJobs from "./Components/DashboardJobs";
import DashboardApplications from "./Components/DashboardAplications";
import DashboardCandidates from "./Components/DashboardCandidates";
import DashboardMessages from "./Components/DashboardMessages";
import DashboardRequirements from "./Components/DashboardRequiremets";
import AddJob from "./Components/DasboardPostJobs";
import JobDetailsPage from "./Pages/JobDetailsPage";
import JobApplicationPage from "./Pages/JobApplicationPage";
import DashboardJobDetails from "./Components/DashboardJobDetails";
import DashboardEditJob from "./Components/DashboardEditJob";
import RegisterAdmin from "./Components/RegisterAdmin";



function App() {
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/hire-talents" element={<HireTalentsPage />} />
        <Route path="/find-jobs" element={<RemoteJobsPage />} />
        <Route path="/jobs" element={<JobSearch />} />
        <Route path="/job-detail/:id" element={<JobDetailsPage />} />
        <Route path="/apply-job/:id" element={<JobApplicationPage />} />
        <Route path="/submit-resume" element={<Resume />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/policy" element={<PolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/accessibility" element={<AccessibilityPage />} />
        <Route path="/ethics" element={<EthicsPage />} />
        <Route path="/sitemap" element={<SitemapPage />} />
        <Route path="/career" element={<CarreerPage />} />
        <Route path="/login" element={<LoginAdmin />} />
        <Route path="/dashboard" element={<DashboardPage />} >
          <Route index element={<DashboardMain />} />
          <Route path="post-job" element={<AddJob />} />
          <Route path="jobs" element={<DashboardJobs />} />
          <Route path="job-detail/:id" element={<DashboardJobDetails />} />
          <Route path="edit-job/:id" element={<DashboardEditJob />} />
          <Route path="candidates" element={<DashboardCandidates />} />
          <Route path="applications" element={<DashboardApplications />} />
          <Route path="messages" element={<DashboardMessages />} />
          <Route path="requirements" element={<DashboardRequirements />} />
          <Route path="register-admin" element={<RegisterAdmin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
