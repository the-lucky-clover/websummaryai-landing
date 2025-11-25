"use client";

import { BentoCard } from "./ui/bento-card";
import { 
  SparklesIcon, 
  ShieldCheckIcon, 
  BoltIcon, 
  CpuChipIcon,
  DevicePhoneMobileIcon,
  GlobeAltIcon
} from "@heroicons/react/24/outline";

const features = [
  {
    icon: SparklesIcon,
    title: "AI-Powered Summaries",
    description: "Advanced language models digest complex content into clear, actionable insights in seconds.",
    color: "cyan",
    span: "col-span-1 row-span-2",
  },
  {
    icon: ShieldCheckIcon,
    title: "Privacy First",
    description: "Zero tracking. Zero data collection. Your browsing stays yours.",
    color: "purple",
    span: "col-span-1",
  },
  {
    icon: BoltIcon,
    title: "Lightning Fast",
    description: "3-second average response time. No waiting, just instant understanding.",
    color: "yellow",
    span: "col-span-1",
  },
  {
    icon: CpuChipIcon,
    title: "Smart Context",
    description: "Understands page structure, extracts key points, and maintains context across sections.",
    color: "pink",
    span: "col-span-1",
  },
  {
    icon: DevicePhoneMobileIcon,
    title: "iOS & macOS Native",
    description: "Seamless Safari integration. Works flawlessly on iPhone, iPad, and Mac.",
    color: "cyan",
    span: "col-span-1",
  },
  {
    icon: GlobeAltIcon,
    title: "Universal Compatibility",
    description: "Works on any website. News, research, documentation, social media, and more.",
    color: "purple",
    span: "col-span-2",
  },
];

export function FeaturesGrid() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Why Web Summary AI?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Built for speed, designed for privacy, powered by cutting-edge AI
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
          {features.map((feature, index) => (
            <BentoCard
              key={index}
              className={feature.span}
              delay={index * 0.1}
              glowColor={feature.color}
            >
              <div className="flex flex-col h-full">
                <div className="mb-6">
                  <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br from-${feature.color}-500/20 to-${feature.color}-600/20 border border-${feature.color}-400/30`}>
                    <feature.icon className={`w-8 h-8 text-${feature.color}-400`} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
