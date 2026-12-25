
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import conteudo from '@/content/lmf-journal.json';

const LMFJournal = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h1 className="text-4xl font-bold text-financial-primary mb-4">
                  {conteudo.titulo}
                </h1>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                  {conteudo.subtitulo}
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Coluna Esquerda - Imagem */}
                <div className="order-2 lg:order-1">
                  <div className="w-full">
                    <img
                      src={conteudo.imagem}
                      alt="LMF Journal"
                      className="w-full h-auto rounded-lg shadow-lg"
                    />
                  </div>
                </div>

                {/* Coluna Direita - Texto e Botão */}
                <div className="order-1 lg:order-2">
                  <div className="text-gray-700 text-lg leading-relaxed mb-8">
                    {(conteudo.paragrafos ?? []).map((paragrafo, i, todos) => (
                      <p key={i} className={i === todos.length - 1 ? 'mb-6' : 'mb-4'}>
                        {paragrafo}
                      </p>
                    ))}
                  </div>

                  {/* Botão Centralizado */}
                  <div className="flex justify-center">
                    <Button 
                      size="lg"
                      className="bg-financial-primary hover:bg-financial-primary/90"
                      onClick={() => window.open(conteudo.link, '_blank')}
                    >
                      {conteudo.botao}
                    </Button>
                  </div>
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

export default LMFJournal;
