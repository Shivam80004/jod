import { stats } from '@/lib/data/company'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'

export function StatsSection() {
  return (
    <section className="bg-emerald-dark py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <AnimatedCounter target={stat.value} suffix={stat.suffix} label={stat.label} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
