export const AnimatedBackground = () => (
  <div className="pointer-events-none fixed inset-0 overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(96,165,250,0.14),transparent_22%),radial-gradient(circle_at_85%_15%,rgba(16,185,129,0.10),transparent_18%),radial-gradient(circle_at_50%_100%,rgba(245,197,66,0.10),transparent_26%),linear-gradient(180deg,#05070D_0%,#070A12_100%)]" />
    <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:80px_80px]" />
    <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-signal/8 to-transparent blur-3xl" />
  </div>
)
