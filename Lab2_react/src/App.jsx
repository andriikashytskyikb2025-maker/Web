import { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Review from './components/Review';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  // Автоматичне визначення теми за часом доби (07:00 - 21:00 -> light)
  useEffect(() => {
    const currentHour = new Date().getHours();
    if (currentHour >= 7 && currentHour < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  // Застосування класу dark-mode до <body>
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <div id="main-cv" className="cv-container">
        <Sidebar />
        <main className="content">
          <Header theme={theme} toggleTheme={toggleTheme} />
          <About />
          <Experience />
          <Education />
          <Review />
        </main>
      </div>

      <Footer />
      <ContactForm />
    </>
  );
}

export default App;