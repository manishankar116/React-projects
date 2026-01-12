import './App.css';
import Countries from './Components/Countries';
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Country from './Components/Country';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Countries />} />
          <Route path='/:name' element={<Country />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
