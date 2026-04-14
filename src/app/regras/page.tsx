import { ScrollText, Zap, Shield, Swords, Info, Scale, HelpCircle, Crown } from 'lucide-react';

const ruleSections = [
  {
    title: "Mecânica de Testes",
    icon: <Zap className="text-yellow-500" />,
    content: "O sistema usa dados de 6 faces (d6). Você rola um número de dados igual ao seu nível na Habilidade e soma os resultados. Se tiver uma Especialidade, você rola dados extras (Bônus), mas descarta os menores valores, mantendo apenas o número de dados da sua Habilidade base.",
    tip: "Fórmula: [Habilidade]d6 + [Especialidade]B."
  },
  {
    title: "Dificuldades Comuns",
    icon: <Scale className="text-[#c5a059]" />,
    table: [
      { lvl: "Rotineiro", tn: "3", desc: "Praticamente automático." },
      { lvl: "Fácil", tn: "6", desc: "Desafio para um iniciante." },
      { lvl: "Médio", tn: "9", desc: "Padrão para um profissional." },
      { lvl: "Difícil", tn: "12", desc: "Exige talento ou sorte." },
      { lvl: "Muito Difícil", tn: "15", desc: "Apenas para os melhores." },
      { lvl: "Heroico", tn: "18+", desc: "Feito lendário." }
    ]
  },
  {
    title: "Graus de Sucesso",
    icon: <Crown className="text-white" />,
    content: "Não basta apenas acertar; o quão bem você acertou importa. O Grau de Sucesso é calculado pela diferença entre o seu resultado e o Número de Dificuldade (ND).",
    table: [
      { degree: "1 Grau", diff: "0 - 4", effect: "Sucesso padrão." },
      { degree: "2 Graus", diff: "5 - 9", effect: "Grande sucesso." },
      { degree: "3 Graus", diff: "10 - 14", effect: "Sucesso incrível." },
      { degree: "4 Graus", diff: "15+", effect: "Sucesso lendário." }
    ]
  },
  {
    title: "Intriga Social",
    icon: <HelpCircle className="text-purple-400" />,
    content: "As batalhas em Porto Real são feitas com palavras. O objetivo é reduzir a influência do oponente até que ele ceda à sua vontade.",
    bullets: [
      "Influência = Astúcia x 3.",
      "Defesa de Intriga = Astúcia + Vontade + Status.",
      "Técnicas: Pechinchar, Charme, Convicção, Incitar, Intimidar, Provocar e Seduzir."
    ]
  }
];

export default function RegrasPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-1.5 mb-6 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/20 text-[#c5a059] text-xs font-bold tracking-[0.2em] uppercase font-serif">
            <ScrollText size={16} className="mr-2" /> Codex de Leis
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">
            Regras <span className="text-[#c5a059]">Gerais</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed font-light">
            Guia de consulta rápida para os fundamentos do sistema Chronicle. Tudo o que você precisa para manter a narrativa fluindo.
          </p>
        </div>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {ruleSections.map((section, idx) => (
            <div key={idx} className="glass-card p-8 border-l-2 border-l-[#c5a059]/30 hover:border-l-[#c5a059] transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white/5 rounded-lg">
                  {section.icon}
                </div>
                <h2 className="text-2xl font-bold text-white uppercase tracking-tight">{section.title}</h2>
              </div>

              {section.content && (
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {section.content}
                </p>
              )}

              {section.tip && (
                <div className="mb-6 p-3 bg-[#c5a059]/5 border border-[#c5a059]/10 rounded text-xs text-[#c5a059] font-mono">
                  {section.tip}
                </div>
              )}

              {section.bullets && (
                <ul className="space-y-3 mb-6">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-sm text-gray-300 flex items-start gap-2">
                       <span className="text-[#c5a059] mt-1">•</span> {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="overflow-hidden rounded-lg border border-white/5">
                  <table className="w-full text-left text-xs bg-black/30">
                    <thead className="bg-white/5 text-[#c5a059] uppercase">
                      <tr>
                        {Object.keys(section.table[0]).map((key, kIdx) => (
                          <th key={kIdx} className="p-3 font-bold border-b border-white/5">
                            {key === 'lvl' ? 'Nível' : key === 'tn' ? 'Dificuldade' : key === 'desc' ? 'Descrição' : key === 'degree' ? 'Grau' : key === 'diff' ? 'Margem' : 'Efeito'}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="text-gray-400">
                      {section.table.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                          {Object.values(row).map((val, vIdx) => (
                            <td key={vIdx} className="p-3">{val}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Global Reminder */}
        <div className="mt-16 p-8 rounded-xl bg-gradient-to-r from-zinc-900 to-black border border-white/5 flex items-start gap-6">
          <Info className="text-blue-500 shrink-0" size={32} />
          <div>
            <h4 className="text-lg font-bold text-white mb-2">A Regra de Ouro</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Em caso de dúvida, o Mestre sempre tem a palavra final. As regras existem para apoiar a história, não para impedi-la. Se um teste for desnecessário para o drama, sinta-se à vontade para seguir com o que for mais narrativamente interessante.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a href="/" className="text-xs font-bold uppercase tracking-widest text-gray-600 hover:text-[#c5a059] transition-colors">
            ← Retornar à Fortaleza
          </a>
        </div>
      </div>
    </div>
  );
}

