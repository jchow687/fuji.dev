import { Link } from 'react-router-dom'

export default function LandingPage3() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white overflow-hidden">
      {/* Gradient Orbs Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-white/[0.07] to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-white/[0.05] to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 px-8 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-white/20 to-white/5 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/10">
              <span className="text-white font-semibold text-lg">F</span>
            </div>
            <span className="text-lg font-medium">fuji.dev</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-white/50 hover:text-white transition-colors">Features</a>
            <a href="#testimonials" className="text-sm text-white/50 hover:text-white transition-colors">Testimonials</a>
            <a href="#pricing" className="text-sm text-white/50 hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm text-white/60 hover:text-white transition-colors">Log in</button>
            <button className="text-sm bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-sm border border-white/20 text-white px-5 py-2.5 rounded-full hover:from-white/30 hover:to-white/20 transition-all">
              Start Free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-white/10 to-transparent border border-white/10 px-5 py-2 rounded-full mb-10">
            <span className="text-xs font-medium text-white/70">NEW</span>
            <span className="text-sm text-white/50">Introducing Fuji 2.0</span>
            <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.1] mb-8">
            <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
              Where ideas become
            </span>
            <br />
            <span className="bg-gradient-to-b from-white/80 to-white/40 bg-clip-text text-transparent">
              exceptional products
            </span>
          </h1>
          <p className="text-lg text-white/40 max-w-2xl mx-auto mb-12 leading-relaxed">
            Fuji brings together everything your team needs to design, build, and ship
            world-class products. Seamlessly integrated. Beautifully simple.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="bg-white text-[#09090b] px-8 py-4 rounded-full font-medium hover:shadow-xl hover:shadow-white/10 transition-all">
              Start building free
            </button>
            <button className="bg-white/5 border border-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full hover:bg-white/10 transition-all">
              Book a demo
            </button>
          </div>
        </div>
      </section>

      {/* Preview Window */}
      <section className="relative z-10 px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] rounded-3xl p-1.5 border border-white/10">
            <div className="bg-[#0f0f11] rounded-[20px] overflow-hidden">
              {/* Window Chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-white/10"></div>
                  <div className="w-3 h-3 rounded-full bg-white/10"></div>
                  <div className="w-3 h-3 rounded-full bg-white/10"></div>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-white/5 rounded-lg px-4 py-1.5 text-xs text-white/30">app.fuji.dev</div>
                </div>
              </div>
              {/* Window Content */}
              <div className="h-[400px] flex items-center justify-center bg-gradient-to-br from-[#0f0f11] to-[#18181b]">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10">
                    <span className="text-3xl font-semibold text-white/50">F</span>
                  </div>
                  <p className="text-white/30">Your workspace awaits</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="relative z-10 py-16 px-8 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-sm text-white/30 mb-8">Trusted by innovative teams worldwide</p>
          <div className="flex items-center justify-center gap-12 flex-wrap">
            {['Company A', 'Company B', 'Company C', 'Company D', 'Company E'].map((company, i) => (
              <div key={i} className="text-white/20 font-semibold tracking-wider">{company}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
              Crafted for perfection
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">
              Every detail designed with intention. Every feature built with purpose.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '◈', title: 'Intelligent Workflows', desc: 'AI-powered automation that adapts to how your team works.' },
              { icon: '◇', title: 'Real-time Collaboration', desc: 'Work together seamlessly, no matter where you are.' },
              { icon: '○', title: 'Advanced Analytics', desc: 'Deep insights that help you make better decisions.' }
            ].map((feature, i) => (
              <div key={i} className="group bg-gradient-to-b from-white/[0.05] to-transparent p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-all">
                <div className="text-2xl text-white/30 mb-6">{feature.icon}</div>
                <h3 className="text-lg font-medium mb-3">{feature.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-24 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] rounded-3xl p-12 text-center border border-white/10">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4 bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
              Ready to transform your workflow?
            </h2>
            <p className="text-white/40 mb-8 max-w-md mx-auto">
              Join thousands of teams who have already made the switch.
            </p>
            <button className="bg-white text-[#09090b] px-8 py-4 rounded-full font-medium hover:shadow-xl hover:shadow-white/10 transition-all">
              Get started for free
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-white/15 to-white/5 rounded-lg flex items-center justify-center border border-white/10">
              <span className="text-white/70 font-medium">F</span>
            </div>
            <span className="text-white/30 text-sm">© 2025 Fuji</span>
          </div>
          <Link to="/" className="text-sm text-white/30 hover:text-white/70 transition-colors flex items-center gap-2">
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
