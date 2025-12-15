import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, CheckCircle, Star, Heart, ShieldCheck, MapPin, X, ArrowRight, Clock, Smile, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageItem, FeatureItem } from './types';

// --- Configuration & Data ---

const WHATSAPP_LINK = "https://api.whatsapp.com/send/?phone=5511954697362&text=Ol%C3%A1%21+Gostaria+de+agendar+uma+avalia%C3%A7%C3%A3o&type=phone_number&app_absent=0&utm_source=ig";
const INSTAGRAM_LINK = "https://www.instagram.com/dra.ayanebasilio/";
const FACEBOOK_LINK = "https://www.facebook.com/ayane.basilio/?_rdr";

const EXPERT_IMAGES = {
  hero: "https://i.imgur.com/ms3hwRU.png",
  about: "https://i.imgur.com/TviVyZ1.jpeg", // Updated image
};

// Gallery of Results
const RESULTS_GALLERY: ImageItem[] = [
  { id: 1, src: "https://i.imgur.com/IClBARW.png", alt: "Resultado de tratamento dentário 1" },
  { id: 2, src: "https://i.imgur.com/d603vVk.png", alt: "Resultado de tratamento dentário 2" },
  { id: 3, src: "https://i.imgur.com/FTvQMrH.png", alt: "Resultado de tratamento dentário 3" },
  { id: 4, src: "https://i.imgur.com/nPeCnnx.png", alt: "Resultado de tratamento dentário 4" },
  { id: 5, src: "https://i.imgur.com/GzZEULm.png", alt: "Resultado de tratamento dentário 5" },
  { id: 6, src: "https://i.imgur.com/WZOhUh6.png", alt: "Resultado de tratamento dentário 6" },
  { id: 7, src: "https://i.imgur.com/K6HI48C.png", alt: "Resultado de tratamento dentário 7" },
  { id: 8, src: "https://i.imgur.com/14bQZsz.png", alt: "Resultado de tratamento dentário 8" },
];

// Extra images for the "More Proof" slider
const LIFESTYLE_GALLERY: ImageItem[] = [
  { id: 101, src: "https://i.imgur.com/RxudKn0.png", alt: "Dra Ayane atendimento" },
  { id: 102, src: "https://i.imgur.com/0KJPPR9.png", alt: "Detalhes do consultório" },
  { id: 103, src: "https://i.imgur.com/FYkkiWW.png", alt: "Paciente sorrindo" },
  { id: 104, src: "https://i.imgur.com/WeImv8j.png", alt: "Procedimento" },
  { id: 105, src: "https://i.imgur.com/EJido1n.png", alt: "Sorriso" },
  { id: 106, src: "https://i.imgur.com/AjjIT9H.png", alt: "Dra Ayane Bastidores" },
];

const FEATURES: FeatureItem[] = [
  { 
    title: "Avaliação Honesta", 
    description: "Sem tratamentos desnecessários. Eu te falo exatamente o que você precisa.",
    icon: ShieldCheck
  },
  { 
    title: "Mão Leve e Sem Dor", 
    description: "Técnicas modernas para que você se sinta confortável na cadeira.",
    icon: Heart
  },
  { 
    title: "Atendimento Humanizado", 
    description: "Aqui você não é um número. Eu ouço sua história e seus medos.",
    icon: Smile
  },
  { 
    title: "Ambiente Acolhedor", 
    description: "Um espaço pensado para diminuir sua ansiedade.",
    icon: Star
  },
];

// --- Components ---

const CTAButton: React.FC<{ 
  text: string; 
  subtext?: string; 
  className?: string; 
  variant?: 'primary' | 'outline' 
}> = ({ text, subtext, className = "", variant = 'primary' }) => {
  const baseClasses = "flex flex-col items-center justify-center w-full max-w-sm mx-auto px-8 py-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg group";
  
  const variantClasses = variant === 'primary' 
    ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/30"
    : "bg-white text-emerald-700 border-2 border-emerald-600 hover:bg-emerald-50";

  return (
    <a 
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      <div className="flex items-center gap-2 font-bold text-lg md:text-xl">
        <MessageCircle className="w-6 h-6" />
        {text}
      </div>
      {subtext && (
        <span className={`text-xs mt-1 font-medium opacity-90 ${variant === 'primary' ? 'text-emerald-100' : 'text-emerald-600'}`}>
          {subtext}
        </span>
      )}
    </a>
  );
};

const Lightbox: React.FC<{ 
  isOpen: boolean; 
  imageSrc: string | null; 
  onClose: () => void 
}> = ({ isOpen, imageSrc, onClose }) => {
  if (!isOpen || !imageSrc) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
      >
        <X size={32} />
      </button>
      <img 
        src={imageSrc} 
        alt="Visualização em tela cheia" 
        className="max-h-[85vh] max-w-full rounded-lg shadow-2xl object-contain"
        onClick={(e) => e.stopPropagation()} 
      />
    </div>
  );
};

const SectionHeader: React.FC<{ title: string; subtitle?: string; centered?: boolean }> = ({ title, subtitle, centered = true }) => (
  <div className={`mb-10 ${centered ? 'text-center' : 'text-left'} max-w-2xl mx-auto`}>
    <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3 leading-tight">
      {title}
    </h2>
    {subtitle && (
      <div className="w-16 h-1 bg-emerald-500 mx-auto rounded-full mb-4"></div>
    )}
  </div>
);

// --- Main App ---

const App: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  // Ref for horizontal scrolling
  const lifestyleRef = useRef<HTMLDivElement>(null);

  const openLightbox = (src: string) => {
    setSelectedImage(src);
    setLightboxOpen(true);
  };

  const scrollGallery = (direction: 'left' | 'right') => {
    if (lifestyleRef.current) {
      const scrollAmount = 320; // Width of one card roughly
      lifestyleRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Prevent scroll when lightbox is open
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [lightboxOpen]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-6 pb-16 md:pt-12 md:pb-24 overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-emerald-50 rounded-full blur-3xl opacity-60 z-0"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-blue-50 rounded-full blur-3xl opacity-60 z-0"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            
            {/* Image (Mobile First: Shows first on generic stack, but using Order to control) */}
            <div className="w-full md:w-1/2 flex justify-center order-1 md:order-2">
              <div className="relative w-72 h-72 md:w-[450px] md:h-[550px]">
                {/* Decorative blob behind image */}
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-100 rounded-[2rem] rotate-3 transform translate-y-2 translate-x-2"></div>
                <img 
                  src={EXPERT_IMAGES.hero} 
                  alt="Dra. Ayane Basilio" 
                  className="relative w-full h-full object-cover rounded-[2rem] shadow-xl border-4 border-white"
                />
                
                {/* Floating Badge */}
                <div className="absolute -bottom-4 -left-2 bg-white p-3 rounded-xl shadow-lg flex items-center gap-3 border border-slate-100 animate-in slide-in-from-bottom-4 duration-1000">
                  <div className="bg-emerald-100 p-2 rounded-full text-emerald-600">
                    <Star size={20} fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Satisfação</p>
                    <p className="text-sm font-bold text-slate-800">5 Estrelas</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="w-full md:w-1/2 text-center md:text-left order-2 md:order-1 mt-6 md:mt-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-semibold text-emerald-700 tracking-wide uppercase mb-6 shadow-sm">
                <MapPin size={12} /> Rua Iososuke Okaue, 764 - Zona Leste
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-[1.1] mb-6">
                Eu sou <span className="text-emerald-600">Ayane Basilio</span>, sua nova dentista.
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-xl mx-auto md:mx-0">
                Resgato sua autoestima com sorrisos reais. Tratamento sem dor, sem julgamentos e com a atenção que você merece.
              </p>
              
              <div className="flex flex-col gap-3">
                <CTAButton 
                  text="Agendar Primeira Consulta Gratuita" 
                  subtext="Resposta rápida • Sem compromisso" 
                />
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 2. QUEM SOU EU (Authority) */}
      <section className="py-16 md:py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            
            <div className="w-full md:w-1/2 relative">
               <div className="absolute inset-0 bg-emerald-600/5 rounded-2xl transform rotate-3"></div>
               <img 
                 src={EXPERT_IMAGES.about} 
                 alt="Dra. Ayane sorrindo" 
                 className="relative rounded-2xl shadow-lg w-full aspect-[4/5] object-cover"
               />
            </div>

            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Mais que uma dentista, uma parceira do seu sorriso.
              </h2>
              <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                <p>
                  Olá! Sei que ir ao dentista pode causar ansiedade em muita gente. Por isso, meu propósito não é apenas tratar dentes, mas cuidar de <strong>pessoas</strong>.
                </p>
                <p>
                  Na minha cadeira, você não encontrará julgamentos sobre o estado atual do seu sorriso. Encontrará acolhimento e soluções.
                </p>
              </div>

              <ul className="mt-8 space-y-3">
                {[
                  "Atendimento detalhado e sem pressa",
                  "Explicação clara de cada procedimento",
                  "Foco total no seu conforto"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-800 font-medium">
                    <CheckCircle className="text-emerald-500 shrink-0" size={20} />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                 <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" className="text-emerald-600 font-semibold hover:underline inline-flex items-center gap-1">
                   Me acompanhe no Instagram <ArrowRight size={16} />
                 </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. RESULTADOS REAIS (Gallery) */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <SectionHeader 
            title="Resultados que transformam vidas" 
            subtitle="line"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {RESULTS_GALLERY.map((img) => (
              <div 
                key={img.id} 
                className="group relative cursor-zoom-in overflow-hidden rounded-xl aspect-square shadow-md bg-white"
                onClick={() => openLightbox(img.src)}
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white text-xs font-bold uppercase tracking-widest border border-white/50 px-2 py-1 rounded">Ver</p>
                </div>
              </div>
            ))}
          </div>
          
          <p className="text-center text-xs text-slate-400 mt-6 italic">
            *Resultados podem variar de pessoa para pessoa. As imagens são de pacientes reais tratados por mim.
          </p>
        </div>
      </section>

      {/* 4. POR QUE CONFIAR (Features) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader title="Por que cuidar do sorriso comigo?" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA INTERMEDIÁRIO */}
      <section className="py-16 bg-slate-900 text-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ainda com dúvida ou medo?
          </h2>
          <p className="text-slate-300 mb-8 text-lg">
            A primeira conversa é gratuita exatamente para isso: para que você me conheça e tire suas dúvidas sem pressão.
          </p>
          <CTAButton 
            text="Agendar Avaliação Gratuita" 
            className="w-full sm:w-auto"
            variant="primary"
          />
        </div>
      </section>

      {/* 6. COMO FUNCIONA */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <SectionHeader title="Sua primeira consulta é simples" />
          
          <div className="flex flex-col md:flex-row justify-center items-start md:items-stretch gap-8 max-w-5xl mx-auto">
            
            {/* Step 1 */}
            <div className="flex-1 bg-white p-8 rounded-2xl shadow-sm border-l-4 border-emerald-500 w-full relative">
              <span className="absolute -top-4 -right-4 w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold shadow-lg">1</span>
              <div className="mb-4 text-emerald-600">
                <MessageCircle size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Toque no Botão</h3>
              <p className="text-slate-600 text-sm">Clique no botão do WhatsApp aqui na página para iniciar a conversa.</p>
            </div>

            {/* Step 2 */}
            <div className="flex-1 bg-white p-8 rounded-2xl shadow-sm border-l-4 border-emerald-500 w-full relative">
              <span className="absolute -top-4 -right-4 w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold shadow-lg">2</span>
              <div className="mb-4 text-emerald-600">
                <Clock size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Agendamento</h3>
              <p className="text-slate-600 text-sm">Minha equipe ou eu vamos encontrar o melhor horário para você.</p>
            </div>

            {/* Step 3 */}
            <div className="flex-1 bg-white p-8 rounded-2xl shadow-sm border-l-4 border-emerald-500 w-full relative">
              <span className="absolute -top-4 -right-4 w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold shadow-lg">3</span>
              <div className="mb-4 text-emerald-600">
                <Smile size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Avaliação Gratuita</h3>
              <p className="text-slate-600 text-sm">Você vem ao consultório, eu avalio seu caso e montamos um plano ideal.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 7. MAIS PROVAS (Lifestyle Gallery) */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4 mb-8">
           <SectionHeader title="Bastidores e Estrutura" subtitle="line" />
        </div>
        
        <div className="relative group max-w-6xl mx-auto">
          {/* Left Arrow */}
          <button 
            onClick={() => scrollGallery('left')}
            className="flex absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-slate-800 p-2 md:p-3 rounded-full shadow-lg backdrop-blur-sm transition-all border border-slate-100"
            aria-label="Anterior"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Right Arrow */}
          <button 
            onClick={() => scrollGallery('right')}
            className="flex absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-slate-800 p-2 md:p-3 rounded-full shadow-lg backdrop-blur-sm transition-all border border-slate-100"
            aria-label="Próximo"
          >
            <ChevronRight size={24} />
          </button>

          {/* Horizontal scroll slider */}
          <div 
            ref={lifestyleRef}
            className="flex overflow-x-auto gap-4 px-4 pb-8 hide-scrollbar scroll-smooth"
          >
            {LIFESTYLE_GALLERY.map((img) => (
               <div 
                 key={img.id} 
                 className="min-w-[280px] md:min-w-[320px] h-[350px] rounded-2xl overflow-hidden shadow-lg relative flex-shrink-0 cursor-pointer group/card"
                 onClick={() => openLightbox(img.src)}
               >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12">
                     <p className="text-white font-medium text-sm">{img.alt}</p>
                  </div>
               </div>
            ))}
          </div>
          
          {/* Mobile swipe hint */}
          <p className="text-center md:hidden text-slate-400 text-xs mt-2 flex items-center justify-center gap-1">
            <ArrowRight size={12} className="rotate-180" /> Deslize ou use as setas <ArrowRight size={12} />
          </p>
        </div>
      </section>

      {/* 8. CTA FINAL */}
      <section className="py-20 bg-emerald-50 relative">
         <div className="container mx-auto px-4 text-center max-w-2xl">
           <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
             Vamos cuidar desse sorriso?
           </h2>
           <p className="text-slate-600 text-lg mb-10">
             Não deixe para depois. A primeira consulta é 100% gratuita e sem compromisso.
           </p>
           <CTAButton 
              text="Quero Agendar Agora" 
              subtext="Vagas limitadas para esta semana" 
           />
         </div>
      </section>

      {/* 9. RODAPÉ */}
      <footer className="bg-white border-t border-slate-100 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h3 className="font-bold text-xl text-slate-900">Dra. Ayane Basilio</h3>
            <p className="text-slate-500">Cirurgiã Dentista • CRO-SP 169559</p>
            <p className="text-slate-500 text-sm mt-1">Rua Iososuke Okaue, 764 - Em frente à Igreja Lírio - Zona Leste - SP</p>
          </div>

          <div className="flex items-center gap-6">
            <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-600 transition-colors">
              Instagram
            </a>
            <a href={FACEBOOK_LINK} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
              Facebook
            </a>
          </div>

        </div>
        <div className="mt-8 text-center text-xs text-slate-300">
           © {new Date().getFullYear()} Dra. Ayane Basilio. Todos os direitos reservados.
        </div>
      </footer>

      {/* Lightbox Modal */}
      <Lightbox 
        isOpen={lightboxOpen} 
        imageSrc={selectedImage} 
        onClose={() => setLightboxOpen(false)} 
      />

      {/* Floating Sticky CTA for Mobile (only appears on scroll ideally, but keeping simple here) */}
      <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden">
        <a 
          href={WHATSAPP_LINK}
          className="flex items-center justify-center gap-2 w-full bg-emerald-600 text-white font-bold py-4 rounded-full shadow-2xl border-2 border-white/20"
        >
          <MessageCircle size={20} /> Agendar no WhatsApp
        </a>
      </div>

    </div>
  );
};

export default App;