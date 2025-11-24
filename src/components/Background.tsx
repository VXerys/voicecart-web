import React, { useEffect, useRef, useState, memo } from 'react';
import { ShoppingCart, MessageSquare, Camera, Lightbulb } from 'lucide-react';

interface BackgroundProps {
  t: any;
}

const Background: React.FC<BackgroundProps> = ({ t }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const currentRef = sectionRef.current;

    // Check if IntersectionObserver is supported
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.1) { // Reduced threshold for mobile
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1, // Reduced threshold
        rootMargin: '0px 0px -50px 0px', // Adjusted margin
      }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="why"
      ref={sectionRef}
      className={`py-20 bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 relative transition-opacity duration-700 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ contentVisibility: 'auto' }}
    >
      <div
        className={`absolute top-1/4 right-0 w-64 h-64 bg-purple-600/10 rounded-full filter blur-3xl transition-opacity duration-1000 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'opacity' }}
      ></div>
      <div
        className={`absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full filter blur-3xl transition-opacity duration-1000 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '200ms', willChange: 'opacity' }}
      ></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            className={`order-2 lg:order-1 transition-transform duration-700 ease-out ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-4'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="relative">
              <div className="border border-gray-800 rounded-lg p-6 md:p-8 bg-gray-900/70 backdrop-blur-sm shadow-[0_0_30px_rgba(139,92,246,0.15)]">
                <h2
                  className={`text-3xl font-bold text-white mb-6 transition-all duration-500 ease-out ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: '200ms' }}
                >
                  {t.ourWhyTitle}
                </h2>
                <div className="space-y-6 text-gray-300">
                  {t.backgroundStory.map((text: string, index: number) => (
                    <p
                      key={index}
                      className={`transition-all duration-500 ease-out ${
                        isVisible
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-4'
                      }`}
                      style={{ transitionDelay: `${300 + index * 100}ms` }}
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </div>

              {[
                {
                  position: '-top-3 -left-3',
                  border: 'border-t-2 border-l-2',
                  delay: '500ms',
                },
                {
                  position: '-top-3 -right-3',
                  border: 'border-t-2 border-r-2',
                  delay: '550ms',
                },
                {
                  position: '-bottom-3 -left-3',
                  border: 'border-b-2 border-l-2',
                  delay: '600ms',
                },
                {
                  position: '-bottom-3 -right-3',
                  border: 'border-b-2 border-r-2',
                  delay: '650ms',
                },
              ].map((corner, index) => (
                <div
                  key={index}
                  className={`absolute ${corner.position} w-6 h-6 ${
                    corner.border
                  } border-purple-500 transition-all duration-500 ease-out ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                  }`}
                  style={{ transitionDelay: corner.delay }}
                ></div>
              ))}
            </div>
          </div>

          <div
            className={`order-1 lg:order-2 transition-transform duration-700 ease-out ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-4'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="space-y-6">
              <h2
                className={`text-3xl md:text-4xl font-bold text-white mb-4 transition-all duration-500 ease-out ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: '300ms' }}
              >
                {t.journey.title}
              </h2>
              <p
                className={`text-gray-400 text-lg mb-8 transition-all duration-500 ease-out ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: '350ms' }}
              >
                {t.journey.subtitle}
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: ShoppingCart,
                    title: t.journey.steps.problem.title,
                    description: t.journey.steps.problem.description,
                    color: 'blue',
                  },
                  {
                    icon: Camera,
                    title: t.journey.steps.firstAttempt.title,
                    description: t.journey.steps.firstAttempt.description,
                    color: 'yellow',
                  },
                  {
                    icon: MessageSquare,
                    title: t.journey.steps.breakthrough.title,
                    description: t.journey.steps.breakthrough.description,
                    color: 'purple',
                  },
                  {
                    icon: Lightbulb,
                    title: t.journey.steps.solution.title,
                    description: t.journey.steps.solution.description,
                    color: 'green',
                  },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className={`flex gap-4 transition-all duration-500 ease-out ${
                        isVisible
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-0 translate-x-4'
                      }`}
                      style={{ transitionDelay: `${400 + index * 100}ms` }}
                    >
                      <div className="flex-shrink-0">
                        <div
                          className={`w-12 h-12 rounded-full bg-${
                            item.color
                          }-500/10 flex items-center justify-center text-${
                            item.color
                          }-400 transition-all duration-500 ease-out ${
                            isVisible
                              ? 'scale-100 rotate-0'
                              : 'scale-75 rotate-12'
                          }`}
                          style={{ transitionDelay: `${450 + index * 100}ms` }}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                      </div>
                      <div>
                        <h3
                          className={`text-xl font-medium text-white mb-2 transition-all duration-500 ease-out ${
                            isVisible
                              ? 'opacity-100 translate-y-0'
                              : 'opacity-0 translate-y-2'
                          }`}
                          style={{ transitionDelay: `${500 + index * 100}ms` }}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`text-gray-400 transition-all duration-500 ease-out ${
                            isVisible
                              ? 'opacity-100 translate-y-0'
                              : 'opacity-0 translate-y-2'
                          }`}
                          style={{ transitionDelay: `${550 + index * 100}ms` }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Background);