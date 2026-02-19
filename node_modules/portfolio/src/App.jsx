import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Analytics from './components/Analytics';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-100 selection:bg-primary selection:text-white overflow-x-hidden transition-colors duration-500 relative">
      <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-400/30 dark:bg-primary glow-orb -z-10 mix-blend-multiply dark:mix-blend-normal"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-400/30 dark:bg-primary/40 glow-orb -z-10 mix-blend-multiply dark:mix-blend-normal"></div>

      <Navbar />
      <Hero />
      <Brands />
      <Analytics />
      <Portfolio />
      <About />
      <Footer />
    </div>
  );
}

export default App;
