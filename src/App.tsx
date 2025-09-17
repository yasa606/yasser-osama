import Layout from './components/Layout';
import Hero from './sections/Hero';
import About from './sections/About';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import LanguagesAndInterests from './sections/LanguagesAndInterests';
import './styles/global.css';

function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Experience />
      <LanguagesAndInterests />
      <Contact />
    </Layout>
  );
}

export default App
