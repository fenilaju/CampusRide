import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <Hero />
      <Features />
    </div>
  );
}

export default LandingPage;