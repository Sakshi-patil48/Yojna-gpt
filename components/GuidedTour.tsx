
import React, { useState } from 'react';

interface Props {
  onFinish: () => void;
}

const steps = [
  {
    title: "Welcome to YojnaGPT! 🙏",
    description: "I am your personal AI liaison for Indian Government schemes. My mission is to ensure no citizen misses out on their entitled benefits due to a lack of awareness.",
    icon: "🇮🇳",
    color: "from-orange-500 to-orange-600",
    details: ["Multilingual Support", "Voice & Text", "24/7 Availability"]
  },
  {
    title: "AI Smart Assistant 💬",
    description: "Simply type or speak to me. I understand natural language like 'I need a scholarship for my daughter.'",
    subFeature: "Wizard Mode",
    subDescription: "Enable 'Step-by-Step' in chat to have me ask YOU the right questions to find perfect matches.",
    icon: "🤖",
    color: "from-blue-500 to-blue-600",
    details: ["Voice Dictation", "Auto-Speak Responses", "Step-by-Step Guidance"]
  },
  {
    title: "Scheme Pulse ✨",
    description: "Stay ahead with our real-time feed of the latest government notifications. I scan official portals 24/7.",
    icon: "📡",
    color: "from-green-500 to-green-600",
    details: ["Verified Today Status", "YouTube Tutorials", "Direct Apply Links"]
  },
  {
    title: "Secure Citizen Vault 🛡️",
    description: "Upload your IDs and documents. I'll verify their validity and expiry using AI vision.",
    icon: "🔐",
    color: "from-purple-500 to-purple-600",
    details: ["Local-First Encryption", "Multimodal PDF/Image Scan", "Expiry Alerts"]
  },
  {
    title: "Scheme Comparator ⚖️",
    description: "Unsure which program is better? Compare two schemes side-by-side to see a detailed table of benefits.",
    icon: "📊",
    color: "from-red-500 to-red-600",
    details: ["Side-by-Side Table", "AI Summary", "Document Checklists"]
  },
  {
    title: "Trust Score & Perks 🏆",
    description: "Complete your profile to earn points. High-tier citizens unlock exclusive automation features.",
    icon: "🥇",
    color: "from-yellow-500 to-orange-500",
    details: ["WhatsApp Scheme Alerts", "AI Form Pre-checking", "DigiLocker Integration"]
  }
];

const GuidedTour: React.FC<Props> = ({ onFinish }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isNewUserConfirm, setIsNewUserConfirm] = useState<boolean | null>(null);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onFinish();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (isNewUserConfirm === null) {
    return (
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md animate-in fade-in duration-300">
        <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden text-center p-8 space-y-6 border dark:border-slate-700">
          <div className="w-20 h-20 bg-orange-100 dark:bg-orange-900/30 rounded-3xl flex items-center justify-center mx-auto text-4xl animate-bounce">
            👋
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold dark:text-white">New to YojnaGPT?</h2>
            <p className="text-slate-500 dark:text-slate-400">Welcome! Would you like a quick step-by-step guide to our AI features?</p>
          </div>
          <div className="flex flex-col gap-3 pt-2">
            <button 
              onClick={() => setIsNewUserConfirm(true)}
              className="w-full py-4 bg-orange-600 text-white rounded-2xl font-bold shadow-lg shadow-orange-200 dark:shadow-none hover:bg-orange-700 transition-all flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-map-location-dot"></i>
              Start Feature Tour
            </button>
            <button 
              onClick={onFinish}
              className="w-full py-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 font-medium text-sm transition-colors"
            >
              Skip and Explore Manually
            </button>
          </div>
        </div>
      </div>
    );
  }

  const step = steps[currentStep];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-800 w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative border dark:border-slate-700 max-h-[95vh]">
        
        {/* Top Progress bar */}
        <div className="absolute top-0 inset-x-0 flex h-1.5 z-20">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`flex-1 transition-all duration-500 ${i <= currentStep ? 'bg-orange-500' : 'bg-slate-200 dark:bg-slate-700'}`}
            />
          ))}
        </div>

        <div className="p-8 md:p-10 space-y-6 flex-1 flex flex-col items-center text-center overflow-y-auto">
          <div className={`w-24 h-24 rounded-[32px] bg-gradient-to-br ${step.color} flex items-center justify-center text-5xl shadow-xl animate-in zoom-in-50 duration-500 text-white shrink-0`}>
            {step.icon}
          </div>

          <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500 w-full">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {step.title}
            </h3>
            <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-md mx-auto">
              {step.description}
            </p>

            {(step as any).subFeature && (
              <div className="mt-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-2xl border border-orange-100 dark:border-orange-800 text-left">
                <h4 className="text-sm font-bold text-orange-600 flex items-center gap-2">
                  <i className="fa-solid fa-star"></i> {(step as any).subFeature}
                </h4>
                <p className="text-xs text-orange-800 dark:text-orange-300 mt-1 leading-relaxed">
                  {(step as any).subDescription}
                </p>
              </div>
            )}

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {step.details.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-900 rounded-xl border dark:border-slate-700">
                  <i className="fa-solid fa-circle-check text-[10px] text-green-500"></i>
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 text-left">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-900/50 border-t dark:border-slate-700 flex items-center justify-between gap-4">
          <button 
            onClick={onFinish}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-[10px] uppercase tracking-widest transition-colors"
          >
            End Tour
          </button>
          
          <div className="flex gap-2">
            {currentStep > 0 && (
              <button 
                onClick={handleBack}
                className="px-5 py-2.5 bg-white dark:bg-slate-800 border dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all"
              >
                Back
              </button>
            )}
            <button 
              onClick={handleNext}
              className="px-7 py-2.5 bg-orange-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-orange-200 dark:shadow-none hover:bg-orange-700 transition-all min-w-[110px]"
            >
              {currentStep === steps.length - 1 ? 'Start Using YojnaGPT 🚀' : 'Next Step →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidedTour;
