"use client";

import { useState } from "react";
import { NeonButton } from "./ui/neon-button";
import { OnboardingModal } from "./onboarding-modal";
import { motion } from "framer-motion";

export function DownloadSection() {
  const [showModal, setShowModal] = useState(false);
  const [platform, setPlatform] = useState<"ios" | "macos">("macos");

  const openModal = (selectedPlatform: "ios" | "macos") => {
    setPlatform(selectedPlatform);
    setShowModal(true);
  };

  return (
    <>
      <section className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent"
          >
            Get Started in Seconds
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 mb-16"
          >
            Choose your platform and follow our simple setup guide
          </motion.p>

          {/* Download cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* macOS Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group relative p-10 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl hover:shadow-[0_0_50px_rgba(34,211,238,0.4)] transition-all duration-500"
            >
              <div className="text-7xl mb-6">💻</div>
              <h3 className="text-3xl font-bold text-white mb-3">macOS Safari</h3>
              <p className="text-gray-400 mb-8">
                For Mac users on macOS 13 Ventura or later
              </p>
              <NeonButton 
                variant="cyan" 
                size="lg"
                onClick={() => openModal("macos")}
                className="w-full"
              >
                Download for Mac
              </NeonButton>
              
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>

            {/* iOS Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="group relative p-10 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl hover:shadow-[0_0_50px_rgba(168,85,247,0.4)] transition-all duration-500"
            >
              <div className="text-7xl mb-6">📱</div>
              <h3 className="text-3xl font-bold text-white mb-3">iOS Safari</h3>
              <p className="text-gray-400 mb-8">
                For iPhone & iPad on iOS 15.4 or later
              </p>
              <NeonButton 
                variant="purple" 
                size="lg"
                onClick={() => openModal("ios")}
                className="w-full"
              >
                Download for iOS
              </NeonButton>
              
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          </div>

          {/* Additional info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-sm text-gray-500"
          >
            Also available for Chrome, Firefox, and Edge • Free forever • No account required
          </motion.div>
        </div>
      </section>

      <OnboardingModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        platform={platform}
      />
    </>
  );
}
