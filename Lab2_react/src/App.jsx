import Sidebar from './components/Sidebar';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';

function App() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col md:flex-row">
      <Sidebar />
      <main className="w-full md:w-2/3 p-8 md:p-12">
        <Header />
        <About />
        <Experience />
        <Education />
      </main>
    </div>
  );
}

export default App;