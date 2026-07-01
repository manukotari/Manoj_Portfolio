import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Hero() {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero-stage relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-24">
      <div className="scene-grid" aria-hidden="true"></div>
      <div className="orbital-stack" aria-hidden="true">
        <span className="depth-cube depth-cube--one"></span>
        <span className="depth-cube depth-cube--two"></span>
        <span className="depth-ring"></span>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl animate-fadeIn text-center">
        {/* Profile Image */}
        <div className="avatar-3d mx-auto mb-8 h-40 w-40 overflow-hidden rounded-full border-4 border-white/80 shadow-2xl transition dark:border-white/20">
          <img 
            src="/profile.jpg" 
            alt="Manoj Kumar V" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-4">
          Hi, I'm <span className="text-primary">Manoj Kumar V</span>
        </h1>

        {/* Subtitle */}
        <p className="mb-8 text-xl text-slate-600 dark:text-slate-300 md:text-2xl">
          MCA Graduate | Cloud Enthusiast | Software Engineer
        </p>

        {/* Description */}
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12">
          Building scalable cloud-focused solutions with Java, React, and AWS. 
          Driven by curiosity to learn, deliver value, and drive continuous growth through technology.
        </p>

        {/* CTA Buttons */}
        <div className="mb-16 flex flex-col justify-center gap-4 sm:flex-row">
          <button
            onClick={handleScrollToContact}
            className="group flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 font-semibold text-white shadow-[0_18px_35px_rgba(59,130,246,0.35)] transition hover:-translate-y-1 hover:bg-blue-600"
          >
            Get In Touch
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#projects"
            className="rounded-lg border-2 border-primary px-8 py-3 font-semibold text-primary transition hover:-translate-y-1 hover:bg-primary hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-slate-900"
          >
            View My Work
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/manukotari"
            target="_blank"
            rel="noopener noreferrer"
            className="social-orbit"
            aria-label="GitHub"
          >
            <FiGithub className="w-6 h-6" />
          </a>
          <a
            href="https://linkedin.com/in/manukotari"
            target="_blank"
            rel="noopener noreferrer"
            className="social-orbit"
            aria-label="LinkedIn"
          >
            <FiLinkedin className="w-6 h-6" />
          </a>
          <a
            href="mailto:manojkumarkumar01189@gmail.com"
            className="social-orbit"
            aria-label="Email"
          >
            <FiMail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
