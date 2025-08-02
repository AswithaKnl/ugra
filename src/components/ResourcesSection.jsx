import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';


const resources = [
  {
    date: 'August 1, 2024',
    title: '5 Ways to Maximize Your Cashback Rewards',
    bgColor: 'bg-[#EBEEEE]',
  },
  {
    date: 'August 1, 2024',
    title: 'The Future of Banking: How Technology is Transforming Your Financial Experience',
    bgColor: 'bg-[#ECF86E]',
  },
  {
    date: 'August 2, 2024',
    title: 'Why Transparency Matters in Banking and How Trustly Delivers',
    bgColor: 'bg-[#EBEEEE]',
  },
];

// CSS animations (inserted dynamically)
const styles = `
@keyframes fadeSlideUp {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.fade-slide-up {
  animation: fadeSlideUp 0.6s ease-out forwards;
}
`;

export default function ResourcesSection() {
  const headerRef = useRef(null);
  const [headerVisible, setHeaderVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(new Array(resources.length).fill(false));

  // Inject CSS styles once
  useEffect(() => {
    const styleTag = document.createElement('style');
    styleTag.textContent = styles;
    document.head.appendChild(styleTag);
    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);

  // Animate header on load and scroll into view
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    setHeaderVisible(true); // animate immediately on load

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  // Animate cards on load (if visible) and on scroll
  useEffect(() => {
    const observers = [];

    resources.forEach((_, i) => {
      const card = document.getElementById(`resource-card-${i}`);
      if (!card) return;

      // Check if card already visible on page load (70% viewport height threshold)
      const rect = card.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;

      if (rect.top <= windowHeight * 0.7) {
        setCardsVisible((prev) => {
          const newVis = [...prev];
          newVis[i] = true;
          return newVis;
        });
      } else {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setCardsVisible((prev) => {
                const newVis = [...prev];
                newVis[i] = true;
                return newVis;
              });
              observer.unobserve(card);
            }
          },
          { threshold: 0.3 }
        );
        observer.observe(card);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((obs, i) => {
        const card = document.getElementById(`resource-card-${i}`);
        if (card) obs.unobserve(card);
      });
    };
  }, []);

  return (
    <section className="container mx-auto py-[130px] px-4">
     <div
  ref={headerRef}
  className={`flex flex-col sm:flex-row justify-center sm:justify-between items-center text-center sm:text-left gap-4 ${
    headerVisible ? 'opacity-100 fade-slide-up' : 'opacity-0'
  }`}
  style={{ transformStyle: 'preserve-3d' }}
>
  <h1 className="text-[#043c33] font-geist font-bold text-3xl sm:text-5xl">
    Resources can help
  </h1>
  <Link to="/resource" className="inline-block overflow-hidden rounded-md mt-4">
  <button
    className="relative block h-12 w-28 bg-[#085c44] text-white font-geist font-semibold group overflow-hidden"
  >
    <div className="absolute inset-0 transition-transform duration-300 transform group-hover:-translate-y-12">
      <div className="h-12 flex items-center justify-center">View All</div>
      <div className="h-12 flex items-center justify-center">View All</div>
    </div>
  </button>
</Link>


</div>

      <div className="mt-[50px] grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map(({ date, title, bgColor }, index) => (
          <div
            key={index}
            id={`resource-card-${index}`}
            className={`${bgColor} p-6 rounded-3xl min-h-[350px] flex flex-col justify-between opacity-0`}
            style={{
              animationFillMode: 'forwards',
              animationDuration: '0.6s',
              animationTimingFunction: 'ease-out',
              animationName: cardsVisible[index] ? 'fadeSlideUp' : 'none',
              animationDelay: `${index * 0.15}s`,
            }}
          >
            <p className="text-sm text-[#085c44] mb-2 font-geist font-bold">{date}</p>
            <h2 className="font-bold font-geist text-3xl text-[#043c33]">{title}</h2>
            <a
              href="/"
              className="border border-[#c0d2ce] py-[16px] px-[24px] text-[#053d34] font-geist font-bold self-start hover:bg-[#043c33] hover:text-white rounded transition-colors duration-300"
            >
              Read More
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
