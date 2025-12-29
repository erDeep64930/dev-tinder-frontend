import './App.css'
import { BrowserRouter, Route, Routes } from "react-router";
import Login from './component/Login.jsx';
import Test from './component/Test.jsx';
import Body from './component/Body.jsx';
import Profile from './component/Profile.jsx';

function App() {

  return (
    <>


      <BrowserRouter basename='/'>
        <Routes>
          <Route path='/' element={<Body />} >
            <Route path='/login' element={<Login />} />
            <Route path='/test' element={<Test />} />
            <Route path='/profile' element={<Profile />} />
          </Route>



        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App
