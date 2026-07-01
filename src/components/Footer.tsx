import { FiGithub, FiLinkedin, FiTwitter, FiArrowUp } from 'react-icons/fi'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 dark:bg-black text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-slate-700">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-2">Manoj Kumar V</h3>
            <p className="text-slate-400">
              MCA Graduate | Cloud Enthusiast | Building scalable solutions
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              {['About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="hover:text-primary transition"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Me</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/manukotari"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-700 p-2 transition hover:bg-primary"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/manukotari/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-700 p-2 transition hover:bg-primary"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:manojkumarkumar01189@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-700 p-2 transition hover:bg-primary"
                aria-label="Email"
              >
                <FiTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            &copy; {currentYear} Manoj Kumar V. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="mt-4 md:mt-0 p-2 bg-primary hover:bg-blue-600 rounded-full transition"
            aria-label="Scroll to top"
          >
            <FiArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
