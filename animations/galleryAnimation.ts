import {
  GallerySectionAnimationProps,
  GallerySlideAnimationProps,
} from "@/types/slider";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function gallerySlideAnimation({
  subtitleRef,
  titleRef,
  descRef,
}: GallerySlideAnimationProps) {
  if (!subtitleRef.current || !titleRef.current || !descRef.current) return;

  const splitSubtitle = new SplitText(subtitleRef.current, { type: "words" });
  const splitDesc = new SplitText(descRef.current, { type: "words" });

  const tl = gsap.timeline({
    defaults: { ease: "power3.inOut" },
  });

  tl.from(splitSubtitle.words, {
    yPercent: 80,
    opacity: 0,
    stagger: 0.04,
    duration: 0.5,
  })

    .from(
      titleRef.current,
      {
        yPercent: 100,
        opacity: 0,
        stagger: 0.05,
        duration: 0.9,
      },
      "-=0.6",
    )

    .from(
      splitDesc.words,
      {
        yPercent: 60,
        opacity: 0,
        stagger: 0.02,
        duration: 0.8,
      },
      "-=0.8",
    );

  return () => {
    splitSubtitle.revert();
    splitDesc.revert();
    tl.kill();
  };
}

export function gallerySectionAnimation({
  sectionRef,
  carouselRef,
}: GallerySectionAnimationProps) {
  if (!sectionRef.current || !carouselRef.current) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 75%",
      once: true,
    },
  });

  tl.from(carouselRef.current, {
    opacity: 0,
    y: 160,
    scale: 1.2,
    duration: 1.2,
    ease: "expo.out",
  });

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
