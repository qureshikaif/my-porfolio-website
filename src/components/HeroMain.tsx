import { HeroParallax } from "./ui/hero-parallax";
import Nosh_NFT from "@/../public/thumbnails/nosh-nft.png";
import SF_Business_Solutions from "@/../public/thumbnails/sf-business-solutions.png";
import Tech_N_Tech from "@/../public/thumbnails/tech-n-tech.png";
import Sudoku from "@/../public/thumbnails/sudoku.png";
import Script_Matix from "@/../public/thumbnails/script-matix.png";
import Arbitrage from "@/../public/thumbnails/arbitrage.png";
import Launchieve from "@/../public/thumbnails/launchieve.jpg";
import KarachiDarbaar from "@/../public/thumbnails/karachi-darbaar.jpg";
import PakBritish from "@/../public/thumbnails/pakbritish.jpg";
import MHRM_Traders from "@/../public/thumbnails/mhrm-traders.jpg";

export const projects = [
  {
    title: "Pak British",
    link: "https://www.pakbritish.org",
    thumbnail: PakBritish,
  },
  {
    title: "Launchieve",
    link: "https://launchieve.com",
    thumbnail: Launchieve,
  },
  {
    title: "MHRM Traders",
    link: "https://mhrm-traders.vercel.app",
    thumbnail: MHRM_Traders,
  },
  {
    title: "SF Business Solution",
    link: "https://sfbusinesssolutions.com",
    thumbnail: SF_Business_Solutions,
  },
  {
    title: "Karachi Darbaar",
    link: "https://karachi-darbaar-ui.vercel.app",
    thumbnail: KarachiDarbaar,
  },
  {
    title: "Nosh NFT",
    link: "https://noshnft.vercel.app",
    thumbnail: Nosh_NFT,
  },
  {
    title: "ScriptMatix",
    link: "https://nft-marketplace-exl5.vercel.app",
    thumbnail: Script_Matix,
  },
  {
    title: "Sudoku Game",
    link: "https://sudoku842.netlify.app",
    thumbnail: Sudoku,
  },
  {
    title: "TechNTech",
    link: "https://techntech.netlify.app",
    thumbnail: Tech_N_Tech,
  },
  {
    title: "Arbitrage Trading Bot - Under Development",
    link: "https://arbitrage-one.vercel.app",
    thumbnail: Arbitrage,
  },
];

const HeroMain = () => {
  return <HeroParallax products={projects} />;
};

export default HeroMain;
