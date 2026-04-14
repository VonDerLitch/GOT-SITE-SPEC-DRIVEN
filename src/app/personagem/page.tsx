'use client';

import { useState } from 'react';
import { 
  Shield, BookOpen, Info, Swords, Crown, ScrollText, Heart, Brain, Zap, 
  User, Target, Search, Clock, Star, Activity, Move, AlertTriangle, TrendingUp
} from 'lucide-react';

// --- DATA ---

const abilitiesFull = [
  {
    name: "Agilidade",
    description: "Mede destreza, equilíbrio e rapidez. Define sua capacidade de reagir e se mover.",
    specialties: [
      { name: "Acrobacia", desc: "Saltos, cambalhotas e manobras físicas." },
      { name: "Equilíbrio", desc: "Manter-se em pé em superfícies instáveis." },
      { name: "Contorcionismo", desc: "Escapar de amarras ou passar por espaços apertados." },
      { name: "Esquiva", desc: "Habilidade passiva e ativa de evitar golpes em combate." },
      { name: "Rapidez", desc: "Velocidade de reação e iniciativa." }
    ]
  },
  {
    name: "Animais",
    description: "Conhecimento e controle sobre criaturas, de cavalos a cães de caça.",
    specialties: [
      { name: "Adestrar", desc: "Ensinar comandos e truques a animais." },
      { name: "Curar Animais", desc: "Tratar ferimentos em bestas." },
      { name: "Cavalgar", desc: "Perícia em montaria, essencial para cavaleiros." }
    ]
  },
  {
    name: "Astúcia",
    description: "Agudeza mental e inteligência prática. Define sua defesa social.",
    specialties: [
      { name: "Decifrar", desc: "Entender códigos, enigmas e línguas mortas." },
      { name: "Lógica", desc: "Dedução e solução de problemas." },
      { name: "Memória", desc: "Lembrar fatos, rostos ou passagens de livros." }
    ]
  },
  {
    name: "Atletismo",
    description: "Força física e vigor. Crucial para o dano físico e proezas corporais.",
    specialties: [
      { name: "Escalar", desc: "Subir em superfícies verticais." },
      { name: "Correr", desc: "Velocidade em corrida de curta ou longa distância." },
      { name: "Nadar", desc: "Movimentação em meios aquáticos." },
      { name: "Força", desc: "Levantar peso e quebrar objetos." }
    ]
  },
  {
    name: "Vigor",
    description: "Mede a saúde, resistência física e durabilidade do personagem.",
    specialties: [
      { name: "Resiliência", desc: "Capacidade de recuperar ferimentos e resistir à fadiga." },
      { name: "Estamina", desc: "Fôlego e energia para atividades prolongadas." },
      { name: "Resistência", desc: "Imunidade a venenos, doenças e condições extremas." }
    ]
  },
  {
    name: "Combate",
    description: "Técnica militar com armas brancas. A base do poder marcial.",
    specialties: [
      { name: "Lâminas Longas", desc: "Espadas, montantes e bastardas." },
      { name: "Lâminas Curtas", desc: "Adagas e facas." },
      { name: "Lanças", desc: "Armas de haste e lanças de justas." },
      { name: "Machados", desc: "Armas de corte pesado." },
      { name: "Escudos", desc: "Técnica defensiva central." }
    ]
  },
  {
    name: "Conhecimento",
    description: "Educação formal e sabedoria acumulada sobre o mundo.",
    specialties: [
      { name: "Educação", desc: "Conhecimentos gerais e etiqueta." },
      { name: "Pesquisa", desc: "Encontrar informações em arquivos e livros." },
      { name: "Heráldica", desc: "Identificar brasões e linhagens de casas." },
      { name: "Rua", desc: "Saber boatos e como funciona o submundo." }
    ]
  },
  {
    name: "Persuasão",
    description: "Capacidade de convencer e influenciar outros.",
    specialties: [
      { name: "Charme", desc: "Atrair simpatia e boa vontade." },
      { name: "Intimidação", desc: "Coagir outros através do medo." },
      { name: "Sedução", desc: "Influência através da atração física." },
      { name: "Negociação", desc: "Chegar a acordos comerciais ou políticos." }
    ]
  },
  {
    name: "Vontade",
    description: "Mede a resiliência mental, coragem e força de espírito.",
    specialties: [
      { name: "Coragem", desc: "Enfrentar o medo e resistir a táticas de intimidação." },
      { name: "Dedicação", desc: "Focar em objetivos exaustivos e resistir à persuasão/sedução." },
      { name: "Coordenar", desc: "Habilidades de liderança em momentos de crise." }
    ]
  }
];


const ageStages = [
  { stage: "Criança", age: "0-9", exp: "120", max: "4", destiny: "7", penalty: "Nenhuma" },
  { stage: "Adolescente", age: "10-13", exp: "150", max: "4", destiny: "6", penalty: "Nenhuma" },
  { stage: "Jovem Adulto", age: "14-17", exp: "180", max: "4", destiny: "5", penalty: "Nenhuma" },
  { stage: "Adulto", age: "18-29", exp: "210", max: "4", destiny: "4", penalty: "Nenhuma" },
  { stage: "Maduro", age: "30-49", exp: "240", max: "5", destiny: "3", penalty: "Reduz 1 em uma hab. física" },
  { stage: "Idoso", age: "50-69", exp: "270", max: "5", destiny: "2", penalty: "Reduz 1 em duas hab. físicas" },
  { stage: "Ancião", age: "70+", exp: "330", max: "7", destiny: "1", penalty: "Reduz 1 em três hab. físicas" },
];

const xpCosts = [
  { item: "Aumentar Habilidade", cost: "Novo Nível x 10 XP", obs: "Ex: Passar do 2 para o 3 custa 30 XP." },
  { item: "Adquirir Especialidade", cost: "10 XP", obs: "Ganha o primeiro nível (1B) na especialidade." },
  { item: "Aumentar Especialidade", cost: "10 XP", obs: "Máximo de bônus igual ao nível da Habilidade." },
  { item: "Comprar Ponto de Destino", cost: "50 XP", obs: "Só pode ser comprado se a regra da mesa permitir." },
];

// --- COMPONENTS ---

export default function GuiaMestre() {
  const [activeTab, setActiveTab] = useState('habilidades');

  return (
    <div className="min-h-screen bg-[#0a0a0c] pt-12 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header (Non-sticky as requested) */}
        <div className="text-center mb-16 px-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 font-serif text-glow">GUIA DE WESTEROS</h1>
            <p className="text-gray-500 uppercase tracking-[0.3em] text-xs">Crônicas de Gelo e Fogo — Sistema de RPG</p>
        </div>

        {/* Navigation Tabs (Relative to page) */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 bg-black/40 p-2 rounded-xl border border-white/5 backdrop-blur-sm z-40">
          <button 
            onClick={() => setActiveTab('habilidades')}
            className={`px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${activeTab === 'habilidades' ? 'bg-[#c5a059] text-black shadow-[0_0_20px_rgba(197,160,89,0.3)]' : 'text-gray-400 hover:text-white'}`}
          >
            <User size={16} /> Habilidades
          </button>
          <button 
            onClick={() => setActiveTab('nascimento')}
            className={`px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${activeTab === 'nascimento' ? 'bg-[#c5a059] text-black shadow-[0_0_20px_rgba(197,160,89,0.3)]' : 'text-gray-400 hover:text-white'}`}
          >
            <Clock size={16} /> Idade & Destino
          </button>
          <button 
            onClick={() => setActiveTab('evolucao')}
            className={`px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${activeTab === 'evolucao' ? 'bg-[#c5a059] text-black shadow-[0_0_20px_rgba(197,160,89,0.3)]' : 'text-gray-400 hover:text-white'}`}
          >
            <TrendingUp size={16} /> Evolução (XP)
          </button>
          <button 
            onClick={() => setActiveTab('combate')}
            className={`px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${activeTab === 'combate' ? 'bg-[#c5a059] text-black shadow-[0_0_20px_rgba(197,160,89,0.3)]' : 'text-gray-400 hover:text-white'}`}
          >
            <Swords size={16} /> Batalha & Danos
          </button>
        </div>

        {/* Content Sections */}
        <div className="animate-in fade-in duration-500">
          
          {/* TAB: HABILIDADES */}
          {activeTab === 'habilidades' && (
            <div className="space-y-12">
              <div className="masonry-grid columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                {abilitiesFull.map((ability, idx) => (
                  <div key={idx} className="break-inside-avoid glass-card group">
                    <div className="p-6 bg-gradient-to-br from-white/5 to-transparent border-b border-white/5">
                      <h3 className="text-2xl font-bold text-[#c5a059] mb-2">{ability.name}</h3>
                      <p className="text-gray-400 text-sm">{ability.description}</p>
                    </div>
                    <div className="p-6 space-y-3">
                      {ability.specialties.map((s, si) => (
                        <div key={si} className="border-l-2 border-[#c5a059]/10 pl-4 hover:border-[#c5a059] transition-colors">
                          <p className="text-xs font-bold text-white uppercase tracking-widest mb-1">{s.name}</p>
                          <p className="text-gray-500 text-xs">{s.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: IDADE & DESTINO */}
          {activeTab === 'nascimento' && (
            <div className="max-w-4xl mx-auto space-y-12">
              <section>
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-white">
                  <Clock className="text-[#c5a059]" /> O Ciclo da Vida (Idade)
                </h2>
                <div className="overflow-x-auto rounded-xl border border-white/10">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white/5 text-[#c5a059] text-xs uppercase tracking-widest">
                        <th className="p-4 border-b border-white/10">Estágio</th>
                        <th className="p-4 border-b border-white/10">Exp. Habilidades</th>
                        <th className="p-4 border-b border-white/10 text-center">Pontos de Destino</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-gray-300">
                      {ageStages.map((as, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors border-b border-white/5">
                          <td className="p-4 font-bold text-white">{as.stage} ({as.age} anos)</td>
                          <td className="p-4">{as.exp}</td>
                          <td className="p-4 text-center font-bold text-[#c5a059]">{as.destiny}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* TAB: EVOLUÇÃO (XP) */}
          {activeTab === 'evolucao' && (
            <div className="max-w-4xl mx-auto space-y-12">
              <section>
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-white">
                  <TrendingUp className="text-[#c5a059]" /> Tabela de Custos (XP)
                </h2>
                <p className="text-gray-400 mb-8">
                  Durante a criação ou evolução, utilize esta tabela para gastar seus Pontos de Experiência. Lembre-se que o nível máximo é determinado pela sua idade.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Skill Costs */}
                  <div className="glass-card overflow-hidden">
                    <div className="bg-white/5 p-4 border-b border-white/10">
                      <h4 className="text-white font-bold uppercase text-xs tracking-widest">Aumentar Habilidade</h4>
                    </div>
                    <table className="w-full text-sm text-left">
                      <thead>
                        <tr className="text-[#c5a059] text-[10px] uppercase">
                          <th className="p-4">Para o Nível...</th>
                          <th className="p-4 text-right">Custo Total</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-300">
                        <tr className="border-t border-white/5">
                          <td className="p-4">Nível 3</td>
                          <td className="p-4 text-right font-bold">10 XP</td>
                        </tr>
                        <tr className="border-t border-white/5">
                          <td className="p-4">Nível 4</td>
                          <td className="p-4 text-right font-bold">40 XP</td>
                        </tr>
                        <tr className="border-t border-white/5">
                          <td className="p-4">Nível 5</td>
                          <td className="p-4 text-right font-bold">70 XP</td>
                        </tr>
                        <tr className="border-t border-white/5">
                          <td className="p-4">Nível 6</td>
                          <td className="p-4 text-right font-bold">100 XP</td>
                        </tr>
                        <tr className="border-t border-white/5">
                          <td className="p-4">Nível 7</td>
                          <td className="p-4 text-right font-bold">130 XP</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Specialty Costs */}
                  <div className="glass-card overflow-hidden">
                    <div className="bg-white/5 p-4 border-b border-white/10">
                      <h4 className="text-white font-bold uppercase text-xs tracking-widest">Especialidades & Outros</h4>
                    </div>
                    <div className="p-6 space-y-6">
                      <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <div>
                          <p className="text-white font-bold">Cada 1B (Dado de Bônus)</p>
                          <p className="text-xs text-gray-500">Máximo = Nível da Habilidade</p>
                        </div>
                        <span className="text-[#c5a059] font-bold">10 XP</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <div>
                          <p className="text-white font-bold">Ponto de Destino</p>
                          <p className="text-xs text-gray-500">Conforme regra de campanha</p>
                        </div>
                        <span className="text-[#c5a059] font-bold">50 XP</span>
                      </div>
                      <div className="p-4 bg-yellow-900/10 rounded border border-yellow-500/10">
                        <p className="text-[10px] text-yellow-500 uppercase font-bold mb-1">Dica de Compra</p>
                        <p className="text-xs text-gray-400">É mais barato ter várias especialidades em 1B do que tentar subir uma única habilidade para o nível 5 logo no início.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* TAB: COMBATE */}
          {activeTab === 'combate' && (
            <div className="max-w-5xl mx-auto space-y-12">
              <section className="glass-card p-8 border-l-4 border-l-red-900 bg-red-900/5">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-white font-serif uppercase">
                  <AlertTriangle className="text-red-600" /> Ferimentos & Lesões
                </h2>
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-[#c5a059] font-bold mb-4 uppercase text-sm">Como calcular a redução?</h4>
                      <p className="text-gray-300 text-sm leading-relaxed mb-4">
                        Quando você sofre dano, pode optar por sofrer um Ferimento ou Lesão para ignorar o dano recebido:
                      </p>
                      <ul className="space-y-4">
                        <li className="bg-black/50 p-4 rounded border border-white/5">
                          <span className="text-red-500 font-bold block mb-1">FERIMENTO</span>
                          <p className="text-xs text-gray-400"><strong>Redução:</strong> Você ignora um total de dano igual ao seu nível de <strong>Vigor</strong>.</p>
                          <p className="text-xs text-gray-400"><strong>Penalidade:</strong> -1D em todos os seus testes (cumulativo).</p>
                        </li>
                        <li className="bg-black/50 p-4 rounded border border-white/5">
                          <span className="text-red-600 font-bold block mb-1">LESÃO</span>
                          <p className="text-xs text-gray-400"><strong>Redução:</strong> Você ignora um total de dano igual a <strong>2x seu nível de Vigor</strong>.</p>
                          <p className="text-xs text-gray-400"><strong>Penalidade:</strong> Reduz permanentemente em -1 o nível de uma Habilidade específica.</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[#c5a059] font-bold mb-4 uppercase text-sm">Observações Importantes</h4>
                      <p className="text-gray-400 text-xs leading-relaxed mb-4">
                        - Você só pode sofrer um número máximo de Ferimentos igual ao seu nível de Vigor.
                      </p>
                      <p className="text-gray-400 text-xs leading-relaxed mb-4">
                        - Lesões não "calculam" dano residual, elas simplesmente anulam a porção do dano (até 2x Vigor) e deixam uma marca permanente na ficha.
                      </p>
                      <p className="text-gray-400 text-xs leading-relaxed">
                        - Ferimentos são curados com tempo e cuidados médicos (Cura), enquanto Lesões podem levar meses ou nunca curar totalmente.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="glass-card p-10 bg-gradient-to-tr from-blue-900/10 to-transparent">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
                  <Move className="text-blue-400" /> Movimentação & Alcance
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                  <div className="space-y-2">
                    <span className="text-[#c5a059] font-bold uppercase text-[10px]">Andar:</span>
                    <p className="text-gray-400">Velocidade base em jardas (Ação Menor).</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[#c5a059] font-bold uppercase text-[10px]">Correr:</span>
                    <p className="text-gray-400">4x Velocidade base (Ação Maior). -1D Defesa.</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[#c5a059] font-bold uppercase text-[10px]">Carga:</span>
                    <p className="text-gray-400">Move-se 2x base e ataca (Ação Maior).</p>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>

        {/* Home Button Footer */}
        <div className="mt-20 text-center">
            <a href="/" className="text-gray-500 hover:text-white transition-colors text-xs font-bold tracking-widest uppercase">
              ← Sair do Guia
            </a>
        </div>
      </div>
    </div>
  );
}
