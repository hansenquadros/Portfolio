import dynamic from 'next/dynamic';
import Hero from '@/components/sections/Hero';
import Navbar from '@/components/sections/Navbar';
import CursorSpotlight from '@/components/effects/CursorSpotlight';

const About = dynamic(() => import('@/components/sections/About'), {
  loading: () => <div className="min-h-[80vh]" />,
});
const Projects = dynamic(() => import('@/components/sections/Projects'), {
  loading: () => <div className="min-h-[80vh]" />,
});
const Timeline = dynamic(() => import('@/components/sections/Timeline'));
const Skills = dynamic(() => import('@/components/sections/Skills'));
const Architecture = dynamic(() => import('@/components/sections/Architecture'));
const Contact = dynamic(() => import('@/components/sections/Contact'));
const Footer = dynamic(() => import('@/components/sections/Footer'));

export default function Home() {
  return (
    <>
      <CursorSpotlight />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Architecture />
        <Timeline />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
