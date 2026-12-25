import { ArrowDown } from "lucide-react";
import conteudo from "@/content/inicio.json";

// O vídeo é opcional. Sem ele, ou para quem pediu menos movimento no aparelho, aparece a foto.
const { foto, video }: { foto: string; video?: string } = conteudo.topo;

const Hero = () => {

  return (
    <section
      id="home"
      className="h-screen lg:h-[115vh] relative overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("${foto}")`,
        }}
      />
      {video && (
        <video
          key={video}
          src={video}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover motion-reduce:hidden"
        />
      )}

      {/* FRASE — centralizada verticalmente, na parte direita */}
      <div className="absolute top-[140px] sm:top-1/2 right-4 sm:right-6 lg:right-[10%] z-30 flex items-start sm:items-center">
        <div className="flex flex-col items-center gap-6">
          <p className="max-w-[32rem] whitespace-pre-line text-center text-white text-xl sm:text-2xl font-bold leading-relaxed drop-shadow-lg">
            {conteudo.topo.frase}
          </p>

          {conteudo.inscricoes.abertas && (
            <a
              href={conteudo.inscricoes.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-primary text-primary-foreground font-bold text-sm sm:text-base rounded-md hover:bg-primary/90 transition-colors shadow-lg"
            >
              {conteudo.inscricoes.texto}
            </a>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-white/60" />
      </div>

      {/* Detalhe arredondado */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-white rounded-t-[40px] z-20" />
    </section>
  );
};

export default Hero;
