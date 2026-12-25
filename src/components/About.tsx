import { useEffect, useRef, useState } from 'react';
import conteudo from '@/content/inicio.json';
import { TextoComDestaque } from '@/lib/conteudo';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Calculate years since foundation (15/09/2015)
  const calculateYearsSinceFoundation = () => {
    const foundationDate = new Date('2015-09-15');
    const currentDate = new Date();
    const diffTime = currentDate.getTime() - foundationDate.getTime();
    const diffYears = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 365.25));
    return diffYears;
  };

  const carouselSlides = [
    { title: 'NOSSA MISSÃO', texto: conteudo.missao },
    { title: 'NOSSA VISÃO', texto: conteudo.visao },
    { title: 'NOSSOS VALORES', valores: conteudo.valores ?? [] }
  ];
  
  const nextSlide = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 200);
  };

  const prevSlide = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 200);
  };

  const goToSlide = (index: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 200);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [carouselSlides.length]);

  const useCountAnimation = (endValue: number, duration: number = 2000) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) return;

      let startTime: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * endValue));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }, [isVisible, endValue, duration]);

    return count;
  };

  const animatedYears = useCountAnimation(calculateYearsSinceFoundation(), 1500);
  const animatedAlumni = useCountAnimation(conteudo.numeros.ex_associados, 1700);
  const animatedCompanies = useCountAnimation(conteudo.numeros.gestoras, 1900);

  const currentSlideData = carouselSlides[currentSlide];

  return (
    <section id="about" className="py-8 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Seção Sobre */}
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-20 text-center lg:text-left">
            {/* Logo da LMF */}
            <div className="flex-shrink-0">
              <img 
                src={`${import.meta.env.BASE_URL}lovable-uploads/f8313e8f-efbf-4ebe-bfcc-36121516eaf8.png`}
                alt="LMF PUC-Rio Logo" 
                className="w-80 lg:w-96 h-auto"
              />
            </div>
            
            {/* Conteúdo de texto */}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-primary mb-4 tracking-wide">
                {conteudo.sobre.titulo}
              </h3>
              {(conteudo.sobre.paragrafos ?? []).map((paragrafo, i, todos) => (
                <p
                  key={i}
                  className={`text-gray-600 text-lg leading-relaxed text-justify${i < todos.length - 1 ? ' mb-4' : ''}`}
                >
                  <TextoComDestaque texto={paragrafo} />
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div ref={sectionRef} className="mb-0 relative">
        <div className="relative w-full overflow-hidden">
          <div className="grid md:grid-cols-2 min-h-[700px] md:min-h-[600px] transition-all duration-500 ease-in-out">
            
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url(${import.meta.env.BASE_URL}lovable-uploads/d4bc2e8f-7a42-46b3-b71e-0fa3a29e1841.png)`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/90 to-black" />
            
            {/* Coluna Esquerda - Conteúdo Dinâmico */}
            <div className={`relative z-10 p-8 lg:p-12 flex flex-col justify-center h-full transition-all duration-500 ease-in-out ${isTransitioning ? 'opacity-0 transform translate-x-4' : 'opacity-100 transform translate-x-0'}`}>
                <div className="space-y-8">
                   <div>
                      <div className="text-5xl lg:text-6xl font-black text-white mb-2">
                        Há {animatedYears} anos
                      </div>
                      <p className="text-gray-300 text-sm uppercase tracking-wide">
                        construindo parcerias com o mercado financeiro
                      </p>
                    </div>
                    <div>
                      <div className="text-5xl lg:text-6xl font-black text-white mb-2">
                        +{animatedAlumni}
                      </div>
                      <p className="text-gray-300 text-sm uppercase tracking-wide">
                        ex-associados formam nossa Rede Alumni
                      </p>
                    </div>
                    <div>
                      <div className="text-5xl lg:text-6xl font-black text-white mb-2">
                        +{animatedCompanies}
                      </div>
                      <p className="text-gray-300 text-sm uppercase tracking-wide">
                        gestoras e bancos contam com a representatividade da LMF PUC-Rio
                      </p>
                    </div>
                </div>
            </div>

            {/* Coluna Direita - Conteúdo Dinâmico */}
            <div className={`relative z-10 p-8 lg:p-12 lg:pr-20 flex flex-col justify-center transition-all duration-500 ease-in-out ${isTransitioning ? 'opacity-0 transform -translate-x-4' : 'opacity-100 transform translate-x-0'}`}>
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                {currentSlideData.title}
              </h3>
              
              {currentSlideData.texto && (
                <p className="text-white text-lg leading-relaxed text-justify">
                  {currentSlideData.texto}
                </p>
              )}
              
              {currentSlideData.valores && (
                <div className="flex flex-col items-center space-y-4">
                  {currentSlideData.valores.map((value, index) => (
                    <div key={index} className="text-white text-lg font-medium text-center">
                      {value}
                    </div>
                  ))}
                </div>
              )}
            </div>
            
          </div>
          
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
            {carouselSlides.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-white' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
