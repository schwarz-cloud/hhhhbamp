"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function BirthdayPage() {
  const [showConfetti, setShowConfetti] = useState(false)
  const [balloonsPoppedCount, setBalloonsPoppedCount] = useState(0)
  const [showSurprise, setShowSurprise] = useState(false)
  const [poppedBalloons, setPoppedBalloons] = useState<number[]>([])

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const handleBalloonPop = (index: number) => {
    if (!poppedBalloons.includes(index)) {
      setPoppedBalloons([...poppedBalloons, index])
      setBalloonsPoppedCount((prev) => prev + 1)
      if (balloonsPoppedCount + 1 === 9) {
        setTimeout(() => setShowSurprise(true), 500)
      }
    }
  }

  return (
    <div className="min-h-screen overflow-hidden relative bg-gradient-to-br from-background via-background to-primary/10">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: "-10%",
                width: i % 3 === 0 ? "8px" : "6px",
                height: i % 3 === 0 ? "8px" : "6px",
                backgroundColor: ["#C1272D", "#006233", "#FFD700", "#C1272D", "#006233"][i % 5],
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${4 + Math.random() * 3}s`,
                borderRadius: i % 2 === 0 ? "50%" : "0",
              }}
            />
          ))}
        </div>
      )}

      <div className="fixed inset-0 pointer-events-none opacity-10">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-moroccan-star"
            style={{
              left: `${10 + ((i * 15) % 90)}%`,
              top: `${20 + ((i * 20) % 70)}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            <svg width="60" height="60" viewBox="0 0 100 100" className="text-primary">
              <polygon points="50,15 61,38 85,41 68,58 73,82 50,70 27,82 32,58 15,41 39,38" fill="currentColor" />
            </svg>
          </div>
        ))}
      </div>

      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Engineering gears with Moroccan colors */}
        <div className="absolute top-20 left-10 w-20 h-20 md:w-28 md:h-28 opacity-20 animate-spin-slow">
          <svg viewBox="0 0 100 100" fill="none" className="text-primary">
            <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="4" />
            {[...Array(8)].map((_, i) => (
              <rect
                key={i}
                x="48"
                y="15"
                width="4"
                height="15"
                fill="currentColor"
                transform={`rotate(${i * 45} 50 50)`}
              />
            ))}
            <circle cx="50" cy="50" r="15" fill="currentColor" />
          </svg>
        </div>
        <div
          className="absolute bottom-32 right-16 w-24 h-24 md:w-32 md:h-32 opacity-15 animate-spin-slow"
          style={{ animationDuration: "15s", animationDirection: "reverse" }}
        >
          <svg viewBox="0 0 100 100" fill="none" className="text-secondary">
            <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="5" />
            {[...Array(12)].map((_, i) => (
              <rect
                key={i}
                x="47"
                y="10"
                width="6"
                height="18"
                fill="currentColor"
                transform={`rotate(${i * 30} 50 50)`}
              />
            ))}
            <circle cx="50" cy="50" r="18" fill="currentColor" />
          </svg>
        </div>

        {/* Main Content */}
        <div className="text-center space-y-8 z-10 max-w-4xl">
          <div className="animate-bounce-in">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-primary tracking-tight text-balance drop-shadow-2xl">
              JOYEUX
            </h1>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-secondary mt-2 tracking-tight drop-shadow-2xl">
              ANNIVERSAIRE
            </h2>
          </div>

          <div
            className="animate-bounce-in"
            style={{ animationDelay: "0.3s", opacity: 0, animationFillMode: "forwards" }}
          >
            <p className="text-5xl md:text-7xl font-black text-accent mt-6 drop-shadow-lg">AMIR</p>
            <p className="text-3xl md:text-5xl font-bold text-foreground mt-4">9 ANS!</p>
          </div>

          {/* Coffee Cup Animation */}
          <div
            className="flex justify-center mt-12 animate-bounce-in"
            style={{ animationDelay: "0.5s", opacity: 0, animationFillMode: "forwards" }}
          >
            <div className="relative">
              <div className="text-8xl md:text-9xl animate-wiggle">☕</div>
              {/* Coffee steam */}
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute -top-8 left-1/2 w-2 h-8 bg-accent/30 rounded-full animate-coffee-steam blur-sm"
                  style={{
                    animationDelay: `${i * 0.5}s`,
                    left: `${45 + i * 5}%`,
                  }}
                />
              ))}
            </div>
          </div>

          <p
            className="text-xl md:text-2xl text-accent max-w-2xl mx-auto leading-relaxed animate-bounce-in font-semibold"
            style={{ animationDelay: "0.7s", opacity: 0, animationFillMode: "forwards" }}
          >
            on fête un héros vraiment incroyable : un jeune ingénieur super malin 🧠, un champion de football ultra rapide ⚽💨, et en plus… un grand fan de café magique ☕✨ !
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <svg
            className="w-8 h-8 text-primary"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl md:text-6xl font-bold text-center mb-16 text-primary drop-shadow-lg">
            Moments Magiques 📸
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                src: "/images/amir-coffee.png",
                title: "Café et Complicité",
              },
              {
                src: "/images/amir-soccer.png",
                title: "Champion Marocain",
              },
              {
                src: "/images/image.png",
                title: "Sourires Précieux",
              },
            ].map((photo, i) => (
              <Card
                key={i}
                className="overflow-hidden hover:scale-105 transition-transform duration-500 animate-reveal-photo bg-card/50 backdrop-blur-sm border-2 border-primary/30 hover:border-primary/60"
                style={{
                  animationDelay: `${i * 0.3}s`,
                  opacity: 0,
                  animationFillMode: "forwards",
                }}
              >
                <div className="relative group">
                  <img
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.title}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <p className="absolute bottom-4 left-4 right-4 text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 drop-shadow-lg">
                    {photo.title}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl md:text-6xl font-bold text-center mb-4 text-primary drop-shadow-lg">
            Fais Éclater les 9 Ballons!
          </h3>
          <p className="text-center text-xl text-accent mb-12">Découvre une surprise en éclatant tous les ballons!</p>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-6 mb-8">
            {[...Array(9)].map((_, i) => (
              <button
                key={i}
                onClick={() => handleBalloonPop(i)}
                disabled={poppedBalloons.includes(i)}
                className="group relative disabled:opacity-30 disabled:cursor-not-allowed"
              >
                {!poppedBalloons.includes(i) ? (
                  <div
                    className="w-20 h-28 md:w-28 md:h-36 animate-float hover:scale-125 transition-transform cursor-pointer"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  >
                    <svg viewBox="0 0 100 140" className="w-full h-full drop-shadow-2xl">
                      <ellipse
                        cx="50"
                        cy="60"
                        rx="38"
                        ry="50"
                        fill={i % 2 === 0 ? "#C1272D" : "#006233"}
                        className="group-hover:brightness-125"
                      />
                      <path d="M 50 110 Q 45 120 40 135" stroke="#666" strokeWidth="3" fill="none" />
                      <ellipse cx="50" cy="45" rx="12" ry="18" fill="white" opacity="0.4" />
                      <ellipse cx="38" cy="55" rx="6" ry="10" fill="white" opacity="0.2" />
                    </svg>
                  </div>
                ) : (
                  <div className="text-5xl md:text-6xl">💥</div>
                )}
                <span className="absolute -top-2 -right-2 text-2xl font-bold bg-accent text-accent-foreground rounded-full w-10 h-10 flex items-center justify-center shadow-2xl border-2 border-primary">
                  {i + 1}
                </span>
              </button>
            ))}
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">
              Ballons Éclatés: <span className="text-primary text-3xl">{balloonsPoppedCount}</span> / 9
            </p>
          </div>
        </div>

        {showSurprise && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-bounce-in">
            <Card className="p-10 max-w-2xl text-center space-y-6 bg-gradient-to-br from-primary via-accent to-secondary text-primary-foreground border-4 border-accent shadow-2xl">
              <div className="text-6xl mb-4">🎉✨🎊</div>
              <p className="text-4xl md:text-5xl font-black">Bravo Champion!</p>
              <p className="text-xl md:text-2xl leading-relaxed">
                Tu as trouvé tous les ballons comme un explorateur en mission spéciale.
                Continue à explorer, à t’amuser et à inventer des aventures 😄
              </p>
              <div className="flex justify-center gap-3 text-5xl">
                <span className="animate-wiggle">⚽</span>
                <span className="animate-float">🔧</span>
                <span className="animate-wiggle" style={{ animationDelay: "0.3s" }}>
                  ☕
                </span>
              </div>
              <Button
                onClick={() => setShowSurprise(false)}
                size="lg"
                className="bg-card text-card-foreground hover:scale-110 transition-transform text-xl font-bold px-8 py-6"
              >
                Continuer la Fête!
              </Button>
            </Card>
          </div>
        )}
      </section>

      <section className="py-20 px-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-5xl md:text-7xl font-black text-primary-foreground text-balance drop-shadow-2xl leading-tight">
            Continue d'être EXTRAORDINAIRE, Amir!
          </h3>
          <div className="flex justify-center gap-6 pt-6 flex-wrap">
            <div className="text-7xl md:text-9xl animate-wiggle drop-shadow-2xl">🎂</div>
            <div className="text-7xl md:text-9xl animate-float drop-shadow-2xl">🎈</div>
            <div className="text-7xl md:text-9xl animate-wiggle drop-shadow-2xl" style={{ animationDelay: "0.3s" }}>
              🎁
            </div>
            <div className="text-7xl md:text-9xl animate-float drop-shadow-2xl" style={{ animationDelay: "0.5s" }}>
              ⚽
            </div>
          </div>
          <div className="pt-8">
            <p className="text-5xl md:text-6xl font-black text-primary-foreground drop-shadow-2xl">
              Joyeux 9ème Anniversaire!
            </p>
            <p className="text-3xl md:text-4xl font-bold text-accent mt-4 drop-shadow-lg">ديما مغرب</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-br from-primary via-accent to-secondary relative overflow-hidden">
        {/* Moroccan pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-moroccan-star"
              style={{
                left: `${(i * 20) % 100}%`,
                top: `${(i * 15) % 100}%`,
                animationDelay: `${i * 0.2}s`,
              }}
            >
              <svg width="40" height="40" viewBox="0 0 100 100">
                <polygon points="50,15 61,38 85,41 68,58 73,82 50,70 27,82 32,58 15,41 39,38" fill="white" />
              </svg>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">
          <h3 className="text-5xl md:text-7xl font-black text-primary-foreground text-balance drop-shadow-2xl leading-tight">
            Continue d'être Le Plus fort du Monde, Amir!
          </h3>
          <div className="flex justify-center gap-6 pt-6 flex-wrap">
            <div className="text-7xl md:text-9xl animate-wiggle drop-shadow-2xl">🏋</div>
            <div className="text-7xl md:text-9xl animate-float drop-shadow-2xl">🌠</div>
            <div className="text-7xl md:text-9xl animate-wiggle drop-shadow-2xl" style={{ animationDelay: "0.3s" }}>
              🥇
            </div>
            <div className="text-7xl md:text-9xl animate-float drop-shadow-2xl" style={{ animationDelay: "0.5s" }}>
              💪
            </div>
          </div>
          <div className="pt-8">
            <p className="text-3xl md:text-4xl font-bold text-accent mt-4 drop-shadow-lg">ديما مغرب</p>
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 bg-card/50 backdrop-blur-sm border-t-2 border-primary/30">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-lg text-muted-foreground leading-relaxed">
            À 9 ans, tu es à l'âge parfait pour devenir une légende du football ET construire des robots incroyables!
            🤖⚽☕
          </p>
          <p className="text-base text-accent font-semibold">
            Fait avec tout notre amour pour l'extraordinaire Amir 💚❤️
          </p>
        </div>
      </footer>
    </div>
  )
}
