import { Shield, Users, ScrollText, Swords, ChevronRight } from 'lucide-react';

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <div className="flex items-center">
          <span className="text-[#c5a059] text-2xl font-bold tracking-tighter text-glow" style={{ fontFamily: 'Cinzel, serif' }}>
            WESTEROS <span className="text-white font-light">CHRONICLES</span>
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-10 text-sm font-medium">
          <a href="/regras" className="text-gray-300 hover:text-[#c5a059] transition-colors">REGRAS</a>
          <a href="/casas" className="text-gray-300 hover:text-[#c5a059] transition-colors">GRANDES CASAS</a>
          <a href="/personagem" className="text-gray-300 hover:text-[#c5a059] transition-colors">PERSONAGENS</a>
          <a href="http://26.22.196.33:30000/join" target="_blank" rel="noopener noreferrer" className="btn-primary">INICIAR JORNADA</a>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-[#0a0a0c]" />
      <img 
        src="https://images.unsplash.com/photo-1519074063912-ad25b5ce4970?auto=format&fit=crop&q=80&w=2000" 
        alt="Westeros Background" 
        className="w-full h-full object-cover"
      />
    </div>
    
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <div className="inline-flex items-center px-3 py-1 mb-6 rounded-full border border-[#c5a059]/30 bg-[#c5a059]/10 text-[#c5a059] text-xs tracking-widest uppercase">
        <Shield size={14} className="mr-2" /> O Inverno está Chegando
      </div>
      <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight">
        Forje seu <span className="text-[#c5a059]">Legado</span> nos Sete Reinos
      </h1>
      <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
        Sua central de apoio para o RPG de Crônicas de Gelo e Fogo. Otimizado para mestres e jogadores do Foundry VTT.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="/personagem" className="btn-primary flex items-center gap-2 group">
          Criar Personagem <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>
        <a href="http://26.22.196.33:30000/join" target="_blank" rel="noopener noreferrer" className="px-8 py-3 rounded-md border border-white/20 hover:border-white/50 text-white transition-all">
          Se Aventurar
        </a>
      </div>
    </div>

    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
      <div className="w-px h-12 bg-gradient-to-b from-[#c5a059] to-transparent" />
    </div>
  </section>
);

const featureItems = [
  {
    icon: <Users className="text-[#c5a059]" size={32} />,
    title: "Criação de Personagem",
    description: "Assistente de criação seguindo as regras oficiais do Chronicle System.",
    link: "/personagem"
  },
  {
    icon: <Shield className="text-[#c5a059]" size={32} />,
    title: "Grandes Casas",
    description: "Explore a lore, brasões e alianças das casas nobres de Westeros.",
    link: "/casas"
  },
  {
    icon: <ScrollText className="text-[#c5a059]" size={32} />,
    title: "Referência de Regras",
    description: "Acesso rápido a regras de combate, intriga e sobrevivência.",
    link: "/regras"
  },
  {
    icon: <Swords className="text-[#c5a059]" size={32} />,
    title: "Módulo de Batalha",
    description: "Ferramentas auxiliares para o combate tático integrado ao Foundry.",
    link: "https://github.com/VonDerLitch/GOT-MODULE-FOUNDRY"
  }
];

const Features = () => (
  <section className="py-24 bg-[#0a0a0c] px-4">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {featureItems.map((item, idx) => (
          <div key={idx} className="glass-card p-8 group hover:-translate-y-2 transition-all duration-300">
            <div className="mb-6 p-3 rounded-lg bg-[#c5a059]/5 inline-block group-hover:bg-[#c5a059]/20 transition-colors">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">{item.description}</p>
            <a href={item.link} className="text-[#c5a059] text-xs font-bold flex items-center gap-1 hover:gap-2 transition-all">
              EXPLORAR <ChevronRight size={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5 bg-black/50">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <p className="text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Valyrian Media Lab. Integrado ao ecossistema Foundry VTT.
      </p>
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
