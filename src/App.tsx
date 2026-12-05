import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import StickyActions from "./components/StickyActions";
import ScrollToTop from "./components/ScrollToTop";
import SearchModal from "./components/SearchModal";
import CompareModal from "./components/CompareModal";
import CompareBar from "./components/CompareBar";
import ShortlistDrawer from "./components/ShortlistDrawer";
import { TripProvider } from "./context/TripContext";

import Home from "./pages/Home";
import About from "./pages/About";
import Packages from "./pages/Packages";
import PackageDetail from "./pages/PackageDetail";
import Destinations from "./pages/Destinations";
import DestinationDetail from "./pages/DestinationDetail";
import Offers from "./pages/Offers";
import Gallery from "./pages/Gallery";
import Journal from "./pages/Journal";
import JournalPost from "./pages/JournalPost";
import Faq from "./pages/Faq";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import { Privacy, Terms } from "./pages/Legal";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <TripProvider>
      <div className="min-h-screen flex flex-col">
        <ScrollToTop />
        <Navbar />

        {/* pt offsets the fixed navbar on every page except the home hero,
            which sits underneath it by design. pb clears the mobile action bar. */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/packages/:slug" element={<PackageDetail />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:slug" element={<DestinationDetail />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:slug" element={<JournalPost />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
        <CompareBar />
        <StickyActions />
        <SearchModal />
        <CompareModal />
        <ShortlistDrawer />
      </div>
    </TripProvider>
  );
}
