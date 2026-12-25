
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Linkedin } from 'lucide-react';
import geral from '@/content/geral.json';

// Cada pessoa é um arquivo em src/content/alumni, editado pelo painel (.pages.yml).
const alumni = Object.values(
  import.meta.glob<{ nome: string; linkedin?: string }>('../content/alumni/*.json', {
    eager: true,
    import: 'default',
  })
).sort((a, b) => a.nome.localeCompare(b.nome));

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
