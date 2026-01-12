import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Register from './components/Register';
import Login from './components/Login';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
