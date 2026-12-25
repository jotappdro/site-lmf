import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import conteudo from '@/content/inicio.json';

const BlogCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const blogPosts = conteudo.atividades ?? [];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % blogPosts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + blogPosts.length) % blogPosts.length);
  };

  const getVisiblePosts = () => {
    const posts = [];
    for (let i = 0; i < Math.min(2, blogPosts.length); i++) {
      const index = (currentSlide + i) % blogPosts.length;
      posts.push(blogPosts[index]);
    }
    return posts;
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-900">
              Principais Atividades
            </h2>
          </div>

          {/* Carousel Container */}
          <div className="relative">
            {/* Cards Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {getVisiblePosts().map((post, index) => (
                <div key={`${post.titulo}-${index}`} className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  {/* Image */}
                  <div className="w-full h-[450px] overflow-hidden bg-gray-200">
                    <img 
                      src={post.foto} 
                      alt={post.titulo}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onLoad={(e) => {
                        e.currentTarget.style.opacity = '1';
                      }}
                      style={{ opacity: '0', transition: 'opacity 0.3s ease-in-out' }}
                    />
                  </div>
                  
                  {/* Overlay with content - appears on hover */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6 text-white">
                      <h3 className="text-xl font-semibold mb-3">
                        {post.titulo}
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-200 text-justify">
                        {post.descricao}
                      </p>
                    </div>
                  </div>
                  
                  {/* Title always visible at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 group-hover:opacity-0 transition-opacity duration-300">
                    <h3 className="text-white font-semibold text-lg">
                      {post.titulo}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows - Centered below */}
            <div className="flex justify-center items-center gap-4">
              <button
                onClick={prevSlide}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
              >
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>

              <button
                onClick={nextSlide}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
              >
                <ChevronRight className="w-6 h-6 text-gray-600" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BlogCarousel;
