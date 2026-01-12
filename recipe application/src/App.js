import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './components/Home';

import Reciepe from './components/Reciepe';
import Details from './components/Details';
import {  Toaster } from 'react-hot-toast';


function App() {

  return (
    <div className=' '>
      <Toaster />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/:id' element={<Details />} />
        </Routes>

    </div>
  );
}

export default App;



