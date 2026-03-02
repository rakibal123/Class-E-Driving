import Image from "next/image";
import { Hero } from "@/components/home/Hero";
import { Features } from "@/components/home/Features";
import { HomeCTA } from "@/components/home/HomeCTA";
import { About } from "@/components/home/About";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <HomeCTA />
      <About />
    </>
  );
}
