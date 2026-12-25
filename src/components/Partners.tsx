import conteudo from '@/content/inicio.json';

const Partners = () => {
  const partners = conteudo.parceiros ?? [];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-semibold text-financial-primary mb-8">
              Parceiros
            </h3>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <div key={index} className="flex items-center justify-center h-24 hover-scale">
                <img 
                  src={partner.logo}
                  alt={partner.nome}
                  className={partner.logo_comprido ? "h-8 max-w-full object-contain" : "h-12 max-w-full object-contain"}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;