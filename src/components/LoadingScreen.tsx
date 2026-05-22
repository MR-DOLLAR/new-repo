import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2700; // 2.7s
    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentCount = Math.floor(progress * 100);
      
      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        const timeoutId = setTimeout(() => {
          onComplete();
        }, 400);
        return () => clearTimeout(timeoutId);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [onComplete]);

  // Cycle ["Design", "Create", "Inspire"] aligned with count
  const words = ["Design", "Create", "Inspire"];
  const wordIndex = Math.min(Math.floor((count / 100) * words.length), words.length - 1);
  const activeWord = words[wordIndex];

  return (
    <div 
      id="loading-screen"
      className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-8 md:p-16 select-none"
    >
      {/* Top Left: Label */}
      <div className="flex justify-start pt-4">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-xs text-muted uppercase tracking-[0.3em] font-medium"
        >
          Portfolio
        </motion.div>
      </div>

      {/* Center: Rotating Words */}
      <div className="flex justify-center items-center my-auto">
        <div className="h-20 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWord}
              initial={{ y: 24, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -24, opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/90 tracking-wide font-normal"
            >
              {activeWord}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Display: Counter and Progress Bar */}
      <div className="flex flex-col gap-6">
        <div className="flex justify-end pr-4">
          <span className="text-6xl md:text-8xl lg:text-9xl font-display text-text-primary tracking-tighter leading-none tabular-nums font-normal">
            {String(count).padStart(3, "0")}
          </span>
        </div>

        {/* Progress Bar Container */}
        <div className="relative w-full h-[3px] bg-stroke/50 overflow-hidden rounded-full">
          <div
            className="absolute left-0 top-0 h-full accent-gradient transition-all duration-75 ease-out rounded-full"
            style={{
              width: `${count}%`,
              boxShadow: "0 0 12px rgba(137, 170, 204, 0.5)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
