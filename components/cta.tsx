"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useRef } from "react"

export function CTA() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-scale-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = containerRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent opacity-90" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-10" />
      </div>

      {/* Floating elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-float delay-300" />

      <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="animate-on-scroll opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>{"Ready to Transform Your Career?"}</span>
          </div>

          <h2 className="animate-on-scroll opacity-0 delay-100 text-4xl md:text-5xl lg:text-6xl font-bold text-white text-balance">
            {"Start Your Learning Journey Today!"}
          </h2>

          <p className="animate-on-scroll opacity-0 delay-200 text-xl text-white/90 max-w-2xl mx-auto text-pretty leading-relaxed">
            {
              "The world is moving fast — and your skills should too. Join NxtLearn and take the next step toward your future success."
            }
          </p>

          <div className="animate-on-scroll opacity-0 delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              variant="secondary"
              className="text-base px-8 py-6 group bg-white text-primary hover:bg-white/90"
            >
              {"Enroll Now"}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 py-6 border-white text-white hover:bg-white/10 bg-transparent"
            >
              {"Book a Demo Class"}
            </Button>
          </div>

          <p className="animate-on-scroll opacity-0 delay-400 text-lg font-semibold text-white pt-4">
            {"🎓 Learn Anytime. Learn Anywhere. Learn with NxtLearn."}
          </p>
        </div>
      </div>
    </section>
  )
}
