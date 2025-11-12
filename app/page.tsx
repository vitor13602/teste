"use client"

import { useState, useEffect } from "react"
import Slide from "@/components/slide"
import Navigation from "@/components/navigation"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    id: 0,
    type: "cover",
    title: "Corrida de Revezamento",
    subtitle: "Atletismo em Equipe",
    presenters: ["Vitor Hugo", "Jhones", "João Pedro"],
    teacher: "Professora Carol",
    classroom: "Turma 8C",
  },
  {
    id: 1,
    type: "title",
    title: "Corrida de Revezamento",
    subtitle: "Atletismo em Equipe",
    presenters: ["🟢 Vitor Hugo", "🟢 Jhones", "🟢 João Pedro"],
  },
  {
    id: 2,
    type: "content",
    title: "O que é Corrida de Revezamento?",
    emoji: "🏅",
    content: [
      "Prova de atletismo em equipe onde cada participante corre um trecho e passa um bastão para o próximo corredor.",
      "O objetivo é completar o percurso no menor tempo possível, com passagens rápidas e seguras do bastão.",
      "Mistura velocidade, cooperação e estratégia.",
    ],
  },
  {
    id: 3,
    type: "content",
    title: "História da Corrida de Revezamento",
    emoji: "🕰️",
    content: [
      "Origem remonta às antigas civilizações com mensageiros correndo longas distâncias para entregar mensagens importantes.",
      "Entrou oficialmente nos Jogos Olímpicos de 1912, em Estocolmo.",
      "Destaque para 4x100m e 4x400m, praticada em escolas, academias e treinamentos militares.",
    ],
  },
  {
    id: 4,
    type: "benefits",
    title: "Benefícios da Corrida de Revezamento",
    emoji: "💪",
    benefits: [
      {
        category: "🧠 Mentais",
        items: [
          "Melhora concentração e tempo de reação",
          "Ensina disciplina e confiança",
          "Estimula espírito de equipe",
        ],
      },
      {
        category: "🏋️‍♂️ Físicos",
        items: ["Fortalece músculos", "Melhora sistema cardiovascular", "Aumenta velocidade e resistência"],
      },
      { category: "🤝 Sociais", items: ["Trabalho em grupo", "Respeito e companheirismo", "Cria laços de cooperação"] },
    ],
  },
  {
    id: 5,
    type: "content",
    title: "Corrida de Revezamento e os Militares",
    emoji: "🪖",
    content: [
      "Muito utilizada em treinamentos militares por exigir resistência física e mental.",
      "Requer trabalho em equipe, comunicação rápida e coordenação.",
      "Simula cooperação sob pressão e estimula espírito de união entre os soldados.",
    ],
  },
  {
    id: 6,
    type: "activity",
    title: "Atividade do Nosso Grupo",
    emoji: "🏃‍♀️",
    members: ["✅ Vitor Hugo", "✅ Jhones", "✅ João Pedro"],
    challenge: "Realizar 3 voltas completas na quadra",
    time: "10 minutos",
    focus: "Manter ritmo, cooperação e trabalho em equipe",
  },
  {
    id: 7,
    type: "strategies",
    title: "Estratégias para o Revezamento",
    emoji: "⏱️",
    strategies: [
      "📋 Organização: definir a ordem dos corredores antes de começar",
      "🎯 Ritmo constante: cada um deve manter sua velocidade",
      "🔄 Troca do bastão: deve ser feita com atenção e precisão",
      "📢 Incentivo: motivar uns aos outros durante a corrida",
      "🛡️ Segurança: alongamentos antes e depois da corrida",
    ],
  },
  {
    id: 8,
    type: "conclusion",
    title: "Conclusão",
    emoji: "🏁",
    content: [
      "A corrida de revezamento é uma atividade completa que envolve corpo, mente e espírito de equipe.",
      "Ensina valores importantes: cooperação, respeito e confiança mútua.",
      "Mostra que nenhum resultado é conquistado sozinho — o sucesso vem da união.",
      "Assim como nas forças militares, a força do grupo é o que garante a vitória!",
    ],
  },
]

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    if (!isAutoPlay) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isAutoPlay, slides.length])

  const goToSlide = (index: number) => {
    if (index !== currentSlide) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentSlide(index)
        setIsTransitioning(false)
      }, 300)
    }
  }

  const nextSlide = () => goToSlide((currentSlide + 1) % slides.length)
  const prevSlide = () => goToSlide((currentSlide - 1 + slides.length) % slides.length)

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/20 via-transparent to-transparent"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 h-screen flex flex-col">
        {/* Slide container with side arrows */}
        <div className="flex-1 flex items-center justify-center px-4 py-8 relative group">
          <motion.button
            onClick={prevSlide}
            className="absolute left-2 md:left-6 z-30 p-3 md:p-4 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-white hover:bg-emerald-500/40 transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(16, 185, 129, 0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft size={24} />
          </motion.button>

          <div className="w-full max-w-6xl h-full">
            <div className={`h-full transition-all duration-300 ${isTransitioning ? "opacity-50" : "opacity-100"}`}>
              <Slide slide={slides[currentSlide]} />
            </div>
          </div>

          <motion.button
            onClick={nextSlide}
            className="absolute right-2 md:right-6 z-30 p-3 md:p-4 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-white hover:bg-emerald-500/40 transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(16, 185, 129, 0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight size={24} />
          </motion.button>
        </div>

        {/* Navigation controls */}
        <Navigation
          currentSlide={currentSlide}
          totalSlides={slides.length}
          isAutoPlay={isAutoPlay}
          onPrev={prevSlide}
          onNext={nextSlide}
          onToggleAutoPlay={() => setIsAutoPlay(!isAutoPlay)}
          onGoToSlide={goToSlide}
        />
      </div>
    </div>
  )
}
