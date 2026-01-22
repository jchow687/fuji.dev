import { Link } from 'react-router-dom'

export default function LandingPage1() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#0a0a0a]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fafafa]/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-6xl mx-auto px-8 py-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-9 h-9 bg-[#0a0a0a] rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold text-lg">F</span>
            </div>
            <span className="text-lg font-medium tracking-tight">fuji.dev</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-black/60 hover:text-black transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-black/60 hover:text-black transition-colors">Pricing</a>
            <a href="#about" className="text-sm text-black/60 hover:text-black transition-colors">About</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm text-black/70 hover:text-black transition-colors">Sign in</button>
            <button className="text-sm bg-[#0a0a0a] text-white px-5 py-2.5 rounded-full hover:bg-black/80 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-black/5 px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-sm text-black/60">Now available for teams</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-[1.1] mb-8">
            Build products that
            <span className="block font-normal">customers love</span>
          </h1>
          <p className="text-xl text-black/50 max-w-2xl mx-auto mb-12 leading-relaxed">
            Fuji helps teams ship better products faster. Streamline your workflow,
            collaborate seamlessly, and deliver exceptional experiences.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="bg-[#0a0a0a] text-white px-8 py-4 rounded-full text-base font-medium hover:bg-black/80 transition-all hover:shadow-xl hover:shadow-black/10">
              Start free trial
            </button>
            <button className="flex items-center gap-2 px-8 py-4 text-base text-black/70 hover:text-black transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              Watch demo
            </button>
          </div>
        </div>
      </section>

      {/* Product Preview */}
      <section className="pb-24 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#0a0a0a] rounded-3xl p-3 shadow-2xl shadow-black/20">
            <div className="bg-[#1a1a1a] rounded-2xl h-[500px] flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">F</span>
                </div>
                <p className="text-white/40">Product Dashboard Preview</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              Everything you need
            </h2>
            <p className="text-lg text-black/50 max-w-xl mx-auto">
              Powerful features designed for modern teams
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Lightning Fast', desc: 'Built for speed with sub-second response times across all operations.' },
              { title: 'Team Collaboration', desc: 'Real-time collaboration tools that keep everyone in sync.' },
              { title: 'Enterprise Security', desc: 'Bank-grade encryption and compliance with SOC 2 and GDPR.' }
            ].map((feature, i) => (
              <div key={i} className="p-8 border border-black/5 rounded-2xl hover:border-black/10 transition-colors">
                <div className="w-12 h-12 bg-black/5 rounded-xl flex items-center justify-center mb-6">
                  <div className="w-3 h-3 bg-[#0a0a0a] rounded-full"></div>
                </div>
                <h3 className="text-lg font-medium mb-3">{feature.title}</h3>
                <p className="text-black/50 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8 bg-[#0a0a0a] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
            Ready to get started?
          </h2>
          <p className="text-lg text-white/50 mb-10">
            Join thousands of teams already using Fuji to build better products.
          </p>
          <button className="bg-white text-[#0a0a0a] px-8 py-4 rounded-full text-base font-medium hover:bg-white/90 transition-colors">
            Start your free trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 bg-[#0a0a0a] border-t border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-[#0a0a0a] font-semibold">F</span>
            </div>
            <span className="text-white/60 text-sm">© 2025 Fuji</span>
          </div>
          <Link to="/" className="text-sm text-white/40 hover:text-white/70 transition-colors flex items-center gap-2">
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
