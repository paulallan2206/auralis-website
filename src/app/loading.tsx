export default function Loading() {
  return (
    <div className="min-h-screen bg-navy flex items-center justify-center">
      <div className="flex flex-col items-center gap-5">
        {/* Animated logo mark */}
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-600 animate-pulse" />
          <div className="absolute inset-0 rounded-2xl flex items-center justify-center">
            <span className="font-display font-bold text-white text-xl">A</span>
          </div>
          {/* Orbit ring */}
          <div className="absolute -inset-2 rounded-full border border-indigo-500/30 animate-spin" style={{ animationDuration: '3s' }} />
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce"
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
          <span className="text-xs text-navy-500 tracking-widest uppercase font-body mt-2">
            Chargement...
          </span>
        </div>
      </div>
    </div>
  )
}
