import { Shield, ChevronRight, Map, History, Flag } from 'lucide-react';

const houses = [
  {
    name: "Stark",
    motto: "O Inverno está Chegando",
    colors: "Cinza e Branco",
    region: "Norte (Winterfell)",
    history: "Descendentes dos Primeiros Homens, os Stark governaram como Reis do Norte por milênios. São conhecidos por seu senso de dever, honra e resistência ao clima implacável.",
    theme: "bg-zinc-800",
    accent: "text-zinc-200",
    icon: "🐺"
  },
  {
    name: "Lannister",
    motto: "Ouça-me Rugir!",
    colors: "Carmesim e Ouro",
    region: "Terras do Oeste (Penedo Casterly)",
    history: "A casa mais rica de Westeros, graças às minas de ouro sob suas terras. Conhecidos por sua astúcia política e o lema não oficial: 'Um Lannister sempre paga suas dívidas'.",
    theme: "bg-red-900",
    accent: "text-amber-400",
    icon: "🦁"
  },
  {
    name: "Targaryen",
    motto: "Fogo e Sangue",
    colors: "Preto e Vermelho",
    region: "Antiga Valíria / Pedra do Dragão",
    history: "Os antigos conquistadores de Westeros que uniram os Sete Reinos com o poder dos dragões. Seu sangue possui traços valirianos únicos.",
    theme: "bg-black",
    accent: "text-red-600",
    icon: "🐉"
  },
  {
    name: "Baratheon",
    motto: "Nossa é a Fúria",
    colors: "Preto e Ouro",
    region: "Terras da Tempestade (Ponta Tempestade)",
    history: "Fundada por Orys Baratheon, um general de Aegon o Conquistador. Conhecidos por seu temperamento explosivo e força física imbatível.",
    theme: "bg-amber-600",
    accent: "text-zinc-900",
    icon: "🦌"
  },
  {
    name: "Tyrell",
    motto: "Crescendo Fortes",
    colors: "Verde e Ouro",
    region: "Campina (Jardim de Cima)",
    history: "Senhores da terra mais fértil dos reinos. Mestres da diplomacia, etiqueta e cavalaria, controlando o estoque de comida de Porto Real.",
    theme: "bg-green-800",
    accent: "text-yellow-400",
    icon: "🌹"
  },
  {
    name: "Martell",
    motto: "Insubmissos, Não Curvados, Não Quebrados",
    colors: "Laranja e Sol",
    region: "Dorne (Lançassolar)",
    history: "A única casa que resistiu à conquista dos dragões. Possuem costumes únicos, herdados dos Roinares, e são mestres em venenos e guerrilha.",
    theme: "bg-orange-700",
    accent: "text-yellow-500",
    icon: "☀️"
  },
  {
    name: "Greyjoy",
    motto: "Nós não Semeamos",
    colors: "Preto e Ouro",
    region: "Ilhas de Ferro (Pyke)",
    history: "Seguidores do Deus Afogado, os Greyjoy vivem do mar e do saque. Sua cultura é baseada no 'preço de ferro'.",
    theme: "bg-zinc-900",
    accent: "text-yellow-600",
    icon: "🐙"
  },
  {
    name: "Arryn",
    motto: "Tão Alto como a Honra",
    colors: "Azul-celeste e Branco",
    region: "Vale de Arryn (Ninho da Águia)",
    history: "Habitam a fortaleza mais impenetrável do reino. Orgulham-se de sua linhagem andala pura e isolamento estratégico.",
    theme: "bg-blue-800",
    accent: "text-white",
    icon: "🦅"
  },
  {
    name: "Tully",
    motto: "Família, Dever, Honra",
    colors: "Azul e Lama",
    region: "Terras das Águas (Correrrio)",
    history: "Senhores dos rios, sua história é marcada por constantes conflitos territoriais e uma lealdade inabalável aos seus aliados.",
    theme: "bg-blue-900",
    accent: "text-red-400",
    icon: "🐟"
  }
];

export default function CasasPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-1.5 mb-6 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/20 text-[#c5a059] text-xs font-bold tracking-[0.2em] uppercase font-serif">
            <Map size={16} className="mr-2" /> O Mapa Político
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">
            As Grandes <span className="text-[#c5a059]">Casas</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Conheça as linhagens que moldaram a história de Westeros. Escolha sua origem com sabedoria, pois suas cores ditarão sua sorte.
          </p>
        </div>

        {/* Houses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {houses.map((house, idx) => (
            <div key={idx} className="glass-card overflow-hidden group hover:scale-[1.02] transition-all duration-300">
              <div className={`h-4 ${house.theme}`} />
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-4xl mb-4 block">{house.icon}</span>
                    <h2 className="text-3xl font-black text-white uppercase">{house.name}</h2>
                    <p className={`font-serif italic text-sm ${house.accent}`}>"{house.motto}"</p>
                  </div>
                  <Shield size={32} className={`${house.accent} opacity-20`} />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                    <Flag size={14} className="text-[#c5a059]" /> {house.colors}
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-white/5 pl-4">
                    {house.history}
                  </p>
                  <div className="pt-4 flex items-center gap-2 text-[10px] text-gray-600 font-bold uppercase">
                    <Map size={12} /> {house.region}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 rounded-2xl bg-zinc-900/50 border border-white/5 text-center">
          <h3 className="text-xl font-bold mb-4">Deseja criar sua própria Casa Nobre?</h3>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            O sistema de RPG permite que o grupo crie uma casa menor vassala a uma das grandes casas, com seus próprios domínios e história.
          </p>
          <button className="btn-primary">Criar Casa Vassala</button>
        </div>

        <div className="mt-12 text-center text-gray-600 hover:text-white transition-colors cursor-pointer">
          <a href="/" className="text-xs uppercase tracking-[0.2em] font-bold">← Voltar ao Trono de Ferro</a>
        </div>
      </div>
    </div>
  );
}
