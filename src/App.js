import logo from './logo.svg';
import avatar from './avatar.svg';
import FirstComponent from './components/FirstComponent';
import TempleteExpression from './components/TempleplateExpression';
import Challenge from './components/Challenge';
import Event from './components/Event';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Bem Vindo a Aula </h1>
        <FirstComponent />
        <nav className='navClass'>
          <ul className='ulClass'>
            <li><a href="#home" className='liClass'>Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        
       <figure> 
        <img src={logo} className="App-logo" alt="logo" />
        <img src='/Vitas.svg' className="App-avatar" alt="avatar" />
       </figure>
       
      </header>
       <main>
        <h1>Welcome to the Vitaminazz</h1>
        <h2>Botão da soma:</h2>
        <Challenge />

        <h2>Cuidado, botão perigoso:</h2>
        <Event />
        <TempleteExpression />
        <p>This is a sample React application.</p>
      </main>
     <footer>
        <p>© 2024 My App</p>
      </footer> 
    </div>
  );
}

export default App;
 