import { useEffect } from 'react';

export function useEmblaParallax(emblaApi, speed = 0.6) {
	useEffect(() => {
		if (!emblaApi) return;

		const slides = emblaApi.slideNodes();
		const layers = slides.map((slide) =>
			slide.querySelector('.embla__parallax__layer')
		);

		const updateParallax = () => {
			const engine = emblaApi.internalEngine();
			const scrollProgress = emblaApi.scrollProgress();
			const snaps = emblaApi.scrollSnapList();
			const slidesInView = emblaApi.slidesInView(true);

			snaps.forEach((snap, snapIndex) => {
				let diffToTarget = snap - scrollProgress;
				const slidesInSnap = engine.slideRegistry[snapIndex];

				slidesInSnap.forEach((slideIndex) => {
					// skip offscreen slides during scroll for smoothness
					if (!slidesInView.includes(slideIndex)) return;

					// fix looped slides so they reset properly
					if (engine.options.loop) {
						engine.slideLooper.loopPoints.forEach((lp) => {
							if (lp.index === slideIndex && lp.target() !== 0) {
								const sign = Math.sign(lp.target());
								diffToTarget =
									sign === -1
										? snap - (1 + scrollProgress)
										: snap + (1 - scrollProgress);
							}
						});
					}

					const layer = layers[slideIndex];
					if (!layer) return;
					const translate = diffToTarget * -100 * speed;
					layer.style.transform = `translateX(${translate}%)`;
				});
			});
		};

		emblaApi.on('scroll', updateParallax).on('reInit', updateParallax);

		updateParallax();
	}, [emblaApi, speed]);
}
