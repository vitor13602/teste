"use client"

import { motion } from "framer-motion"

interface SlideProps {
  slide: any
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
}

export default function Slide({ slide }: SlideProps) {
  if (slide.type === "cover") {
    return (
      <motion.div
        className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-600 via-black to-slate-900 rounded-2xl p-8 md:p-12 relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <img
            src="/professional-relay-race-athletes-running-with-bato.jpg"
            alt="Relay race athletes"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
        </div>

        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        <div
          className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "0.5s" }}
        ></div>

        <div className="relative z-10 text-center flex flex-col items-center justify-center h-full w-full">
          {/* Main title */}
          <motion.h1
            className="text-6xl md:text-8xl font-black text-white mb-4 text-balance tracking-tighter drop-shadow-lg"
            variants={itemVariants}
          >
            {slide.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-2xl md:text-4xl text-emerald-300 mb-12 font-light tracking-wide"
            variants={itemVariants}
          >
            {slide.subtitle}
          </motion.p>

          {/* Presenters section */}
          <motion.div className="mb-16 space-y-2" variants={containerVariants}>
            <motion.p
              className="text-sm md:text-base text-slate-400 uppercase tracking-widest font-semibold mb-4"
              variants={itemVariants}
            >
              Apresentação realizada por
            </motion.p>
            <div className="space-y-3">
              {slide.presenters.map((presenter: string, i: number) => (
                <motion.p
                  key={i}
                  className="text-xl md:text-2xl text-emerald-200 font-semibold"
                  variants={itemVariants}
                >
                  {presenter}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* Teacher and classroom info */}
          <motion.div
            className="bg-gradient-to-r from-emerald-500/30 to-blue-500/20 rounded-lg p-6 md:p-8 border border-emerald-400/50 backdrop-blur-md"
            variants={itemVariants}
          >
            <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold mb-2">Professora</p>
                <p className="text-3xl md:text-4xl font-bold text-emerald-300">{slide.teacher}</p>
              </div>
              <div className="hidden md:block w-px h-12 bg-emerald-500/50"></div>
              <div className="text-center">
                <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold mb-2">Turma</p>
                <p className="text-3xl md:text-4xl font-bold text-emerald-300">{slide.classroom}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative bottom line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        ></motion.div>
      </motion.div>
    )
  }

  if (slide.type === "title") {
    return (
      <motion.div
        className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-600 via-slate-900 to-black rounded-2xl p-12 relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <img
            src="/relay-race-team-athletes-sprinting-track-and-field.jpg"
            alt="Team relay race"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
        </div>

        {/* Background animated elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        <div
          className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>

        <div className="relative z-10 text-center">
          <motion.h1
            className="text-7xl md:text-8xl font-black text-white mb-6 text-balance tracking-tighter"
            variants={itemVariants}
          >
            {slide.title}
          </motion.h1>
          <motion.p className="text-2xl md:text-3xl text-emerald-300 mb-12 font-light" variants={itemVariants}>
            {slide.subtitle}
          </motion.p>

          <motion.div className="space-y-3" variants={itemVariants}>
            {slide.presenters.map((presenter: string, i: number) => (
              <motion.p key={i} className="text-xl text-slate-200 font-medium" variants={itemVariants}>
                {presenter}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </motion.div>
    )
  }

  if (slide.type === "content") {
    return (
      <motion.div
        className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-black to-slate-900 rounded-2xl p-12 relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <img
            src="/athletic-training-relay-batons-professional-sports.jpg"
            alt="Athletic training"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/70 to-black"></div>
        </div>

        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse"></div>

        <motion.div className="text-6xl mb-6 relative z-10" variants={itemVariants}>
          {slide.emoji}
        </motion.div>

        <motion.h2
          className="text-5xl md:text-6xl font-black text-white mb-8 text-center text-balance relative z-10"
          variants={itemVariants}
        >
          {slide.title}
        </motion.h2>

        <motion.div
          className="space-y-6 text-lg md:text-xl text-slate-200 max-w-4xl relative z-10"
          variants={containerVariants}
        >
          {slide.content.map((text: string, i: number) => (
            <motion.p key={i} className="leading-relaxed font-light text-balance" variants={itemVariants}>
              • {text}
            </motion.p>
          ))}
        </motion.div>
      </motion.div>
    )
  }

  if (slide.type === "benefits") {
    return (
      <motion.div
        className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-black to-slate-900 rounded-2xl p-12 relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <img
            src="/fitness-health-benefits-athletes-training-wellness.jpg"
            alt="Fitness benefits"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/70 to-black"></div>
        </div>

        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>

        <motion.div className="text-6xl mb-6 relative z-10" variants={itemVariants}>
          {slide.emoji}
        </motion.div>

        <motion.h2
          className="text-5xl md:text-6xl font-black text-white mb-8 text-center relative z-10"
          variants={itemVariants}
        >
          {slide.title}
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl relative z-10"
          variants={containerVariants}
        >
          {slide.benefits.map((benefit: any, i: number) => (
            <motion.div
              key={i}
              className="bg-gradient-to-br from-emerald-500/20 to-slate-800/50 rounded-xl p-6 border border-emerald-500/30 backdrop-blur-sm"
              variants={itemVariants}
              whileHover={{ scale: 1.05, borderColor: "#10b981" }}
            >
              <h3 className="text-2xl font-bold text-emerald-300 mb-4">{benefit.category}</h3>
              <ul className="space-y-3">
                {benefit.items.map((item: string, j: number) => (
                  <li key={j} className="text-slate-200 text-sm leading-relaxed font-light">
                    ✓ {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    )
  }

  if (slide.type === "activity") {
    return (
      <motion.div
        className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-600/10 via-black to-slate-900 rounded-2xl p-12 relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <img src="/team-activity-relay-race-athletes-running-challeng.jpg" alt="Team activity" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/80"></div>
        </div>

        <div className="absolute top-0 left-1/2 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>

        <motion.div className="text-6xl mb-6 relative z-10" variants={itemVariants}>
          {slide.emoji}
        </motion.div>

        <motion.h2
          className="text-5xl md:text-6xl font-black text-white mb-8 text-center relative z-10"
          variants={itemVariants}
        >
          {slide.title}
        </motion.h2>

        <motion.div className="space-y-8 w-full max-w-3xl relative z-10" variants={containerVariants}>
          <motion.div className="space-y-3" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-emerald-300">Integrantes:</h3>
            <div className="space-y-2">
              {slide.members.map((member: string, i: number) => (
                <p key={i} className="text-xl text-slate-200 font-light">
                  {member}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bg-gradient-to-r from-emerald-500/30 to-blue-500/30 rounded-xl p-6 border border-emerald-500/50 backdrop-blur-sm"
            variants={itemVariants}
          >
            <h3 className="text-2xl font-bold text-emerald-300 mb-4">Desafio:</h3>
            <p className="text-lg text-slate-200 font-light mb-4">{slide.challenge}</p>
            <p className="text-emerald-300 font-semibold">⏱️ Tempo: {slide.time}</p>
            <p className="text-slate-200 mt-4 font-light">🎯 Foco: {slide.focus}</p>
          </motion.div>
        </motion.div>
      </motion.div>
    )
  }

  if (slide.type === "strategies") {
    return (
      <motion.div
        className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-black to-slate-900 rounded-2xl p-12 relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <img
            src="/strategy-planning-coaching-professional-sports-tea.jpg"
            alt="Strategy planning"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/70 to-black"></div>
        </div>

        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse"></div>

        <motion.div className="text-6xl mb-6 relative z-10" variants={itemVariants}>
          {slide.emoji}
        </motion.div>

        <motion.h2
          className="text-5xl md:text-6xl font-black text-white mb-8 text-center relative z-10"
          variants={itemVariants}
        >
          {slide.title}
        </motion.h2>

        <motion.div className="space-y-4 w-full max-w-3xl relative z-10" variants={containerVariants}>
          {slide.strategies.map((strategy: string, i: number) => (
            <motion.div
              key={i}
              className="bg-gradient-to-r from-emerald-500/20 to-slate-800/50 rounded-lg p-5 border-l-4 border-emerald-500 backdrop-blur-sm transform transition-all duration-300 hover:bg-emerald-500/30"
              variants={itemVariants}
              whileHover={{ x: 10 }}
            >
              <p className="text-lg text-slate-100 font-light">{strategy}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    )
  }

  if (slide.type === "conclusion") {
    return (
      <motion.div
        className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-600/20 via-black to-slate-900 rounded-2xl p-12 relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <img
            src="/victory-finish-line-athletes-celebration-achieveme.jpg"
            alt="Victory celebration"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
        </div>

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        </div>

        <motion.div className="text-6xl mb-6 relative z-10" variants={itemVariants}>
          {slide.emoji}
        </motion.div>

        <motion.h2
          className="text-5xl md:text-6xl font-black text-white mb-8 text-center relative z-10"
          variants={itemVariants}
        >
          {slide.title}
        </motion.h2>

        <motion.div
          className="space-y-6 text-lg md:text-xl text-slate-200 max-w-4xl relative z-10"
          variants={containerVariants}
        >
          {slide.content.map((text: string, i: number) => (
            <motion.p key={i} className="leading-relaxed font-light text-balance text-center" variants={itemVariants}>
              {text}
            </motion.p>
          ))}
        </motion.div>
      </motion.div>
    )
  }

  return null
}
