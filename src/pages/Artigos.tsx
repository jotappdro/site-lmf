import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, User, Calendar } from 'lucide-react';
import geral from '@/content/geral.json';

interface ArtigoManual {
  id?: number;
  titulo: string;
  autor: string;
  data: string;
  capa: string;
  pdfUrl: string;
}

// JEITO MANUAL: cole aqui dentro o bloco do artigo novo, como antes. A data é a que vai aparecer no site.
// Para mudar um artigo que já existe, abra o arquivo dele em src/content/artigos.
const artigosManuais: ArtigoManual[] = [
  // {
  //   id: 18,
  //   titulo: "Título do artigo",
  //   autor: "Nome do autor",
  //   data: "2027-01-15",
  //   capa: "/lovable-uploads/nome-da-capa.png",
  //   pdfUrl: "/pdfs/nome-do-artigo.pdf"
  // },
];

interface Artigo {
  titulo: string;
  autor: string;
  data: string;
  capa: string;
  pdf: string;
}

// JEITO DO PAINEL: cada artigo é um arquivo em src/content/artigos.
const arquivos = import.meta.glob<Artigo>('../content/artigos/*.json', {
  eager: true,
  import: 'default',
});
const artigos = [
  ...artigosManuais.map(({ pdfUrl, ...artigo }, i) => ({ ...artigo, id: `manual-${i}`, pdf: pdfUrl })),
  ...Object.entries(arquivos).map(([arquivo, artigo]) => ({ id: arquivo, ...artigo })),
];

const Artigos = () => {
  // Sort articles by date (most recent first)
  const artigosOrdenados = [...artigos].sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      // Sem isto, o horário do Brasil mostra o dia anterior ao cadastrado.
      timeZone: 'UTC'
    });
  };

  const handleCardClick = (pdfUrl: string) => {
    window.open(pdfUrl, '_blank');
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <PageHeader 
          title={geral.artigos.titulo}
          subtitle={geral.artigos.subtitulo}
        />
        
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {artigosOrdenados.map((artigo) => (
                  <Card 
                    key={artigo.id}
                    className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden"
                    onClick={() => handleCardClick(artigo.pdf)}
                  >
                    <div className="relative">
                      <img 
                        src={artigo.capa} 
                        alt={artigo.titulo}
                        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-background/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                    
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                        {artigo.titulo}
                      </h3>
                      
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{artigo.autor}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(artigo.data)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Artigos;
