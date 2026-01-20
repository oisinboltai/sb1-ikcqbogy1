import { useState, useEffect } from 'react';
import { Menu, X, Globe, Users, Target, Briefcase, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <span className={`text-2xl font-serif font-light tracking-wider ${isScrolled ? 'text-slate-900' : 'text-white'}`}>RecruitOps</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'About', 'Services', 'Process', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-blue-600 ${isScrolled ? 'text-slate-700' : 'text-white'}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden ${isScrolled ? 'text-slate-900' : 'text-white'}`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              {['Home', 'About', 'Services', 'Process', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-100 rounded transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </nav>
      </header>

      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-800/70 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        ></div>

        <div className="relative z-20 container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-light text-white mb-6 tracking-tight">
            Stop Running Your Recruiting<br />Agency on Spreadsheets
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            RecruitOps builds websites, automations and pipelines that turn traffic into qualified candidates — automatically.
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
          >
            Get Started
            <ChevronRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </section>

      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-6">Our Vision</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl text-slate-600 leading-relaxed">
              RecruitOps has a small team of experienced recruiters with a global reach that work with their partner companies on a long-term basis, building a consistent and repeatable process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-8 rounded-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-light text-slate-900 mb-4">Global Reach</h3>
              <p className="text-slate-600 leading-relaxed">
                Access to international talent pools with local expertise in key markets worldwide
              </p>
            </div>

            <div className="text-center p-8 rounded-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-light text-slate-900 mb-4">Expert Team</h3>
              <p className="text-slate-600 leading-relaxed">
                Experienced recruiters who understand your business and industry deeply
              </p>
            </div>

            <div className="text-center p-8 rounded-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-light text-slate-900 mb-4">Targeted Approach</h3>
              <p className="text-slate-600 leading-relaxed">
                Focused contingency model ensuring alignment with your hiring goals
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-6">What We Do</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="h-64 bg-cover bg-center" style={{
                backgroundImage: 'url(https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800)'
              }}></div>
              <div className="p-8">
                <h3 className="text-2xl font-light text-slate-900 mb-4">For Companies</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  We partner with select organizations to build long-term recruitment strategies. Our contingency model means you only pay for successful placements, ensuring complete alignment with your goals.
                </p>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start">
                    <ChevronRight className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Executive search and placement</span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Market intelligence and insights</span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Talent mapping and pipelining</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="h-64 bg-cover bg-center" style={{
                backgroundImage: 'url(https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800)'
              }}></div>
              <div className="p-8">
                <h3 className="text-2xl font-light text-slate-900 mb-4">For Job Seekers</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Connect with exclusive opportunities at leading companies worldwide. We focus on quality over quantity, ensuring the right match for your career aspirations.
                </p>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start">
                    <ChevronRight className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Career guidance and consultation</span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Access to exclusive positions</span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Interview preparation and support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-6">Our Process</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A proven methodology built on years of experience and refined through successful partnerships
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="space-y-12">
              {[
                { number: '01', title: 'Discovery', description: 'We begin by understanding your company culture, needs, and the role requirements in depth.' },
                { number: '02', title: 'Search & Sourcing', description: 'Leveraging our global network and research capabilities to identify top talent.' },
                { number: '03', title: 'Screening & Assessment', description: 'Rigorous evaluation process ensuring only the best-fit candidates are presented.' },
                { number: '04', title: 'Placement & Integration', description: 'Support through offer negotiation and onboarding to ensure successful integration.' }
              ].map((step, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center text-xl font-light group-hover:bg-blue-600 transition-colors">
                      {step.number}
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl font-light text-slate-900 mb-3">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-6">Get In Touch</h2>
              <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
              <p className="text-xl text-slate-600">
                Ready to find your next exceptional hire or career opportunity?
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 mb-2">Email Us</h3>
                    <p className="text-slate-600">contact@RecruitOps.io</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 mb-2">Call Us</h3>
                    <p className="text-slate-600">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 mb-2">Visit Us</h3>
                    <p className="text-slate-600">Global offices serving clients worldwide</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Tell us about your needs..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Globe className="w-6 h-6 text-slate-900" />
              </div>
              <span className="text-2xl font-serif font-light tracking-wider">RecruitOps</span>
            </div>
            <div className="text-center md:text-right">
              <p className="text-slate-400 text-sm">
                &copy; 2026 RecruitOps.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
