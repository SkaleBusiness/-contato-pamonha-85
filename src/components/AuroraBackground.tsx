export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0A2614]"
    >
      {/* Base multidimensional verde profundo -> verde institucional */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(115% 85% at 50% 0%, rgba(23, 107, 53, 0.56) 0%, rgba(16, 61, 33, 0.88) 52%, #0A2614 100%)',
        }}
      />

      {/* Aurora Green & Natural Leaf Stream */}
      <div
        className="aurora-layer-a absolute -left-[25%] -top-[18%] h-[62vh] w-[150vw] rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle at 40% 45%, rgba(56, 148, 71, 0.42) 0%, rgba(101, 184, 79, 0.2) 38%, transparent 72%)',
        }}
      />

      {/* Aurora Deep Emerald & Warm Corn Gold Glow */}
      <div
        className="aurora-layer-b absolute -right-[20%] top-[28%] h-[58vh] w-[135vw] rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle at 60% 50%, rgba(245, 185, 30, 0.16) 0%, rgba(23, 107, 53, 0.34) 44%, transparent 75%)',
        }}
      />

      {/* Ponto de iluminação quente dourada no centro-inferior */}
      <div
        className="aurora-layer-gold absolute bottom-[-10%] left-[8%] h-[46vh] w-[84vw] rounded-full blur-[88px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 211, 41, 0.14) 0%, rgba(245, 185, 30, 0.08) 45%, transparent 74%)',
        }}
      />

      {/* Pequenos pontos de iluminação desfocados ao fundo */}
      <div
        className="bokeh-orb absolute left-[12%] top-[36%] h-24 w-24 rounded-full blur-2xl"
        style={{ background: 'rgba(255, 211, 41, 0.14)' }}
      />
      <div
        className="bokeh-orb absolute right-[10%] top-[58%] h-28 w-28 rounded-full blur-2xl"
        style={{ background: 'rgba(101, 184, 79, 0.16)', animationDelay: '3.5s' }}
      />
      <div
        className="bokeh-orb absolute left-[22%] bottom-[16%] h-20 w-20 rounded-full blur-2xl"
        style={{ background: 'rgba(255, 235, 145, 0.11)', animationDelay: '6.2s' }}
      />
    </div>
  );
}
