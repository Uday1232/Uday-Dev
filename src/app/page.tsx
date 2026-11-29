import {
  Hero,
  About,
  Skills,
  Projects,
  ExperienceTimeline,
  Learning,
  Certifications,
  Contact,
} from "@/components/sections";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero Section (#hero) */}
      <Hero />

      {/* 2. About Me Section (#about) */}
      <About />

      {/* 3. Technical Skills Section (#skills) */}
      <Skills />

      {/* 4. Projects Showcase Section (#projects) */}
      <Projects />

      {/* 5. Experience & Education Timeline (#experience) */}
      <ExperienceTimeline />

      {/* 6. Learning Journey & Technical Resources Section (#learning) */}
      <Learning />

      {/* 7. Certifications & Earned Credentials Section (#certifications) */}
      <Certifications />

      {/* 8. Contact Section (#contact) */}
      <Contact />
    </div>
  );
}
