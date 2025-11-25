"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { XMarkIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { NeonButton } from "./ui/neon-button";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  platform: "ios" | "macos";
}

const steps = {
  ios: [
    {
      title: "Download the Extension",
      description: "Tap the download button to get Web Summary AI from the App Store.",
      image: "📱",
    },
    {
      title: "Enable in Settings",
      description: "Go to Settings → Safari → Extensions → Enable Web Summary AI",
      image: "⚙️",
    },
    {
      title: "Grant Permissions",
      description: "Allow the extension to access websites. Toggle 'All Websites' or configure per-site.",
      image: "🔐",
    },
    {
      title: "Start Summarizing!",
      description: "Open Safari, tap the 'aA' button, and select Web Summary AI on any page.",
      image: "✨",
    },
  ],
  macos: [
    {
      title: "Download the App",
      description: "Click download to get Web Summary AI from the Mac App Store.",
      image: "💻",
    },
    {
      title: "Open Safari Preferences",
      description: "Safari → Preferences → Extensions → Enable Web Summary AI",
      image: "⚙️",
    },
    {
      title: "Configure Permissions",
      description: "Grant website access permissions. Choose 'Always Allow' for seamless experience.",
      image: "🔐",
    },
    {
      title: "You're Ready!",
      description: "Click the Web Summary AI icon in your Safari toolbar to start summarizing.",
      image: "🚀",
    },
  ],
};

export function OnboardingModal({ isOpen, onClose, platform }: OnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const platformSteps = steps[platform];

  const nextStep = () => {
    if (currentStep < platformSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
      setCurrentStep(0);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
          >
            <div className="relative w-full max-w-2xl bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(34,211,238,0.3)] overflow-hidden">
              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors z-10"
              >
                <XMarkIcon className="w-6 h-6 text-gray-400" />
              </button>

              {/* Content */}
              <div className="p-12">
                {/* Progress bar */}
                <div className="flex gap-2 mb-12">
                  {platformSteps.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                        index <= currentStep
                          ? "bg-linear-to-r from-cyan-400 to-purple-400"
                          : "bg-white/10"
                      }`}
                    />
                  ))}
                </div>

                {/* Step content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center mb-8">
                      <div className="text-8xl mb-6">
                        {platformSteps[currentStep].image}
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-4">
                        {platformSteps[currentStep].title}
                      </h3>
                      <p className="text-lg text-gray-400 leading-relaxed">
                        {platformSteps[currentStep].description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-12">
                  <button
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className="px-6 py-2 rounded-full border border-white/10 bg-white/5 text-gray-400 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
                  >
                    Back
                  </button>

                  <div className="text-sm text-gray-500">
                    Step {currentStep + 1} of {platformSteps.length}
                  </div>

                  <NeonButton onClick={nextStep} size="sm" variant="cyan">
                    {currentStep === platformSteps.length - 1 ? (
                      "Get Started"
                    ) : (
                      <>
                        Next <ArrowRightIcon className="w-4 h-4 inline ml-2" />
                      </>
                    )}
                  </NeonButton>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400" />
              <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-[100px]" />
              <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-[100px]" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
