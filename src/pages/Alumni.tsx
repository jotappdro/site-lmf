
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Linkedin } from 'lucide-react';
import geral from '@/content/geral.json';
import { equipeManual } from './Equipe';

interface Pessoa {
  nome: string;
  linkedin?: string;
}

// JEITO MANUAL: cole aqui dentro o bloco da pessoa nova, como antes. O site coloca em ordem alfabética.
// Para mudar alguém que já está no site, abra o arquivo da pessoa em src/content/alumni.
const alumniManual: Pessoa[] = [
  // {
  //   nome: "Nome da pessoa",
  //   linkedin: "https://www.linkedin.com/in/..."
  // },
];

// JEITO DO PAINEL: cada pessoa é um arquivo em src/content/alumni.
const doPainel = Object.values(
  import.meta.glob<Pessoa>('../content/alumni/*.json', { eager: true, import: 'default' })
);
const equipe: Pessoa[] = [
  ...Object.values(import.meta.glob<Pessoa>('../content/equipe/*.json', { eager: true, import: 'default' })),
  ...equipeManual(),
];

const chave = (texto?: string) => (texto ?? '').trim().toLowerCase().replace(/\/+$/, '');
const mesmaPessoa = (a: Pessoa, b: Pessoa) =>
  chave(a.nome) === chave(b.nome) || (!!chave(a.linkedin) && chave(a.linkedin) === chave(b.linkedin));

const cadastrados = [
  ...doPainel,
  ...alumniManual.filter((pessoa) => !doPainel.some((outra) => mesmaPessoa(pessoa, outra))),
];

// Quem está na equipe entra aqui sozinho, sem repetir quem já está cadastrado no Alumni.
const alumni = [
  ...cadastrados,
  ...equipe.filter((membro) => !cadastrados.some((pessoa) => mesmaPessoa(membro, pessoa))),
]
  // Quem está sem LinkedIn no Alumni usa o que está na Equipe.
  .map((pessoa) => ({
    ...pessoa,
    linkedin: pessoa.linkedin || equipe.find((membro) => mesmaPessoa(membro, pessoa))?.linkedin,
  }))
  .sort((a, b) => a.nome.localeCompare(b.nome));

const Alumni = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <PageHeader 
          title={geral.alumni.titulo}
          subtitle={geral.alumni.subtitulo}
        />
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {alumni.map((person, index) => (
                  <div key={index} className="bg-transparent p-4 flex items-center justify-between">
                    <h3 className="font-semibold text-financial-primary text-base whitespace-nowrap overflow-hidden text-ellipsis flex-1 mr-3">
                      {person.nome}
                    </h3>
                    {person.linkedin && (
                      <a 
                        href={person.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 transition-colors flex-shrink-0"
                        aria-label={`LinkedIn de ${person.nome}`}
                      >
                        <Linkedin size={18} />
                      </a>
                    )}
                  </div>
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

export default Alumni;
