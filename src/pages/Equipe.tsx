import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin } from 'lucide-react';
import geral from '@/content/geral.json';

// JEITO MANUAL: cole o bloco da pessoa nova no grupo dela, como antes.
// Para mudar alguém que já está no site, abra o arquivo da pessoa em src/content/equipe.
const gestaoManual: MembroManual[] = [
  // {
  //   nome: "Nome da pessoa",
  //   cargo: "Cargo",
  //   foto: "/lovable-uploads/nome-da-foto.jpg",
  //   linkedin: "https://www.linkedin.com/in/..."
  // },
];

const associadosSeniorsManual: MembroManual[] = [
];

const associadosJuniorsManual: MembroManual[] = [
];

// Usado também na página Alumni, onde a equipe aparece sozinha.
export const equipeManual = () => [...gestaoManual, ...associadosSeniorsManual, ...associadosJuniorsManual];

interface MembroManual {
  nome: string;
  cargo: string;
  foto: string;
  linkedin?: string;
}

interface Membro {
  nome: string;
  cargo: string;
  grupo: string;
  ordem?: number;
  foto: string;
  linkedin?: string;
}

// JEITO DO PAINEL: cada pessoa é um arquivo em src/content/equipe.
const membros = Object.values(
  import.meta.glob<Membro>('../content/equipe/*.json', { eager: true, import: 'default' })
);

const Equipe = () => {
  const doGrupo = (grupo: string) =>
    membros
      .filter((m) => m.grupo === grupo)
      .sort((a, b) => (a.ordem ?? 99) - (b.ordem ?? 99) || a.nome.localeCompare(b.nome));
  const gestao = [...doGrupo('Gestão'), ...gestaoManual];
  const associadosSeniors = [...doGrupo('Associados Sêniors'), ...associadosSeniorsManual];
  const associadosJuniors = [...doGrupo('Associados Júniors'), ...associadosJuniorsManual];

  const MembroCard = ({ membro }: { membro: MembroManual }) => (
    <Card className="border-0 shadow-none hover-scale text-center bg-transparent">
      <CardContent className="p-4">
        <div className="mb-6">
          <img 
            src={membro.foto} 
            alt={membro.nome}
            className="w-64 h-64 rounded-full mx-auto object-cover object-center mb-4"
          />
          <h3 className="text-xl font-semibold text-financial-primary mb-2">
            {membro.nome}
          </h3>
          <p className="text-financial-accent font-medium mb-3">
            {membro.cargo}
          </p>
          {membro.linkedin && (
            <a
              href={membro.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-8 h-8 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              aria-label={`LinkedIn de ${membro.nome}`}
            >
              <Linkedin className="w-4 h-4 text-white" />
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen font-lato">
      <Header />
      <main className="pt-20">
        <PageHeader 
          title={geral.equipe.titulo}
          subtitle={geral.equipe.subtitulo}
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              {/* Gestão */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-financial-primary mb-8 text-center">
                  Gestão
                </h2>
                <div className="grid md:grid-cols-2 gap-4 justify-items-center max-w-3xl mx-auto">
                  {gestao.map((membro, index) => (
                    <MembroCard key={index} membro={membro} />
                  ))}
                </div>
              </div>

              {/* Associados Sêniors */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-financial-primary mb-8 text-center">
                  Associados Sêniors
                </h2>
                <div className="grid md:grid-cols-3 gap-8 justify-items-center">
                  {associadosSeniors.map((membro, index) => (
                    <MembroCard key={index} membro={membro} />
                  ))}
                </div>
              </div>

              {/* Associados Júniors */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-financial-primary mb-8 text-center">
                  Associados Júniors
                </h2>
                <div className="grid md:grid-cols-3 gap-8 justify-items-center">
                  {associadosJuniors.map((membro, index) => (
                    <MembroCard key={index} membro={membro} />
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

export default Equipe;
