import './App.css';
import AddEmployee from './Components/AddEmployee';
import Employees from './Components/Employees';
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import { Toaster } from 'react-hot-toast';
import EditEmployee from './Components/EditEmployee';


function App() {
  return (
    <div className="App">
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Employees />} />
          <Route path='/addemployee' element={<AddEmployee />} />
          <Route path='/edit/:id' element={<EditEmployee />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
