import { useState, useRef } from 'react';
import { ShoppingCart, ChefHat, Package, Truck, Sparkles, Calendar, DollarSign } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface ServiceFlipCardProps {
  service: {
    title: string;
    tagline: string;
    tag?: string;
    tagColor?: string;
    highlights: string[];
    price: string;
    fullDescription: string;
    included: string[];
    bestFor: string[];
    howItWorks?: string[];
    pricing: { label: string; value: string }[];
    addOns?: string[];
    ctaText: string;
  };
  index: number;
  icon: React.ReactNode;
}

const iconMap: { [key: string]: React.ReactNode } = {
  '🛒': <ShoppingCart className="w-4 h-4" />,
  '🍳': <ChefHat className="w-4 h-4" />,
  '📦': <Package className="w-4 h-4" />,
  '🚗': <Truck className="w-4 h-4" />,
  '✨': <Sparkles className="w-4 h-4" />,
};

export default function ServiceFlipCard({ service, index, icon }: ServiceFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(cardRef.current, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      delay: index * 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 85%',
      }
    });
  }, { scope: cardRef, dependencies: [index] });

  const getIcon = (text: string) => {
    const emojiMatch = text.match(/[🛒🍳📦🚗✨]/);
    if (emojiMatch) {
      return iconMap[emojiMatch[0]] || null;
    }
    return null;
  };

  return (
    <div
      ref={cardRef}
      className="relative h-[500px] perspective-1000"
    >
      <div
        className="relative w-full h-full transition-transform duration-700 preserve-3d cursor-pointer"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* FRONT OF CARD */}
        <div className="absolute inset-0 backface-hidden">
          <div className="relative h-full bg-white border border-neutral-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all group">
            {/* Tag */}
            {service.tag && (
              <div className={`absolute top-6 right-6 px-4 py-1.5 rounded-full text-xs font-bold ${service.tagColor} shadow-md`}>
                {service.tag}
              </div>
            )}

            {/* Icon */}
            <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl flex items-center justify-center mb-6 text-orange-600 group-hover:scale-110 transition-transform">
              {icon}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold mb-2 text-neutral-900">{service.title}</h3>
            <p className="text-neutral-600 mb-6 italic">{service.tagline}</p>

            {/* Highlights */}
            <ul className="space-y-3 mb-8">
              {service.highlights.map((highlight, idx) => {
                const icon = getIcon(highlight);
                const text = highlight.replace(/[🛒🍳📦🚗✨]\s*/, '');
                return (
                  <li key={idx} className="flex items-start gap-3 text-sm text-neutral-700">
                    <span className="text-orange-500 mt-0.5">{icon || '•'}</span>
                    <span>{text}</span>
                  </li>
                );
              })}
            </ul>

            {/* Price */}
            <div className="mt-auto pt-6 border-t border-neutral-100">
              <div className="text-sm text-neutral-500 mb-2">Starting at</div>
              <div className="text-2xl font-bold text-neutral-900 mb-4">{service.price}</div>
              
              <button className="w-full py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-medium rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-md hover:shadow-lg">
                View Full Details →
              </button>
            </div>

            {/* Flip hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-neutral-400">
              Click to flip
            </div>
          </div>
        </div>

        {/* BACK OF CARD */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <div className="h-full bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-3xl p-6 shadow-xl overflow-y-auto">
            {/* Header */}
            <div className="mb-4">
              <h3 className="text-xl font-bold text-neutral-900 mb-2">{service.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{service.fullDescription}</p>
            </div>

            {/* What's Included */}
            <div className="mb-4">
              <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <Package className="w-4 h-4 text-orange-500" />
                What's Included
              </h4>
              <ul className="space-y-1.5">
                {service.included.map((item, idx) => (
                  <li key={idx} className="text-xs text-neutral-700 flex items-start gap-2">
                    <span className="text-orange-500 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Best For */}
            <div className="mb-4">
              <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-500" />
                Best For
              </h4>
              <ul className="space-y-1.5">
                {service.bestFor.map((item, idx) => (
                  <li key={idx} className="text-xs text-neutral-700 flex items-start gap-2">
                    <span className="text-orange-500">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How It Works */}
            {service.howItWorks && (
              <div className="mb-4">
                <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  How It Works
                </h4>
                <ol className="space-y-1.5">
                  {service.howItWorks.map((step, idx) => (
                    <li key={idx} className="text-xs text-neutral-700 flex items-start gap-2">
                      <span className="text-orange-500 font-bold">{idx + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Pricing */}
            <div className="mb-4 bg-orange-50 rounded-xl p-3 border border-orange-100">
              <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-orange-500" />
                Pricing
              </h4>
              <div className="space-y-1">
                {service.pricing.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs">
                    <span className="text-neutral-700">{item.label}</span>
                    <span className="font-bold text-neutral-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Add-Ons */}
            {service.addOns && service.addOns.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-bold text-neutral-900 mb-2">Add-Ons Available</h4>
                <ul className="space-y-1">
                  {service.addOns.map((addon, idx) => (
                    <li key={idx} className="text-xs text-neutral-600">+ {addon}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA */}
            <button className="w-full py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-md hover:shadow-lg mt-4">
              {service.ctaText}
            </button>

            {/* Back hint */}
            <div className="text-center mt-3 text-xs text-neutral-400">
              Click to flip back
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
        <div className="absolute inset-0 backface-hidden">
          <div className="relative h-full bg-white border border-neutral-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all group">
            {/* Tag */}
            {service.tag && (
              <div className={`absolute top-6 right-6 px-4 py-1.5 rounded-full text-xs font-bold ${service.tagColor} shadow-md`}>
                {service.tag}
              </div>
            )}

            {/* Icon */}
            <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl flex items-center justify-center mb-6 text-orange-600 group-hover:scale-110 transition-transform">
              {icon}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold mb-2 text-neutral-900">{service.title}</h3>
            <p className="text-neutral-600 mb-6 italic">{service.tagline}</p>

            {/* Highlights */}
            <ul className="space-y-3 mb-8">
              {service.highlights.map((highlight, idx) => {
                const icon = getIcon(highlight);
                const text = highlight.replace(/[🛒🍳📦🚗✨]\s*/, '');
                return (
                  <li key={idx} className="flex items-start gap-3 text-sm text-neutral-700">
                    <span className="text-orange-500 mt-0.5">{icon || '•'}</span>
                    <span>{text}</span>
                  </li>
                );
              })}
            </ul>

            {/* Price */}
            <div className="mt-auto pt-6 border-t border-neutral-100">
              <div className="text-sm text-neutral-500 mb-2">Starting at</div>
              <div className="text-2xl font-bold text-neutral-900 mb-4">{service.price}</div>
              
              <button className="w-full py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-medium rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-md hover:shadow-lg">
                View Full Details →
              </button>
            </div>

            {/* Flip hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-neutral-400">
              Click to flip
            </div>
          </div>
        </div>

        {/* BACK OF CARD */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <div className="h-full bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-3xl p-6 shadow-xl overflow-y-auto">
            {/* Header */}
            <div className="mb-4">
              <h3 className="text-xl font-bold text-neutral-900 mb-2">{service.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{service.fullDescription}</p>
            </div>

            {/* What's Included */}
            <div className="mb-4">
              <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <Package className="w-4 h-4 text-orange-500" />
                What's Included
              </h4>
              <ul className="space-y-1.5">
                {service.included.map((item, idx) => (
                  <li key={idx} className="text-xs text-neutral-700 flex items-start gap-2">
                    <span className="text-orange-500 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Best For */}
            <div className="mb-4">
              <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-500" />
                Best For
              </h4>
              <ul className="space-y-1.5">
                {service.bestFor.map((item, idx) => (
                  <li key={idx} className="text-xs text-neutral-700 flex items-start gap-2">
                    <span className="text-orange-500">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How It Works */}
            {service.howItWorks && (
              <div className="mb-4">
                <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  How It Works
                </h4>
                <ol className="space-y-1.5">
                  {service.howItWorks.map((step, idx) => (
                    <li key={idx} className="text-xs text-neutral-700 flex items-start gap-2">
                      <span className="text-orange-500 font-bold">{idx + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Pricing */}
            <div className="mb-4 bg-orange-50 rounded-xl p-3 border border-orange-100">
              <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-orange-500" />
                Pricing
              </h4>
              <div className="space-y-1">
                {service.pricing.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs">
                    <span className="text-neutral-700">{item.label}</span>
                    <span className="font-bold text-neutral-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Add-Ons */}
            {service.addOns && service.addOns.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-bold text-neutral-900 mb-2">Add-Ons Available</h4>
                <ul className="space-y-1">
                  {service.addOns.map((addon, idx) => (
                    <li key={idx} className="text-xs text-neutral-600">+ {addon}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA */}
            <button className="w-full py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-md hover:shadow-lg mt-4">
              {service.ctaText}
            </button>

            {/* Back hint */}
            <div className="text-center mt-3 text-xs text-neutral-400">
              Click to flip back
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
