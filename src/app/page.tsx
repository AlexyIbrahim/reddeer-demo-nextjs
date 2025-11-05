'use client'
import { Code2, Globe, Mail, Monitor, Palette, Phone, Server, Shield, Smartphone, Users, Zap } from 'lucide-react'
import Image from 'next/image'
import ContactForm from '../components/ContactForm'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-100 dark:from-base-300 dark:via-base-200 dark:to-base-100">
      <nav className="relative z-10 bg-base-100/80 dark:bg-base-100/90 backdrop-blur-md shadow-lg border-b border-base-300 dark:border-base-content/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 relative">
              <Image 
                src="/logo.png" 
                alt="RedDeer Logo" 
                fill
                className="object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold text-primary">
              RedDeer
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <a href="/tools" className="hidden sm:inline-block">
              <button className="btn btn-ghost btn-sm">Tools</button>
            </a>
            <a href="#services" className="hidden sm:inline-block">
              <button className="btn btn-ghost btn-sm">Services</button>
            </a>
            <a href="#about" className="hidden sm:inline-block">
              <button className="btn btn-ghost btn-sm">About</button>
            </a>
            <a href="#contact">
              <button className="btn btn-primary btn-sm">Contact Us</button>
            </a>
          </div>
        </div>
      </nav>

      <main className="relative">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 dark:from-primary/10 dark:to-accent/10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36 relative">
            <div className="text-center">
              <div className="inline-block mb-6 animate-float">
                <div className="w-24 h-24 relative">
                  <Image 
                    src="/logo.png" 
                    alt="RedDeer Logo" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-base-content mb-6 leading-tight">
                Building Tomorrow&apos;s{' '}
                <span className="gradient-text">Technology</span>
              </h2>
              
              <p className="text-lg sm:text-xl text-base-content/70 max-w-3xl mx-auto mb-10 leading-relaxed">
                RedDeer is your trusted partner in software development and design. We create innovative mobile apps, 
                modern websites, robust backend solutions, powerful desktop applications, and beautiful UI/UX designs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-16">
                <a href="#contact">
                  <button className="btn btn-primary btn-lg gap-2">
                    <Mail className="w-5 h-5" />
                    Get In Touch
                  </button>
                </a>
                <a href="#services">
                  <button className="btn btn-outline btn-lg gap-2">
                    <Code2 className="w-5 h-5" />
                    Our Services
                  </button>
                </a>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                <div className="bg-base-100 dark:bg-base-200 rounded-xl p-4 shadow-lg dark:shadow-xl">
                  <div className="text-3xl font-bold text-primary mb-1">⚡</div>
                  <div className="text-sm text-base-content/60 dark:text-base-content/70">Fast Delivery</div>
                </div>
                <div className="bg-base-100 dark:bg-base-200 rounded-xl p-4 shadow-lg dark:shadow-xl">
                  <div className="text-3xl font-bold text-primary mb-1">✨</div>
                  <div className="text-sm text-base-content/60 dark:text-base-content/70">Modern Tech</div>
                </div>
                <div className="bg-base-100 dark:bg-base-200 rounded-xl p-4 shadow-lg dark:shadow-xl">
                  <div className="text-3xl font-bold text-primary mb-1">🎯</div>
                  <div className="text-sm text-base-content/60 dark:text-base-content/70">Quality Focus</div>
                </div>
                <div className="bg-base-100 dark:bg-base-200 rounded-xl p-4 shadow-lg dark:shadow-xl">
                  <div className="text-3xl font-bold text-primary mb-1">💬</div>
                  <div className="text-sm text-base-content/60 dark:text-base-content/70">Responsive</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 bg-base-100 dark:bg-base-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center mb-4 badge badge-lg badge-primary gap-2">
                <Zap className="w-4 h-4" />
                <span>What We Do</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-base-content mb-4">
                Our Services
              </h2>
              <p className="text-lg text-base-content/60 max-w-2xl mx-auto">
                Comprehensive software solutions tailored to your needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
              <div className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 card-hover border border-base-300 dark:border-base-content/10">
                <div className="card-body items-center text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Smartphone className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="card-title text-xl mb-2">Mobile Apps</h3>
                  <p className="text-base-content/60">
                    iOS, Android, and cross-platform mobile applications built with the latest technologies
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    <span className="badge badge-sm">iOS</span>
                    <span className="badge badge-sm">Android</span>
                    <span className="badge badge-sm">Flutter</span>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 card-hover border border-base-300 dark:border-base-content/10">
                <div className="card-body items-center text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Globe className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="card-title text-xl mb-2">Websites</h3>
                  <p className="text-base-content/60">
                    Modern, responsive websites and web applications that deliver exceptional user experiences
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    <span className="badge badge-sm">React</span>
                    <span className="badge badge-sm">Next.js</span>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 card-hover border border-base-300 dark:border-base-content/10">
                <div className="card-body items-center text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-4">
                    <Server className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="card-title text-xl mb-2">Backend Solutions</h3>
                  <p className="text-base-content/60">
                    Scalable backend systems, APIs, and microservices to power your applications
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    <span className="badge badge-sm">Node.js</span>
                    <span className="badge badge-sm">Python</span>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 card-hover border border-base-300 dark:border-base-content/10">
                <div className="card-body items-center text-center">
                  <div className="w-16 h-16 bg-info/10 rounded-2xl flex items-center justify-center mb-4">
                    <Monitor className="w-8 h-8 text-info" />
                  </div>
                  <h3 className="card-title text-xl mb-2">Desktop Apps</h3>
                  <p className="text-base-content/60">
                    Cross-platform desktop applications with native performance and modern UIs
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    <span className="badge badge-sm">Qt C++</span>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 card-hover border border-base-300 dark:border-base-content/10">
                <div className="card-body items-center text-center">
                  <div className="w-16 h-16 bg-success/10 rounded-2xl flex items-center justify-center mb-4">
                    <Palette className="w-8 h-8 text-success" />
                  </div>
                  <h3 className="card-title text-xl mb-2">Design Services</h3>
                  <p className="text-base-content/60">
                    Beautiful UI/UX design for websites, mobile apps, logos, and complete brand identity
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    <span className="badge badge-sm">UI/UX</span>
                    <span className="badge badge-sm">Logos</span>
                    <span className="badge badge-sm">Branding</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 bg-gradient-to-br from-base-200 to-base-100 dark:from-base-100 dark:to-base-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center mb-4 badge badge-lg badge-primary gap-2">
                  <Users className="w-4 h-4" />
                  <span>About Us</span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-bold text-base-content mb-6">
                  Why Choose RedDeer?
                </h2>
                <p className="text-lg text-base-content/70 mb-6 leading-relaxed">
                  At RedDeer, we combine technical expertise with creative innovation to deliver 
                  software solutions that drive business success. Our team of experienced developers 
                  is passionate about crafting high-quality applications that exceed expectations.
                </p>
                <p className="text-lg text-base-content/70 mb-8 leading-relaxed">
                  We stay at the forefront of technology trends, ensuring your projects are built 
                  with the latest tools and best practices. From concept to deployment, we&apos;re with 
                  you every step of the way.
                </p>
                <a href="#contact">
                  <button className="btn btn-primary gap-2">
                    Start Your Project
                    <span>→</span>
                  </button>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="card bg-base-100 dark:bg-base-300 shadow-xl">
                  <div className="card-body">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Reliable</h3>
                    <p className="text-sm text-base-content/60">
                      Robust and tested solutions you can depend on
                    </p>
                  </div>
                </div>

                <div className="card bg-base-100 dark:bg-base-300 shadow-xl">
                  <div className="card-body">
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-3">
                      <Zap className="w-6 h-6 text-secondary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Fast</h3>
                    <p className="text-sm text-base-content/60">
                      Quick turnaround without compromising quality
                    </p>
                  </div>
                </div>

                <div className="card bg-base-100 dark:bg-base-300 shadow-xl">
                  <div className="card-body">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-3">
                      <Code2 className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Modern</h3>
                    <p className="text-sm text-base-content/60">
                      Latest technologies and development practices
                    </p>
                  </div>
                </div>

                <div className="card bg-base-100 dark:bg-base-300 shadow-xl">
                  <div className="card-body">
                    <div className="w-12 h-12 bg-info/10 rounded-xl flex items-center justify-center mb-3">
                      <Users className="w-6 h-6 text-info" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Collaborative</h3>
                    <p className="text-sm text-base-content/60">
                      Close partnership throughout development
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-base-200 via-base-100 to-base-200 dark:from-base-100 dark:via-base-200 dark:to-base-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center mb-4 badge badge-lg badge-primary gap-2">
                <Users className="w-4 h-4" />
                <span>Our Clients</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-base-content mb-4">
                Trusted by Industry Leaders
              </h2>
              <p className="text-lg text-base-content/60 max-w-2xl mx-auto">
                We&apos;re proud to work with innovative companies and help them achieve their digital goals
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="group card bg-base-100 dark:bg-base-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="card-body items-center text-center p-8">
                  <div className="w-24 h-24 relative mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Image 
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnguBS_LLFBrgqipaVB56egMYH7tILYjD1uw&s"
                      alt="Bankers Logo" 
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="flex gap-2 flex-wrap justify-center">
                    <span className="badge badge-primary badge-sm">Mobile App</span>
                  </div>
                </div>
              </div>

              <div className="group card bg-base-100 dark:bg-base-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="card-body items-center text-center p-8">
                  <div className="w-24 h-24 relative mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Image 
                      src="https://framerusercontent.com/images/RMPU0P0DDhrIXTV2l0U3SIYHxc.png?scale-down-to=512"
                      alt="Willpower & Wellness Logo" 
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="flex gap-2 flex-wrap justify-center">
                    <span className="badge badge-primary badge-sm">Mobile App</span>
                    <span className="badge badge-secondary badge-sm">Backend</span>
                    <span className="badge badge-accent badge-sm">UI/UX</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <p className="text-base-content/70 mb-4">
                Want to see your company here?
              </p>
              <a href="#contact">
                <button className="btn btn-primary gap-2">
                  <Mail className="w-5 h-5" />
                  Start Your Project
                </button>
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 bg-base-100 dark:bg-base-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center mb-4 badge badge-lg badge-primary gap-2">
                <Mail className="w-4 h-4" />
                <span>Get In Touch</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-base-content mb-4">
                Let&apos;s Work Together
              </h2>
              <p className="text-lg text-base-content/60">
                Have a project in mind? Fill out the form below and we&apos;ll get back to you within 24 hours
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="card bg-base-100 dark:bg-base-300 shadow-2xl">
                <div className="card-body p-4 sm:p-8">
                  <h3 className="text-2xl font-bold text-base-content mb-6">Send us a message</h3>
                  <ContactForm />
                </div>
              </div>

              <div>
                <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-2xl mb-8">
                  <div className="card-body p-4 sm:p-8">
                    <h3 className="text-2xl font-bold mb-6">Or reach out directly</h3>
                    
                    <div className="space-y-6">
                      <a href="mailto:admin@reddeer.ai" className="btn btn-lg bg-base-100 text-primary hover:bg-base-200 border-0 gap-3 w-full justify-start">
                        <Mail className="w-5 h-5" />
                        <div className="text-left">
                          <div className="text-xs opacity-70">Email Us</div>
                          <div className="font-bold">admin@reddeer.ai</div>
                        </div>
                      </a>

                      <a href="tel:+35799426963" className="btn btn-lg bg-base-100 text-primary hover:bg-base-200 border-0 gap-3 w-full justify-start">
                        <Phone className="w-5 h-5" />
                        <div className="text-left">
                          <div className="text-xs opacity-70">Call Us</div>
                          <div className="font-bold">+357 99 426 963</div>
                        </div>
                      </a>
                    </div>

                    <div className="divider my-6 text-primary-content/50"></div>

                    <div className="text-center">
                      <p className="text-lg opacity-90 mb-4">
                        We specialize in
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        <span className="badge badge-lg bg-base-100/20 text-primary-content border-0">Mobile Apps</span>
                        <span className="badge badge-lg bg-base-100/20 text-primary-content border-0">Websites</span>
                        <span className="badge badge-lg bg-base-100/20 text-primary-content border-0">Backend</span>
                        <span className="badge badge-lg bg-base-100/20 text-primary-content border-0">Desktop Apps</span>
                        <span className="badge badge-lg bg-base-100/20 text-primary-content border-0">Design</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center text-base-content/60">
                  <p className="text-sm">
                    ⚡ Quick response • 🌍 Worldwide clients • 💬 Free consultation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-16 bg-base-200 dark:bg-base-300 border-t border-base-300 dark:border-base-content/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 relative">
                  <Image 
                    src="/logo.png" 
                    alt="RedDeer Logo" 
                    fill
                    className="object-contain"
                  />
                </div>
                <h4 className="text-xl font-bold text-primary">RedDeer</h4>
              </div>
              <p className="text-sm text-base-content/60">
                Building tomorrow&apos;s technology
              </p>
              <p className="text-xs text-base-content/50 mt-2">
                Serving clients worldwide
              </p>
            </div>
            
            <div>
              <h5 className="font-bold text-base-content mb-4">Services</h5>
              <ul className="space-y-2 text-sm">
                <li className="text-base-content/60">Mobile App Development</li>
                <li className="text-base-content/60">Website Development</li>
                <li className="text-base-content/60">Backend Solutions</li>
                <li className="text-base-content/60">Desktop Applications</li>
                <li className="text-base-content/60">UI/UX & Design Services</li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-base-content mb-4">Contact</h5>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="mailto:admin@reddeer.ai" className="link link-hover text-base-content/60 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    admin@reddeer.ai
                  </a>
                </li>
                <li>
                  <a href="tel:+35799426963" className="link link-hover text-base-content/60 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    +357 99 426 963
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-base-300 text-center">
            <p className="text-sm text-base-content/60">
              © {new Date().getFullYear()} RedDeer. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
