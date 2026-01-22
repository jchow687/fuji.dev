import { Link } from 'react-router-dom'

export default function LandingPage2() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 border-2 border-white rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-10">
            <a href="#product" className="text-sm text-white/50 hover:text-white transition-colors tracking-wide uppercase">Product</a>
            <a href="#solutions" className="text-sm text-white/50 hover:text-white transition-colors tracking-wide uppercase">Solutions</a>
            <a href="#company" className="text-sm text-white/50 hover:text-white transition-colors tracking-wide uppercase">Company</a>
          </div>
          <button className="text-sm border border-white/20 text-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all">
            Contact Sales
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center px-8 pt-20">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
                THE
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">
                  FUTURE
                </span>
                <span className="block">IS NOW</span>
              </h1>
              <p className="text-xl text-white/40 max-w-md mb-12 leading-relaxed">
                Fuji is redefining how teams build, ship, and scale digital products in the modern era.
              </p>
              <div className="flex items-center gap-6">
                <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-all">
                  Get Early Access
                </button>
                <button className="text-white/60 hover:text-white transition-colors flex items-center gap-3">
                  <span className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </span>
                  <span className="text-sm tracking-wide">WATCH FILM</span>
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-white/10 to-transparent rounded-3xl flex items-center justify-center">
                <div className="w-32 h-32 border-4 border-white/20 rounded-3xl flex items-center justify-center">
                  <span className="text-6xl font-bold text-white/20">F</span>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-white/5 rounded-2xl"></div>
              <div className="absolute -top-8 -left-8 w-16 h-16 border border-white/10 rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10K+', label: 'Active Teams' },
              { value: '99.9%', label: 'Uptime SLA' },
              { value: '50M+', label: 'Tasks Completed' },
              { value: '<100ms', label: 'Response Time' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold tracking-tight mb-2">{stat.value}</div>
                <div className="text-sm text-white/40 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="product" className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              BUILT FOR
              <span className="text-white/40"> EXCELLENCE</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { title: 'REAL-TIME SYNC', desc: 'Changes propagate instantly across all team members and devices.' },
              { title: 'AI-POWERED', desc: 'Smart automation that learns from your workflow and adapts.' },
              { title: 'INFINITE SCALE', desc: 'From startups to enterprise, our infrastructure grows with you.' },
              { title: 'ZERO FRICTION', desc: 'Intuitive design that requires no training or documentation.' }
            ].map((feature, i) => (
              <div key={i} className="group bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/10 p-10 rounded-2xl transition-all">
                <div className="text-xs text-white/30 tracking-[0.3em] mb-4">0{i + 1}</div>
                <h3 className="text-2xl font-bold tracking-tight mb-3">{feature.title}</h3>
                <p className="text-white/40 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
            JOIN THE
            <span className="block text-white/40">REVOLUTION</span>
          </h2>
          <p className="text-xl text-white/40 mb-12 max-w-xl mx-auto">
            Be part of the next generation of product teams.
          </p>
          <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-white/90 transition-all">
            REQUEST ACCESS
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border border-white/30 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="text-white/30 text-sm">© 2025 FUJI</span>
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
