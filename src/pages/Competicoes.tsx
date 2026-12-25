import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import conteudo from '@/content/competicoes.json';

const Competicoes = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <PageHeader 
          title={conteudo.titulo}
          subtitle={conteudo.subtitulo}
        />
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="mb-16">
                <h3 className="text-2xl font-semibold text-financial-primary mb-8 text-center">
                  {conteudo.lista_titulo}
                </h3>
                <div className="space-y-8">
                  {(conteudo.lista ?? []).map((comp, index) => (
                    <Card key={index} className="border-0 shadow-lg hover-scale overflow-hidden">
                      <CardContent className="p-0">
                        <div className="flex flex-col lg:flex-row">
                          {/* Image */}
                          <div className="lg:w-1/2">
                            <img 
                              src={comp.foto}
                              alt={comp.nome}
                              className="w-full h-auto sm:h-96 object-cover sm:object-cover"
                              style={{ objectPosition: `center ${comp.enquadramento ?? 50}%` }}
                            />
                          </div>
                          
                          {/* Content */}
                          <div className="lg:w-1/2 p-6 flex flex-col justify-center">
                            <div className="mb-4">
                              <div>
                                <h4 className="font-semibold text-financial-primary text-lg mb-2">{comp.nome}</h4>
                                <span className="text-sm text-financial-accent">{comp.resultado}</span>
                              </div>
                            </div>
                            <p className="text-gray-600 mb-4 leading-relaxed text-justify">{comp.descricao}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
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

export default Competicoes;
