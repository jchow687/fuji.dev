import { Link } from 'react-router-dom'

export default function AboutMe() {
  return (
    <div className="min-h-dvh bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-xl flex items-center justify-center">
              <span className="text-black font-bold text-base sm:text-lg">F</span>
            </div>
            <span className="text-base sm:text-lg font-medium">fuji.dev</span>
          </Link>
          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            <a href="#about" className="text-sm text-white/50 hover:text-white transition-colors">About</a>
            <a href="#skills" className="text-sm text-white/50 hover:text-white transition-colors">Skills</a>
            <a href="#contact" className="text-sm text-white/50 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="min-h-dvh flex items-center px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-white/40 uppercase tracking-widest text-xs sm:text-sm mb-3 sm:mb-4">About Me</p>
              <h1 className="text-fluid-hero font-bold tracking-tight leading-[1.1] mb-6 sm:mb-8">
                Hi, I'm
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/50">
                  Joshua Chow
                </span>
              </h1>
              <p className="text-fluid-base text-white/40 max-w-md mb-8 sm:mb-12 leading-relaxed">
                I love building beautiful, intuitive, and performant web experiences. When I'm not coding, you can find me exploring new design trends and learning new technologies.
              </p>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <a href="#contact" className="bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-white/90 transition-all text-sm sm:text-base">
                  Get in Touch
                </a>
                <a href="#skills" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 text-sm sm:text-base">
                  <span>View Skills</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="relative flex justify-center">
              <div className="w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72 bg-gradient-to-br from-white/10 to-transparent rounded-3xl flex items-center justify-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 border-2 sm:border-4 border-white/20 rounded-3xl flex items-center justify-center">
                  <span className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white/20">JC</span>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-white/5 rounded-2xl"></div>
              <div className="absolute -top-2 -left-2 sm:-top-4 sm:-left-4 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 border border-white/10 rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-fluid-section px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 sm:mb-12 lg:mb-16">
            <p className="text-white/40 uppercase tracking-widest text-xs sm:text-sm mb-3 sm:mb-4">What I Do</p>
            <h2 className="text-fluid-lg font-bold tracking-tight">
              Skills & Technologies
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: 'Frontend Development',
                skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
                icon: '01'
              },
              {
                title: 'Design',
                skills: ['Figma', 'UI/UX', 'Responsive Design', 'Prototyping'],
                icon: '02'
              },
              {
                title: 'Tools & More',
                skills: ['Git', 'Node.js', 'REST APIs', 'Vite'],
                icon: '03'
              }
            ].map((category, i) => (
              <div key={i} className="group bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/10 p-5 sm:p-6 lg:p-8 rounded-2xl transition-all">
                <div className="text-xs text-white/30 tracking-[0.3em] mb-3 sm:mb-4">{category.icon}</div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-3 sm:mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, j) => (
                    <span key={j} className="text-xs sm:text-sm text-white/50 bg-white/5 px-2 sm:px-3 py-1 rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-fluid-section px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-white/40 uppercase tracking-widest text-xs sm:text-sm mb-3 sm:mb-4">Get in Touch</p>
          <h2 className="text-fluid-hero font-bold tracking-tight mb-6 sm:mb-8">
            Let's Work
            <span className="block text-white/40">Together</span>
          </h2>
          <p className="text-fluid-base text-white/40 mb-8 sm:mb-12 max-w-xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <a href="mailto:hello@example.com" className="inline-block bg-white text-black px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-white/90 transition-all">
            Say Hello
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white/10 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs sm:text-sm">F</span>
            </div>
            <span className="text-white/30 text-xs sm:text-sm">© 2025 Joshua Chow</span>
          </div>
          <Link to="/" className="text-xs sm:text-sm text-white/30 hover:text-white/70 transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Directory
          </Link>
        </div>
      </footer>
    </div>
  )
}
