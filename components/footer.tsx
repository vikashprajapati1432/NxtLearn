export function Footer() {
  return (
    <footer className="relative bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-primary rounded-lg blur-md opacity-50" />
                <div className="relative bg-primary text-primary-foreground px-3 py-1.5 rounded-lg font-bold text-xl">
                  Nxt
                </div>
              </div>
              <span className="font-bold text-xl text-foreground">Learn</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {"Empowering learners with industry-focused education for a better future."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">{"Quick Links"}</h4>
            <ul className="space-y-2">
              {["Home", "About Us", "Courses", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-bold text-foreground mb-4">{"Popular Courses"}</h4>
            <ul className="space-y-2">
              {["Python Programming", "Data Science", "AI & ML", "Digital Marketing"].map((course) => (
                <li key={course}>
                  <a href="#courses" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {course}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-foreground mb-4">{"Contact"}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>{"Bhayander (East), Mumbai"}</li>
              <li>
                <a href="tel:+919004910143" className="hover:text-primary transition-colors">
                  {"+91 9004910143"}
                </a>
              </li>
              <li>
                <a href="mailto:info@nxtlearn.com" className="hover:text-primary transition-colors">
                  {"info@nxtlearn.com"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              {"© 2025 NxtLearn Education Pvt. Ltd. All rights reserved."}
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">
                {"Privacy Policy"}
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                {"Terms of Service"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
