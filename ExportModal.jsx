import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle, Package, CreditCard, X } from 'lucide-react';

export default function ExportModal({ isOpen, onClose, ledColor }) {
  const [isGenerating, setIsGenerating] = useState(true);

  // Simulate the AI Video Generation taking 3 seconds
  useEffect(() => {
    if (isOpen) {
      setIsGenerating(true);
      const timer = setTimeout(() => {
        setIsGenerating(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Finalize Your Design</h2>

            {/* AI Generation Status Box */}
            <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-6 mb-6 flex flex-col items-center justify-center text-center min-h-[160px]">
              {isGenerating ? (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex flex-col items-center gap-4"
                >
                  <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                  <div>
                    <p className="text-white font-medium">Generating AI Mockup Video...</p>
                    <p className="text-sm text-neutral-500 mt-1">Rendering reflections and edge-lighting</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Mockup Video Ready!</p>
                    <p className="text-sm text-neutral-500 mt-1">Your design has been successfully processed.</p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Order Summary */}
            <div className="space-y-4 mb-8">
              <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider">Order Summary</h3>

              <div className="flex items-center justify-between p-4 bg-neutral-800/50 rounded-lg border border-neutral-700/50">
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-neutral-400" />
                  <span className="text-neutral-200">Custom Acrylic Canvas (16" x 16")</span>
                </div>
                <span className="text-white font-medium">$149.00</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-neutral-800/50 rounded-lg border border-neutral-700/50">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-5 h-5 rounded-full shadow-lg border border-white/20" 
                    style={{ backgroundColor: ledColor, boxShadow: `0 0 10px ${ledColor}` }}
                  />
                  <span className="text-neutral-200">LED Base & Remote</span>
                </div>
                <span className="text-white font-medium">Included</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button 
              disabled={isGenerating}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                isGenerating 
                  ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed' 
                  : 'bg-white text-black hover:bg-neutral-200 shadow-[0_0_20px_rgba(255,255,255,0.2)]'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              Proceed to Checkout
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}