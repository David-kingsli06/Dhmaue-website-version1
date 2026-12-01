import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Project from "@/components/Project";
import Services from "@/components/Services";
import { Practice, Work } from "@/components/Work";
import { Contact, Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Project />
        <Services />
        <Work />
        <Practice />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
