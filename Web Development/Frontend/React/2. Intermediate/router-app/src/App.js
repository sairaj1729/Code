import logo from './logo.svg';
import './App.css';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Support from './components/Support';
import About from './components/About';
import Home from './components/Home';
import MainHeader from './components/MainHeader';

function App() {
  return (
    <div className="App">
      
      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">about</NavLink>
          </li>
          <li>
            <NavLink to="/support">support</NavLink>
          </li>
        </ul>
      </nav>

      <Routes>
    <Route path='/' element={<MainHeader/>}>
      <Route index element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/support' element={<Support/>}/>
      <Route path='*' element={<div>This is not found page</div>}/>
    </Route>
      </Routes>
    </div>
  );
}

export default App;