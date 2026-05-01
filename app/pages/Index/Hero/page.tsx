
import Image from "next/image";
import SunShape from "@/public/hero-sun-shape.png";
import heroBar from "@/public/hero-1.png";
import brand1 from "@/public/brand-icon-1.png";
import brand2 from "@/public/brand-icon-2.png";
import brand3 from "@/public/brand-icon-3.png";
import brand4 from "@/public/brand-icon-4.png";
import brand5 from "@/public/brand-icon-5.png";
import HeroImg from '@/public/Hero.png';
import roundedText from "@/public/Rouded-text.webp";

export default function Hero() {
    return (
        <div className="hero">
          <div className="sun-shape">
            <Image src={SunShape} alt="Sun Shape" />
            <Image src={SunShape} alt="Sun Shape" />
            <Image src={SunShape} alt="Sun Shape" />
          </div>

          <div className="px-[8%] lg:px-[16%] pt-25">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
                <div className="w-full lg:w-1/2">
                  <div className="hero-content w-full">
                    <Image src={heroBar} alt="HeroBar" />
                    <h1 className="text-5xl md:text-7xl my-8 font-bold">Explorez l'art narratif <span className="text-(--prim)">sonore</span>.</h1>
                    <p className="tracking-wider text-xl">Découvrez l'harmonie des conversations sincères. Apportez de la clarté aux complexités de la vie. Concentrez-vous sur l'essentiel.</p>

                    <div className="hero-btn flex items-center gap-5 my-5">
                      <button className="btn btn-2">Dernier Épisode <i className="bi bi-arrow-right-short"></i></button>
                      <button className="btn btn-1">Abonne-toi <i className="bi bi-arrow-right-short"></i></button>
                    </div>

                    <div className="mt-10">
                      <p className="tracking-wider text-xl">Écoutez le podcast par le biais de</p>
                      <div className="flex items-center gap-3 mt-5 cursor-pointer">
                        <Image src={brand1} alt="Brand 1" />
                        <Image src={brand2} alt="Brand 2" />
                        <Image src={brand3} alt="Brand 3" />
                        <Image src={brand4} alt="Brand 4" />
                        <Image src={brand5} alt="Brand 5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hero-img w-full">
                  <Image src={HeroImg} alt="Hero Image" />
                  <div className="rounded-text">
                    <Image src={roundedText} alt="Rounded Text" />
                    <i className="bi bi-arrow-right-short"></i>
                  </div>
                </div>
              </div>
          </div>
        </div>
    );

}