export default function IconBadge({ icon: Icon, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-500 text-white shadow-blue-500/30',
    emerald: 'bg-emerald-500 text-white shadow-emerald-500/30',
    amber: 'bg-amber-500 text-white shadow-amber-500/30',
    violet: 'bg-violet-500 text-white shadow-violet-500/30',
    rose: 'bg-rose-500 text-white shadow-rose-500/30',
    sky: 'bg-sky-500 text-white shadow-sky-500/30',
    orange: 'bg-orange-500 text-white shadow-orange-500/30',
    green: 'bg-brand-green text-white shadow-brand-green/30',
  }

  return (
    <div
      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl shadow-lg ${colors[color] ?? colors.blue}`}
    >
      <Icon className="h-6 w-6" strokeWidth={2} />
    </div>
  )
}
