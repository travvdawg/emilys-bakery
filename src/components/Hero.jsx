import useEmblaCarousel from 'embla-carousel-react';
import { useEmblaParallax } from './emblaParallax';
import cake1 from '../assets/cake-1.jpg';
import cake2 from '../assets/cake-2.jpg';
import cake3 from '../assets/cake-3.jpeg';
import cake4 from '../assets/cake-4.jpg';
import cake5 from '../assets/cake-5.jpg';

const slides = [cake1, cake2, cake3, cake4, cake5];

export default function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEmblaParallax(emblaApi);

  return (
    <div className='h-dvh'>
      <h1 className='font-sacramento text-4xl sm:text-5xl md:text-6xl flex items-center justify-center mt-12 underline decoration-2'>
        Custom cakes made for you!
      </h1>
      <div className='embla' ref={emblaRef}>
        <div className='embla__container'>
          {slides.map((src, i) => (
            <div className='embla__slide' key={i}>
              <div className='embla__parallax'>
                <div className='embla__parallax__layer'>
                  <img
                    className='embla__parallax__img'
                    src={src}
                    alt={`Slide ${i}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
