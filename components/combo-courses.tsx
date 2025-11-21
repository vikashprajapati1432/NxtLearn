"use client"

import { Button } from "@/components/ui/button"
import { Package, TrendingUp, Brain, BarChart, DollarSign, Globe } from "lucide-react"
import { useEffect, useRef } from "react"

const combos = [
  {
    icon: Package,
    title: "Python + Data Science",
    description: "Master Python programming and Data Science in one powerful package",
    features: ["Python basics to advanced", "NumPy and Pandas", "Machine Learning", "Certification"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Brain,
    title: "AI + Machine Learning",
    description: "Step into the future with AI and ML fundamentals",
    features: ["ML algorithms", "AI concepts", "Deep Learning", "Real projects"],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: BarChart,
    title: "Excel + Power BI + Tableau",
    description: "Become a data visualization expert with industry tools",
    features: ["Advanced Excel", "Power BI insights", "Tableau visualization", "Live cases"],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: DollarSign,
    title: "Accounting + Finance",
    description: "Build strong foundation in finance and accounting",
    features: ["Accounting principles", "Financial analysis", "Budgeting basics", "Finance projects"],
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Globe,
    title: "Digital Marketing + SEO",
    description: "Master online branding and digital campaigns",
    features: ["SEO optimization", "Social media marketing", "Google Ads", "Content strategy"],
    color: "from-indigo-500 to-purple-500",
  },
]

export function ComboCourses() {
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
    <section id="combo" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-muted/30 -z-10" />

      <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="animate-on-scroll opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4" />
            <span>{"Save up to 40%"}</span>
          </div>
          <h2 className="animate-on-scroll opacity-0 delay-100 text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            <span className="text-primary">{"Combo Courses"}</span>
          </h2>
          <p className="animate-on-scroll opacity-0 delay-200 text-2xl font-semibold text-foreground/90 mb-4">
            {"Double the Learning. Double the Career Power."}
          </p>
          <p className="animate-on-scroll opacity-0 delay-300 text-lg text-muted-foreground">
            {"Complete, job-ready learning packages at special discounted prices"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {combos.map((combo, index) => {
            const Icon = combo.icon
            return (
              <div
                key={index}
                className={`animate-on-scroll opacity-0 delay-${((index % 2) + 1) * 100} group relative overflow-hidden rounded-2xl bg-card border-2 border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20`}
              >
                {/* Gradient background */}
                <div
                  className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${combo.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500 rounded-full blur-3xl`}
                />

                <div className="relative p-8">
                  {/* Icon */}
                  <div
                    className={`inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br ${combo.color} items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {combo.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{combo.description}</p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {combo.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button className="w-full group-hover:shadow-lg group-hover:shadow-primary/20 transition-shadow">
                    {"View Combo Details"}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Benefits */}
        <div className="animate-on-scroll opacity-0 delay-500 mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {["Save up to 40%", "Dual Certification", "Hands-on Projects", "Career Support"].map((benefit, idx) => (
            <div key={idx} className="text-center p-4 rounded-xl bg-card border border-border">
              <div className="font-semibold text-foreground">{benefit}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
