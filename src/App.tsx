import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./components/Hero";
import SelectedWorks from "./components/SelectedWorks";
import Journal from "./components/Journal";
import Explorations from "./components/Explorations";
import Stats from "./components/Stats";
import ContactFooter from "./components/ContactFooter";
import ResumeModal from "./components/ResumeModal";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      {/* Outer wrapper with subtle entrance transition */}
      <div 
        className={`min-h-screen bg-bg text-text-primary overflow-x-hidden selection:bg-[#89AACC] selection:text-bg transition-opacity duration-700 ${
          isLoading ? "opacity-0 select-none pointer-events-none" : "opacity-100"
        }`}
      >
        <Hero 
          activeSection={activeSection} 
          setActiveSection={setActiveSection} 
          onOpenResumeModal={() => setIsResumeOpen(true)}
        />
        
        <SelectedWorks />
        
        <Journal />
        
        <Explorations />
        
        <Stats />
        
        <ContactFooter />

        <ResumeModal 
          isOpen={isResumeOpen} 
          onClose={() => setIsResumeOpen(false)} 
        />
      </div>
    </>
  );
}
