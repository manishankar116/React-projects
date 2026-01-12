import './App.css';
import Bussiness from './components/Bussiness';
import Buttons from './components/Buttons';
import Entertainment from './components/Entertainment';
import Health from './components/Health';
import News from './components/News';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sports from './components/Sports';
import General from './components/General';
import Science from './components/Science';
import Technology from './components/Technology';

function App() {
  return (
    <>
      
      
      <BrowserRouter>
        <Routes>

          <Route  path='/' element={<> <Buttons /> <News /> </>}></Route>
          <Route path='/bussiness' element={<> <Buttons /> <Bussiness /> </>}></Route>
          <Route path='/entertainment' element = {<><Buttons /><Entertainment /></>}></Route>
          <Route path='/health' element = {<><Buttons /><Health /></>}></Route>
          <Route path='/sports' element = {<><Buttons /><Sports /></>}></Route>
          <Route path='/general' element = {<><Buttons /><General /></>}></Route>
          <Route path='/science' element = {<><Buttons /><Science /></>}></Route>
          <Route path='/technology' element = {<><Buttons /><Technology /></>}></Route>

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
