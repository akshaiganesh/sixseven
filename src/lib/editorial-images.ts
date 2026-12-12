import type { StaticImageData } from "next/image";
import heroNightOllie from "../../public/images/editorial/hero-night-ollie.png";
import categoryCourtAj1 from "../../public/images/editorial/category-court-aj1.png";
import categoryDailyDunkPanda from "../../public/images/editorial/category-daily-dunk-panda.png";
import categoryRunnersSilver from "../../public/images/editorial/category-runners-silver.png";
import lookbookBowlSbDunk from "../../public/images/editorial/lookbook-bowl-sb-dunk.png";
import lookbookStairsAj1Low from "../../public/images/editorial/lookbook-stairs-aj1-low.png";

export interface EditorialImageAsset {
  src: StaticImageData;
  alt: string;
  objectPosition: string;
  sourceFile: string;
}

export const EDITORIAL_IMAGES = {
  heroNightOllie: {
    src: heroNightOllie,
    alt: "Skater mid-air at night in navy and white low-top Nike SB Dunks against a dark sky",
    objectPosition: "50% 42%",
    sourceFile: "Gemini_Generated_Image_k2qjtfk2qjtfk2qj.png",
  },
  categoryCourtAj1: {
    src: categoryCourtAj1,
    alt: "Crouching skater holding red and white Air Jordan 1 High sneakers under night flash",
    objectPosition: "50% 45%",
    sourceFile: "Gemini_Generated_Image_na3meuna3meuna3m.png",
  },
  categoryDailyDunkPanda: {
    src: categoryDailyDunkPanda,
    alt: "Hooded skater seated on a concrete ledge holding black and white Nike Dunk Low Panda sneakers",
    objectPosition: "50% 48%",
    sourceFile: "Gemini_Generated_Image_aerrivaerrivaerr.png",
  },
  categoryRunnersSilver: {
    src: categoryRunnersSilver,
    alt: "Seated on concrete skatepark ledge wearing metallic silver Nike mesh running sneakers",
    objectPosition: "50% 62%",
    sourceFile: "Gemini_Generated_Image_sfxj0rsfxj0rsfxj (2).png",
  },
  lookbookBowlSbDunk: {
    src: lookbookBowlSbDunk,
    alt: "First-person night flash view holding distressed suede low-top skate sneakers in a concrete bowl",
    objectPosition: "50% 50%",
    sourceFile: "Gemini_Generated_Image_csgm2zcsgm2zcsgm.png",
  },
  lookbookStairsAj1Low: {
    src: lookbookStairsAj1Low,
    alt: "Night flash concrete stairwell with hand holding purple, black and white low-top Jordan sneakers",
    objectPosition: "45% 58%",
    sourceFile: "Gemini_Generated_Image_sfxj0rsfxj0rsfxj.png",
  },
} satisfies Record<string, EditorialImageAsset>;
