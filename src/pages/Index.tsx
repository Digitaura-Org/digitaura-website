import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import AboutPreview from "@/components/home/AboutPreview";
import ProjectsPreview from "@/components/home/ProjectsPreview";
// Testimonials are hidden for now; uncomment here and below to show them again.
// import TestimonialsSection from "@/components/home/TestimonialsSection";
import ClientsSection from "@/components/home/ClientsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <AboutPreview />
      <ProjectsPreview />
      {/* <TestimonialsSection /> */}
      <ClientsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
