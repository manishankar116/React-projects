import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Create from './Components/Create';
import { Toaster } from 'react-hot-toast';
import Register from './Components/Register';
import Home from './Components/Home';
import Login from './Components/Login';
import Update from './Components/Update';
import Reports from './Components/Reports';
import Job from './Components/Job';

function App() {
  return (
    <div>
      <Toaster />
      <BrowserRouter>
        <Routes>  
          <Route path='/' element={<Home />} />
          <Route path='/create' element={<Create />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/report' element={<Reports />} />
          <Route path='/update/:id' element={<Update />} />
          <Route path='/job/:id' element={<Job />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
