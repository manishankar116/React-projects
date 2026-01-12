import { Toaster } from 'react-hot-toast';
import './App.css';
import Navbar from './Components/Navbar';
import SignUp from './Forms/SignUp';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SignIn from './Forms/SignIn';
import CreatePost from './Forms/CreatePost';
import HomePage from './Components/HomePage';
import Post from './Components/Post';
import Profile from './Components/Profile';

function App() {
  return (
    <div>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<><Navbar /><HomePage /></>} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/login' element={<SignIn />} />
          <Route path='/create' element={<CreatePost />} />
          <Route path='/post/:id' element={<Post />} />
          <Route path='/profile' element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
