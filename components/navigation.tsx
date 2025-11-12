"use client"

import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"

interface NavigationProps {
  currentSlide: number
  totalSlides: number
  isAutoPlay: boolean
  onPrev: () => void
  onNext: () => void
  onToggleAutoPlay: () => void
  onGoToSlide: (index: number) => void
}

export default function Navigation({
  currentSlide,
  totalSlides,
  isAutoPlay,
  onPrev,
  onNext,
  onToggleAutoPlay,
  onGoToSlide,
}: NavigationProps) {
  return (
    <motion.div
      className="relative z-20 bg-gradient-to-t from-black via-black/80 to-transparent px-4 py-8"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Slide indicators */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <motion.button
              key={i}
              onClick={() => onGoToSlide(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentSlide ? "bg-emerald-500 w-8" : "bg-slate-700 hover:bg-slate-600 w-2"
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
            />
          ))}
        </div>

        {/* Main controls */}
        <div className="flex items-center justify-between">
          <motion.button
            onClick={onPrev}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-emerald-500/20 to-slate-800/50 border border-emerald-500/50 text-white font-semibold hover:border-emerald-500 transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16, 185, 129, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft size={20} />
            <span className="hidden sm:inline">Anterior</span>
          </motion.button>

          <div className="flex items-center gap-4">
            <motion.button
              onClick={onToggleAutoPlay}
              className={`p-3 rounded-lg transition-all duration-300 backdrop-blur-sm border ${
                isAutoPlay
                  ? "bg-emerald-500/30 border-emerald-500/50 text-emerald-300"
                  : "bg-slate-800/50 border-slate-700/50 text-slate-400 hover:text-emerald-300"
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isAutoPlay ? <Pause size={20} /> : <Play size={20} />}
            </motion.button>

            <div className="text-slate-400 font-semibold text-center px-4 py-2 bg-slate-800/30 rounded-lg border border-slate-700/50 backdrop-blur-sm">
              {currentSlide + 1} / {totalSlides}
            </div>
          </div>

          <motion.button
            onClick={onNext}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-emerald-500/20 to-slate-800/50 border border-emerald-500/50 text-white font-semibold hover:border-emerald-500 transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16, 185, 129, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="hidden sm:inline">Próximo</span>
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
