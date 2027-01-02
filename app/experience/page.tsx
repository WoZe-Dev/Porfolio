import type { Metadata } from "next";
import { NavbarDemo } from "@/components/navbar-menu";
import AboutMe from "@/components/AboutMe/AboutMe";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Expérience - Ilia Choumitzky",
};

export default function ExperiencePage() {
  return (
    <div className="bg-white dark:bg-black">
      <NavbarDemo />
      <AboutMe />
      <Footer />
    </div>
  );
}
