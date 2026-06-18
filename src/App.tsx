import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? 'app dark' : 'app light'}>
      <header className="hero header-nav">
        <div className="nav-inner">
          <div className="brand">Mobilografiya SMM</div>
          <nav className="nav-links">
            <Link to="/">Bosh sahifa</Link>
            <Link to="/mobilografiya">Mobilografiya</Link>
            <Link to="/smm">SMM</Link>
            <Link to="/montaj">Montaj</Link>
            <Link to="/ilovalar">Ilovalar</Link>
            <Link to="/mashqlar">Mashqlar</Link>
          </nav>
          <button className="toggle-theme" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? 'Yorug‘ rejim' : 'Qorong‘ rejim'}
          </button>
        </div>
      </header>
      <Outlet />
      <footer className="footer">
        <p>Uzbek mobilografiya va SMM portali — yangiliklar, trening va amaliy mashqlar.</p>
      </footer>
    </div>
  );
}

export default App;
