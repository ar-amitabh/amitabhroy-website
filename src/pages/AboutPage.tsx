import About from '../components/portfolio/About';
import Experience from '../components/portfolio/Experience';
import CVSection from '../components/portfolio/CVSection';
import SEO from '../components/SEO';

export default function AboutPage() {
  return (
    <div className="pt-20 bg-paper">
      <SEO
        title="About Amitabh Chondro Roy | Architectural Designer & Urban Planning Researcher"
        description="About Amitabh Chondro Roy, B.Arch (HSTU) architectural designer researching healthy cities, climate-responsive architecture, and urban planning in Bangladesh."
        path="/about"
      />
      <About />
      <CVSection />
      <Experience />
    </div>
  );
}
