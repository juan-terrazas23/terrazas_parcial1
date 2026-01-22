import imagenjp from './imagenjp.jpeg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={imagenjp} className="App-logo" alt="logo" />
        <p>
          ESTE ES MI HOLA MUNDO - REACT - JUAN PABLO TERRAZAS
        </p>
        <a
          className="App-link"
          href="https://utd.edu.mx/"
          target="_blank"
          rel="noopener noreferrer"
        >
          VISITAR EL SITI WEB DE LA UTD
        </a>
      </header>
    </div>
  );
}

export default App;
