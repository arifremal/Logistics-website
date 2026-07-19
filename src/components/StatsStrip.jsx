export default function StatsStrip({ stats }) {
  return (
    <section className="border-y border-brand-secondary bg-white">
      <div className="section-shell grid grid-cols-2 gap-8 py-12 md:grid-cols-4 md:py-16">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-extrabold text-brand-accent md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm font-medium text-brand-muted md:text-base">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
