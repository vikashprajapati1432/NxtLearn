"use client"

import { CheckCircle2, Users, Laptop, Briefcase, DollarSign, Award } from "lucide-react"
import { useEffect, useRef } from "react"

const features = [
  {
    icon: Users,
    title: "Expert Trainers",
    description: "Learn from expert trainers with real industry experience",
  },
  {
    icon: Laptop,
    title: "Flexible Learning",
    description: "Choose your mode: Online or Hybrid (Online + Classroom)",
  },
  {
    icon: Briefcase,
    title: "Hands-on Projects",
    description: "Get hands-on projects and practical learning",
  },
  {
    icon: DollarSign,
    title: "Affordable Courses",
    description: "Affordable courses for every learner",
  },
  {
    icon: Award,
    title: "Career Support",
    description: "100% career support — resume help, interview prep & guidance",
  },
]

export function WhyChoose() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-up")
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
    <section className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-muted/30 -z-10" />

      <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="animate-on-scroll opacity-0 text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            {"Why Choose "}
            <span className="text-primary">{"NxtLearn"}</span>
            {"?"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`animate-on-scroll opacity-0 delay-${(index + 1) * 100} group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start gap-2 mb-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <h3 className="font-bold text-lg text-foreground">{feature.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
