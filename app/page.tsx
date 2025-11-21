import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { WhyChoose } from "@/components/why-choose"
import { PopularCourses } from "@/components/popular-courses"
import { Testimonials } from "@/components/testimonials"
import { CTA } from "@/components/cta"
import { About } from "@/components/about"
import { ComboCourses } from "@/components/combo-courses"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <WhyChoose />
      <PopularCourses />
      <Testimonials />
      <CTA />
      <About />
      <ComboCourses />
      <Contact />
      <Footer />
    </main>
  )
}
