export default function Certifications() {
  const certifications = [
    'AWS Cloud Foundation  — AWS Academy ',
    'AWS Cloud Architect  — AWS Academy ',
    'Member of AWS Emerging Talent Community',
    'AI Fundamentals — IBM',
    'AI For Beginners — HP',
    'Java Foundation — Oracle',
    'Docker Essentials — SimpliLearn',
    'ITIL V4 Foundation — SimpliLearn',
    'Networking Basics — Cisco',
    'React JS Basics — HackerRank',
    'SQL & JavaScript — HackerRank',
    'AI Skills Passport — EY & Microsoft'
  ]

  return (
    <section id="certifications" className="section-shell bg-white px-4 py-20 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Certifications
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <div key={idx} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
              <p className="text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                {cert}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
