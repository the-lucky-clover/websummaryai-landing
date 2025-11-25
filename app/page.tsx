import { HeroSection } from "@/components/hero-section";
import { FeaturesGrid } from "@/components/features-grid";
import { DownloadSection } from "@/components/download-section";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <HeroSection />
      <FeaturesGrid />
      <DownloadSection />
      
      {/* Footer */}
      <footer className="relative py-16 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
                Web Summary AI
              </h3>
              <p className="text-gray-500 text-sm">
                Privacy-first AI summaries for Safari
              </p>
            </div>
            
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Support</a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/5 text-center text-sm text-gray-600">
            © 2025 Web Summary AI. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
