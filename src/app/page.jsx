import About from "@/Components/About";
import Contact from "@/Components/Contact";
import CustomCursor from "@/Components/CustomCursor";
import Footer from "@/Components/Footer";
import HomeSection from "@/Components/HomeSection";
import Navbar from "@/Components/Navbar";
import Projects from "@/Components/Projects";
import Skills from "@/Components/Skills";
import TechStack from "@/Components/TechStack";




export default function Home() {
  return (
    <div className="gradient min-h-screen">
      <CustomCursor/>
       <Navbar></Navbar>
       <HomeSection></HomeSection>
       <About></About>
       <TechStack></TechStack>
       <Skills></Skills>
       <Projects></Projects>
       <Contact></Contact>
       <Footer></Footer>
    </div>
  );
}
