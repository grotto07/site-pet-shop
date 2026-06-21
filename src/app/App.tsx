import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Phone, MapPin, Clock, Star, ChevronDown, Heart, Sparkles, Scissors, Bath } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const galleryPhotos = [
  { id: "photo-1611173622933-91942d394b04", alt: "Pomerânio fofo com toalha rosa após o banho" },
  { id: "photo-1629740067905-bd3f515aa739", alt: "Cachorrinho branco e marrom elegante" },
  { id: "photo-1558788353-f76d92427f16", alt: "Golden Retriever radiante" },
  { id: "photo-1693615775522-ca918881b36b", alt: "Golden Retriever relaxado após a tosa" },
  { id: "photo-1724367281416-cf18867ad712", alt: "Cachorro preto e marrom bem cuidado" },
  { id: "photo-1658337921250-10578c1372fa", alt: "Cachorro charmoso com borboleta" },
  { id: "photo-1724367236214-e4f50691c27c", alt: "Cachorro elegante sentado" },
  { id: "photo-1561037404-61cd46aa615b", alt: "Cachorro preto e branco estiloso" },
  { id: "photo-1598875706250-21faaf804361", alt: "Filhote de Golden Retriever com coleira azul" },
  { id: "photo-1562176546-95420556c872", alt: "Filhote marrom fofo" },
  { id: "photo-1596928224632-d70a30394954", alt: "Labrador amarelo brincalhão" },
  { id: "photo-1594149929911-78975a43d4f5", alt: "Golden Retriever filhote no jardim" },
];

const services = [
  {
    Icon: Bath,
    title: "Banho Premium",
    description: "Hidratação profunda com shampoos naturais, secagem personalizada e perfume exclusivo pensado para cada pelagem.",
    price: "A partir de R$ 60",
    gradient: "from-emerald-50 to-teal-50",
    accent: "#2a5e24",
  },
  {
    Icon: Scissors,
    title: "Tosa Artística",
    description: "Cortes personalizados por raça, realizados por tosadores especializados com anos de experiência e paixão pelos animais.",
    price: "A partir de R$ 80",
    gradient: "from-amber-50 to-yellow-50",
    accent: "#c8892e",
  },
  {
    Icon: Sparkles,
    title: "Spa Completo",
    description: "Pacote premium com banho, tosa, hidratação das patinhas, limpeza de ouvidos, corte de unhas e muito carinho.",
    price: "A partir de R$ 140",
    gradient: "from-rose-50 to-pink-50",
    accent: "#be4a6f",
  },
];

const testimonials = [
  {
    name: "Ana Claudia",
    dog: "Bolinha · Poodle",
    text: "Meu Bolinha nunca ficou tão lindo! A equipe é incrível, atenciosa e carinhosa. Voltei no mesmo dia para mostrar para todo mundo!",
    initials: "AC",
  },
  {
    name: "Ricardo Mendes",
    dog: "Thor · Husky Siberiano",
    text: "Serviço impecável! O Thor ama vir aqui, sai perfumado e animado. Nunca vi outro pet shop com tanto cuidado e amor pelos animais.",
    initials: "RM",
  },
  {
    name: "Fernanda Costa",
    dog: "Mel · Shih Tzu",
    text: "Já tentei vários pet shops mas nenhum se compara. Minha Mel fica perfeita e o tratamento é cinco estrelas — para ela e para mim!",
    initials: "FC",
  },
];

const stats = [
  { value: 4800, label: "Clientes Felizes", suffix: "+" },
  { value: 98, label: "Satisfação", suffix: "%" },
  { value: 12, label: "Anos de Experiência", suffix: "+" },
  { value: 15, label: "Especialistas", suffix: "" },
];

const marqueeWords = ["Banho Premium", "Tosa Artística", "Hidratação Profunda", "Perfumaria Exclusiva", "Cuidado com Amor", "Patinhas Saudáveis", "Pelo Radiante", "Bem-estar Animal"];

const WHATSAPP = "https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20banho%20para%20meu%20pet.";

function img(id: string, w: number, h: number) {
  return `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;
}

// ─── Background ───────────────────────────────────────────────────────────────

function FloatingBackground() {
  const paws = Array.from({ length: 20 }, (_, i) => ({
    left: `${(i * 19 + 3) % 100}%`,
    top: `${(i * 27 + 7) % 100}%`,
    delay: `${(i * 0.65) % 8}s`,
    duration: `${7 + (i % 5) * 1.2}s`,
    size: 24 + (i % 4) * 12,
    opacity: 0.04 + (i % 3) * 0.02,
    rotate: (i * 41) % 360,
    color: i % 3 === 0 ? "#2a5e24" : i % 3 === 1 ? "#c8892e" : "#1c1a14",
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden>
      <style>{`
        @keyframes floatPaw {
          0%,100% { transform: translateY(0px) rotate(var(--pr)); opacity:0; }
          20%      { opacity: var(--po); }
          50%      { transform: translateY(-28px) rotate(var(--pr)); opacity: var(--po); }
          80%      { opacity: var(--po); }
        }
        @keyframes orbDrift {
          0%,100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(30px,-20px) scale(1.08); }
          66%      { transform: translate(-20px,15px) scale(0.95); }
        }
      `}</style>

      {paws.map((p, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: p.left, top: p.top,
            "--pr": `${p.rotate}deg`,
            "--po": p.opacity,
            animation: `floatPaw ${p.duration} ${p.delay} ease-in-out infinite`,
          } as React.CSSProperties}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 100 100" fill={p.color}>
            <ellipse cx="50" cy="78" rx="20" ry="16" />
            <ellipse cx="24" cy="50" rx="11" ry="14" />
            <ellipse cx="76" cy="50" rx="11" ry="14" />
            <ellipse cx="35" cy="28" rx="10" ry="12" />
            <ellipse cx="65" cy="28" rx="10" ry="12" />
          </svg>
        </div>
      ))}

      <div className="absolute w-[500px] h-[500px] rounded-full blur-3xl" style={{ background: "radial-gradient(circle,#2a5e2418,transparent)", top: "5%", left: "-5%", animation: "orbDrift 14s ease-in-out infinite" }} />
      <div className="absolute w-96 h-96 rounded-full blur-3xl" style={{ background: "radial-gradient(circle,#c8892e12,transparent)", bottom: "15%", right: "0%", animation: "orbDrift 18s 4s ease-in-out infinite" }} />
      <div className="absolute w-72 h-72 rounded-full blur-3xl" style={{ background: "radial-gradient(circle,#be4a6f0d,transparent)", top: "45%", right: "20%", animation: "orbDrift 12s 8s ease-in-out infinite" }} />
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({ scrolled }: { scrolled: boolean }) {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(250,247,242,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(28,26,20,0.07)" : "none",
        boxShadow: scrolled ? "0 2px 40px rgba(28,26,20,0.05)" : "none",
      }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <span style={{
            fontFamily: "'Playfair Display',serif",
            color: scrolled ? "#2a5e24" : "#fff",
            fontWeight: 700,
            fontSize: "1.5rem",
            letterSpacing: "-0.02em",
            transition: "color 0.4s",
          }}>🐾 PataFina</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {[["Serviços", "#servicos"], ["Galeria", "#galeria"], ["Depoimentos", "#depoimentos"], ["Contato", "#contato"]].map(([label, href]) => (
            <a key={label} href={href}
              className="text-sm font-medium transition-all duration-200 hover:opacity-60"
              style={{ color: scrolled ? "#1c1a14" : "rgba(255,255,255,0.9)", fontFamily: "'DM Sans',sans-serif" }}>
              {label}
            </a>
          ))}
        </div>

        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
          style={{ background: "#25D366", color: "#fff", fontFamily: "'DM Sans',sans-serif", boxShadow: "0 4px 18px rgba(37,211,102,0.35)" }}>
          💬 Agendar Agora
        </a>
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const onScroll = () => setParallax(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Video layer */}
      <div className="absolute inset-0 z-0 bg-[#0d2010]">
        <video
          src="/hero-dogs.mp4"
          poster="/hero-dogs-source.png"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Cachorros felizes em movimento"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        {/* Cinematic overlay */}
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(150deg,rgba(10,28,10,0.78) 0%,rgba(42,94,36,0.42) 45%,rgba(18,8,4,0.72) 100%)" }} />
        {/* Vignette */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)" }} />
      </div>

      {/* Content with parallax */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ transform: `translateY(${parallax * 0.22}px)` }}>

        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="inline-block px-5 py-1.5 rounded-full text-xs font-medium tracking-[0.18em] uppercase mb-7"
          style={{
            background: "rgba(200,137,46,0.22)",
            border: "1px solid rgba(200,137,46,0.45)",
            color: "#f0c060",
            fontFamily: "'DM Sans',sans-serif",
            backdropFilter: "blur(10px)",
          }}>
          ✦ Bem-vindo ao melhor do mundo pet
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.12, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-6xl md:text-8xl font-bold text-white leading-[1.05] mb-7"
          style={{ fontFamily: "'Playfair Display',serif", textShadow: "0 6px 50px rgba(0,0,0,0.3)" }}>
          Seu pet merece<br />
          <span style={{ color: "#f0c060", fontStyle: "italic" }}>o melhor.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ color: "rgba(255,255,255,0.82)", fontFamily: "'DM Sans',sans-serif", fontWeight: 300 }}>
          Banho, tosa e cuidados premium para o seu melhor amigo — com amor, dedicação e um carinho que ele vai sentir.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-9 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105"
            style={{ background: "#25D366", color: "#fff", fontFamily: "'DM Sans',sans-serif", boxShadow: "0 8px 35px rgba(37,211,102,0.45)" }}>
            <span>💬</span> Agendar pelo WhatsApp
          </a>
          <a href="#servicos"
            className="flex items-center justify-center gap-2 px-9 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:scale-105"
            style={{ background: "rgba(255,255,255,0.11)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", backdropFilter: "blur(12px)", fontFamily: "'DM Sans',sans-serif" }}>
            Nossos Serviços
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-xs tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans',sans-serif" }}>Role para baixo</span>
        <ChevronDown className="animate-bounce" style={{ color: "rgba(255,255,255,0.5)" }} size={18} />
      </motion.div>
    </section>
  );
}

// ─── Marquee Strip ────────────────────────────────────────────────────────────

function ScrollStrip() {
  const repeated = [...marqueeWords, ...marqueeWords, ...marqueeWords];
  return (
    <div className="relative overflow-hidden py-4" style={{ background: "#2a5e24" }}>
      <style>{`
        @keyframes marqueeLeft {
          0% { transform:translateX(0); }
          100% { transform:translateX(-33.333%); }
        }
      `}</style>
      <div className="flex whitespace-nowrap" style={{ animation: "marqueeLeft 22s linear infinite", width: "max-content" }}>
        {repeated.map((w, i) => (
          <span key={i}
            className="inline-flex items-center gap-3 px-5 text-sm font-medium tracking-[0.14em] uppercase"
            style={{ color: i % 2 === 0 ? "#f0c060" : "rgba(255,255,255,0.78)", fontFamily: "'DM Sans',sans-serif" }}>
            {w}
            <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.6rem" }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Reveal wrapper ───────────────────────────────────────────────────────────

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.85, delay, ease: [0.25, 0.1, 0.25, 1] }}>
      {children}
    </motion.div>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────

function ServiceCard({ svc }: { svc: typeof services[0] }) {
  const [hovered, setHovered] = useState(false);
  const { Icon } = svc;
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative p-8 rounded-3xl cursor-default bg-gradient-to-br ${svc.gradient} transition-all duration-500`}
      style={{
        border: "1px solid rgba(28,26,20,0.07)",
        boxShadow: hovered ? `0 24px 70px ${svc.accent}28` : "0 2px 20px rgba(28,26,20,0.04)",
        transform: hovered ? "translateY(-10px) scale(1.01)" : "translateY(0) scale(1)",
      }}>
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300"
        style={{ background: `${svc.accent}18`, transform: hovered ? "scale(1.1) rotate(-4deg)" : "scale(1) rotate(0deg)" }}>
        <Icon size={24} style={{ color: svc.accent }} />
      </div>
      <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display',serif", color: "#1c1a14" }}>{svc.title}</h3>
      <p className="mb-7 leading-relaxed" style={{ color: "#7a6a52", fontFamily: "'DM Sans',sans-serif", fontWeight: 300, fontSize: "0.92rem" }}>{svc.description}</p>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-sm" style={{ color: svc.accent, fontFamily: "'DM Sans',sans-serif" }}>{svc.price}</span>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
          className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
          style={{ background: svc.accent, color: "#fff", fontFamily: "'DM Sans',sans-serif", boxShadow: `0 4px 14px ${svc.accent}40` }}>
          Agendar
        </a>
      </div>
    </div>
  );
}

function ServicesSection() {
  return (
    <section id="servicos" className="py-28 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-[0.16em] uppercase mb-5"
            style={{ background: "#f2e8d4", color: "#c8892e", fontFamily: "'DM Sans',sans-serif" }}>
            Nossos Serviços
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-5" style={{ fontFamily: "'Playfair Display',serif", color: "#1c1a14" }}>
            Cuidado que<br /><em style={{ color: "#2a5e24" }}>transforma</em>
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: "#7a6a52", fontFamily: "'DM Sans',sans-serif", fontWeight: 300 }}>
            Cada atendimento é pensado com carinho para deixar o seu pet confortável, limpo e radiante.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-7">
          {services.map((svc, i) => (
            <Reveal key={svc.title} delay={i * 0.13}>
              <ServiceCard svc={svc} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────

function GallerySection() {
  const doubled = [...galleryPhotos, ...galleryPhotos];
  const reversed = [...doubled].reverse();

  return (
    <section id="galeria" className="py-28 relative z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-14">
        <Reveal className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-[0.16em] uppercase mb-5"
            style={{ background: "#f2e8d4", color: "#c8892e", fontFamily: "'DM Sans',sans-serif" }}>
            Galeria
          </span>
          <h2 className="text-5xl md:text-6xl font-bold" style={{ fontFamily: "'Playfair Display',serif", color: "#1c1a14" }}>
            Depois do banho,<br /><em style={{ color: "#2a5e24" }}>puros e radiantes</em>
          </h2>
        </Reveal>
      </div>

      <style>{`
        @keyframes galleryForward  { from{transform:translateX(0)}  to{transform:translateX(-50%)} }
        @keyframes galleryBackward { from{transform:translateX(-50%)} to{transform:translateX(0)} }
        .gallery-row { display:flex; width:max-content; gap:1.25rem; }
        .gallery-row:hover { animation-play-state:paused!important; }
      `}</style>

      {/* Row 1 */}
      <div className="relative mb-5">
        <Fade />
        <div className="gallery-row" style={{ animation: "galleryForward 38s linear infinite" }}>
          {doubled.map((p, i) => (
            <GalleryCard key={i} photo={p} size={[300, 360]} />
          ))}
        </div>
      </div>

      {/* Row 2 — reversed */}
      <div className="relative">
        <Fade />
        <div className="gallery-row" style={{ animation: "galleryBackward 45s linear infinite" }}>
          {reversed.map((p, i) => (
            <GalleryCard key={i} photo={p} size={[240, 290]} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Fade() {
  return (
    <>
      <div className="absolute left-0 top-0 bottom-0 w-36 z-10 pointer-events-none" style={{ background: "linear-gradient(to right,#faf7f2,transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-36 z-10 pointer-events-none" style={{ background: "linear-gradient(to left,#faf7f2,transparent)" }} />
    </>
  );
}

function GalleryCard({ photo, size }: { photo: typeof galleryPhotos[0]; size: [number, number] }) {
  const [hov, setHov] = useState(false);
  const [w, h] = size;
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="relative flex-shrink-0 overflow-hidden rounded-2xl"
      style={{ width: w, height: h, background: "#e8ddd0" }}>
      <img
        src={img(photo.id, w * 2, h * 2)}
        alt={photo.alt}
        className="w-full h-full object-cover transition-transform duration-700"
        style={{ transform: hov ? "scale(1.1)" : "scale(1)" }}
      />
      <div className="absolute inset-0 flex items-end p-4 transition-opacity duration-300"
        style={{ background: "linear-gradient(to top,rgba(42,94,36,0.7),transparent)", opacity: hov ? 1 : 0 }}>
        <p className="text-white text-xs font-medium" style={{ fontFamily: "'DM Sans',sans-serif" }}>
          <Heart size={10} className="inline mr-1" />{photo.alt}
        </p>
      </div>
    </div>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────────

function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    if (!inView) return;
    stats.forEach((stat, i) => {
      const dur = 2200;
      const start = Date.now();
      const tick = () => {
        const t = Math.min((Date.now() - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setCounts((prev) => { const n = [...prev]; n[i] = Math.round(eased * stat.value); return n; });
        if (t < 1) requestAnimationFrame(tick);
      };
      setTimeout(() => requestAnimationFrame(tick), i * 120);
    });
  }, [inView]);

  return (
    <section ref={ref} className="py-24 relative z-10" style={{ background: "#2a5e24" }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((s, i) => (
            <div key={s.label} className="text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2" style={{ fontFamily: "'Playfair Display',serif", color: "#f0c060" }}>
                {counts[i].toLocaleString("pt-BR")}{s.suffix}
              </div>
              <div className="text-xs tracking-[0.18em] uppercase" style={{ color: "rgba(255,255,255,0.65)", fontFamily: "'DM Sans',sans-serif" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-28 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-[0.16em] uppercase mb-5"
            style={{ background: "#f2e8d4", color: "#c8892e", fontFamily: "'DM Sans',sans-serif" }}>
            Depoimentos
          </span>
          <h2 className="text-5xl md:text-6xl font-bold" style={{ fontFamily: "'Playfair Display',serif", color: "#1c1a14" }}>
            O que os tutores<br /><em style={{ color: "#2a5e24" }}>estão dizendo</em>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-7">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12}>
              <div className="p-8 rounded-3xl h-full flex flex-col"
                style={{ background: "#fff9f4", border: "1px solid rgba(28,26,20,0.06)", boxShadow: "0 4px 30px rgba(28,26,20,0.05)" }}>
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={15} fill="#c8892e" color="#c8892e" />)}
                </div>
                <p className="leading-relaxed mb-7 flex-1"
                  style={{ color: "#4a3f30", fontFamily: "'DM Sans',sans-serif", fontWeight: 300, fontSize: "0.93rem", fontStyle: "italic" }}>
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{ background: "#2a5e24", color: "#fff", fontFamily: "'DM Sans',sans-serif" }}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#1c1a14", fontFamily: "'DM Sans',sans-serif" }}>{t.name}</div>
                    <div className="text-xs" style={{ color: "#7a6a52", fontFamily: "'DM Sans',sans-serif" }}>{t.dog}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Feature strip ────────────────────────────────────────────────────────────

function FeaturesStrip() {
  const features = [
    { emoji: "🛁", label: "Equipamentos Premium" },
    { emoji: "🌿", label: "Produtos Naturais" },
    { emoji: "💕", label: "Equipe Apaixonada" },
    { emoji: "🏅", label: "12 Anos de Experiência" },
    { emoji: "📍", label: "Fácil Acesso" },
    { emoji: "⏰", label: "Horários Flexíveis" },
  ];
  return (
    <section className="py-16 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {features.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.07}>
              <div className="flex flex-col items-center text-center gap-2 py-6 px-4 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{ background: "#fff9f4", border: "1px solid rgba(28,26,20,0.06)" }}>
                <span className="text-3xl">{f.emoji}</span>
                <span className="text-xs font-medium tracking-wide" style={{ color: "#4a3f30", fontFamily: "'DM Sans',sans-serif" }}>{f.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Booking CTA ──────────────────────────────────────────────────────────────

function BookingSection() {
  return (
    <section id="contato" className="py-28 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] p-14 md:p-24 text-center"
            style={{
              background: "linear-gradient(140deg,#162e13 0%,#2a5e24 55%,#1c4519 100%)",
              boxShadow: "0 50px 120px rgba(42,94,36,0.32)",
            }}>
            {/* decorative blobs */}
            <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full opacity-10" style={{ background: "#f0c060" }} />
            <div className="absolute -bottom-16 -left-10 w-56 h-56 rounded-full opacity-10" style={{ background: "#f0c060" }} />
            <div className="absolute top-1/2 left-0 w-px h-48 opacity-20 -translate-y-1/2" style={{ background: "linear-gradient(to bottom,transparent,#f0c060,transparent)" }} />

            <div className="relative z-10">
              <span className="text-5xl mb-6 block" style={{ filter: "drop-shadow(0 4px 20px rgba(240,192,96,0.5))" }}>🐾</span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display',serif" }}>
                Pronto para agendar<br />o banho do seu pet?
              </h2>
              <p className="text-lg mb-10 max-w-xl mx-auto"
                style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontWeight: 300 }}>
                É rápido e fácil — mande uma mensagem no WhatsApp e nossa equipe responde com carinho.
              </p>

              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-12 py-5 rounded-full font-bold text-xl transition-all duration-300 hover:scale-105 hover:brightness-110"
                style={{ background: "#25D366", color: "#fff", fontFamily: "'DM Sans',sans-serif", boxShadow: "0 10px 40px rgba(37,211,102,0.55)" }}>
                <span className="text-2xl">💬</span> Falar no WhatsApp
              </a>

              <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm"
                style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif" }}>
                <span><Clock size={13} className="inline mr-1.5" />Seg–Sex: 8h às 18h</span>
                <span><Clock size={13} className="inline mr-1.5" />Sáb: 8h às 16h</span>
                <span><MapPin size={13} className="inline mr-1.5" />São Paulo, SP</span>
                <span><Phone size={13} className="inline mr-1.5" />(11) 99999-9999</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-10 px-6 relative z-10 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
        <div>
          <span className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display',serif", color: "#2a5e24" }}>🐾 PataFina</span>
          <p className="text-sm mt-0.5" style={{ color: "#7a6a52", fontFamily: "'DM Sans',sans-serif" }}>Pet Shop & Grooming Premium</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-6 text-sm" style={{ color: "#7a6a52", fontFamily: "'DM Sans',sans-serif" }}>
          {[["Serviços", "#servicos"], ["Galeria", "#galeria"], ["Depoimentos", "#depoimentos"]].map(([l, h]) => (
            <a key={l} href={h} className="hover:text-foreground transition-colors">{l}</a>
          ))}
        </div>
        <p className="text-sm" style={{ color: "#aaa090", fontFamily: "'DM Sans',sans-serif" }}>
          © 2024 PataFina · Feito com <Heart size={11} className="inline" style={{ color: "#c8892e" }} /> para os pets
        </p>
      </div>
    </footer>
  );
}

// ─── Floating WhatsApp ────────────────────────────────────────────────────────

function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 2500); return () => clearTimeout(t); }, []);

  return (
    <>
      <style>{`
        @keyframes waPulse {
          0%,100% { box-shadow: 0 8px 30px rgba(37,211,102,0.5), 0 0 0 0 rgba(37,211,102,0.35); }
          60%      { box-shadow: 0 8px 30px rgba(37,211,102,0.5), 0 0 0 18px rgba(37,211,102,0); }
        }
      `}</style>
      <motion.a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={visible ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: "spring", stiffness: 220, damping: 14 }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full flex items-center justify-center text-3xl text-white"
        style={{
          background: "#25D366",
          animation: visible ? "waPulse 2.8s ease-in-out infinite" : "none",
        }}
        title="Agendar pelo WhatsApp"
      >
        💬
      </motion.a>
    </>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <FloatingBackground />
      <Navbar scrolled={scrolled} />
      <Hero />
      <ScrollStrip />
      <ServicesSection />
      <GallerySection />
      <StatsSection />
      <FeaturesStrip />
      <TestimonialsSection />
      <BookingSection />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
