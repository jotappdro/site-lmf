
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import conteudo from '@/content/smf.json';
import { TextoComDestaque } from '@/lib/conteudo';

const SMF = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <PageHeader 
          title={conteudo.titulo}
          subtitle={conteudo.subtitulo}
        />
        <section className="py-16   bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              {/* Logo da edição */}
              <div className="mb-10">
                <img 
                  src={conteudo.logo}
                  alt="Logo da SMF"
                  className="mx-auto block w-full max-w-md h-auto"
                />
              </div>

              {/* Texto descritivo */}
              <div className="mb-12">
                <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto text-justify">
                  <TextoComDestaque texto={conteudo.descricao} />
                </p>
              </div>

             {/* Patrocinadores */}
<div className="flex flex-col items-center justify-center py-8">
  <h3 className="text-2xl font-semibold text-financial-primary mb-12">Patrocinadores</h3>

  <div className="flex-grow flex items-center mb-12">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 justify-center">
      {(conteudo.patrocinadores ?? []).map((p, i) => (
        <div key={i} className="flex items-center justify-center h-24">
          <img
            src={p.logo}
            alt={p.nome}
            className="object-contain"
            style={{ height: `${p.altura ?? 70}px`, width: 'auto' }}
          />
        </div>
      ))}
    </div>
  </div>
</div>


              {/* Lista de Painéis para Inscrição */}
              <div className="mb-20">
                <h3 className="text-2xl font-semibold text-financial-primary mb-8">{conteudo.programacao.titulo}</h3>
                
                {/* Caixa de inscrição */}
                {conteudo.inscricoes.abertas && (
                <div className="max-w-4xl mx-auto mb-10">
                  <div className="bg-primary rounded-xl p-6 md:p-8 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-center md:text-left">
                    <div>
                      <p className="text-white text-lg font-semibold mb-1">
                        {conteudo.inscricoes.titulo}
                      </p>
                      <p className="text-white/80 text-sm">
                        {conteudo.inscricoes.texto}
                     </p>
                   </div>
                    <a
                      href={conteudo.inscricoes.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap"
                    >
                      Inscreva-se
                    </a>
                  </div>
                </div>
                )}

                <div className="max-w-4xl mx-auto space-y-8">
                  {(conteudo.programacao.dias ?? []).map((dia, i) => (
                    <div key={i}>
                      <h4 className="text-[1.375rem] font-semibold text-financial-primary mb-4">{dia.dia}</h4>
                      <div className="space-y-4">
                        {(dia.paineis ?? []).map((painel, j) => (
                          <div
                            key={j}
                            className="flex flex-col md:flex-row md:items-center items-start gap-4 md:gap-6 p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                          >
                            <div className="text-lg font-medium text-primary mb-2 md:mb-0 md:min-w-[60px] text-center">
                              {painel.horario}
                              <div className="block md:hidden h-0.5 bg-primary mt-1 w-full rounded-full"></div>
                            </div>
                            <div className="hidden md:block w-1 bg-primary rounded-full self-stretch"></div>
                            <div className="flex-1">
                              <h5 className="text-lg font-semibold text-primary mb-2">{painel.titulo}</h5>
                              {(painel.participantes ?? []).map((participante, k) => (
                                <p key={k} className={`text-gray-600 ${k === 0 ? 'mb-4 md:mb-1' : 'mb-1'}`}>{participante}</p>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline das Edições Anteriores */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-financial-primary mb-12 text-center">Edições Anteriores</h3>
              
              <div className="relative">
                {/* Linha vertical */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-financial-accent"></div>
                
                <div className="space-y-8">
                  {(conteudo.edicoes ?? []).map((item, index) => (
                    <div key={index} className="relative flex items-start">
                      {/* Marcador circular */}
                      <div className="relative z-10 w-8 h-8 bg-financial-accent rounded-full border-4 border-white shadow-lg flex-shrink-0 mt-1"></div>
                      
                      {/* Conteúdo */}
                      <div className="ml-8 pb-8">
                        <div className="bg-transparent p-6">
                          <h4 className="text-xl font-semibold text-financial-primary mb-3">
                            {item.edicao}
                          </h4>
                          <p className="text-gray-600 leading-relaxed mb-2">
                            {item.paineis}
                          </p>
                          <p className="text-gray-600 leading-relaxed">
                            {item.patrocinio}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SMF;
