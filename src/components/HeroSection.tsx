
import { ArrowRight } from 'lucide-react';
import { useEffect, useMemo, useState, memo } from 'react';

const FULL_TEXT = `A Master's in Computer Science from UNC Charlotte, backed by hands-on experience turning ambitious AI ideas into production-grade systems — from RAG pipelines and LLM-powered assistants to agentic voice applications and cloud-native data infrastructure. I don't just write the code; I own the problem end-to-end and see it through to a shipped product. Currently applying that at the intersection of AI and financial services, where the stakes are real and the problems are hard.`;

// Isolated component — only this re-renders during typing, nothing else
const TypingParagraph = memo(() => {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setDisplayed(FULL_TEXT.slice(0, i));
        if (i >= FULL_TEXT.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, 55);
    }, 800);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, []);

  return (
    <p className="text-gray-300 text-lg md:text-xl max-w-4xl mx-auto mb-12 leading-relaxed animate-fade-in min-h-[8rem]">
      {displayed}
      {!done && (
        <span className="inline-block w-[2px] h-[1.1em] bg-blue-400 ml-[1px] align-middle animate-pulse" />
      )}
    </p>
  );
});

const HeroSection = () => {
  // Memoized so Math.random() only runs once
  const dots = useMemo(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${7 + Math.random() * 4}s`,
    })),
  []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background dots */}
      <div className="absolute inset-0 opacity-20">
        {dots.map((dot) => (
          <div
            key={dot.id}
            className="absolute w-1 h-1 bg-blue-400 rounded-full animate-float"
            style={{
              left: dot.left,
              top: dot.top,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <div className="mb-8">
          <p className="text-gray-300 text-lg mb-4 animate-fade-in">
            Hi, I'm <span className="text-blue-400 font-semibold">Atharva Bapat!</span>
          </p>
          
          {/* Progress bar */}
          <div className="flex justify-center mb-8">
            <div className="w-32 h-1 bg-gray-700 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight animate-fade-in">
          Engineering Intelligent Systems
          <br />
          That Solve{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 animate-glow">
            Real Problems
          </span>
        </h1>

        <TypingParagraph />

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in">
          <button
            onClick={() => scrollToSection('about')}
            className="bg-blue-600/80 hover:bg-blue-600 text-white px-8 py-4 rounded-full transition-all duration-300 text-lg font-medium hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105"
          >
            About me
          </button>
          
          <button
            onClick={() => scrollToSection('contact')}
            className="border-2 border-gray-600 hover:border-blue-400 text-white px-8 py-4 rounded-full transition-all duration-300 text-lg font-medium flex items-center space-x-2 hover:bg-blue-400/10 hover:scale-105"
          >
            <span>Let's talk</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      {/* Social media links */}
      {/* <div className="fixed right-8 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 z-40">
        <div className="text-white text-sm writing-mode-vertical-rl mb-4 opacity-60">
          Follow me
        </div>
        <div className="w-px h-16 bg-gray-600"></div>
        <div className="flex flex-col space-y-4">
          <a href="https://www.linkedin.com/in/atharva-bapat/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors p-2">
            <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs">
              in
            </div>
          </a>
          <a href="mailto:bapat.atharva9@gmail.com" className="text-gray-400 hover:text-blue-400 transition-colors p-2">
            <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs">
              @
            </div>
          </a>
          <a href="tel:+1-980-382-0745" className="text-gray-400 hover:text-blue-400 transition-colors p-2">
            <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs">
              ph
            </div>
          </a>
        </div>
      </div> */}
    </section>
  );
};

export default HeroSection;
