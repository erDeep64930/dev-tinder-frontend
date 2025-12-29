import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from "react-router";
import Login from './component/Login.jsx';
import Test from './component/Test.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename='/'>
      <Routes>
        <Route path='/' element={<App />}/>
           <Route path='/login' element={<Login />}/>
              <Route path='/test' element={<Test />}/>
                 <Route path='/' element={<App />}/>
        <Route path='/app'  />
      </Routes>

    </BrowserRouter>
  </StrictMode>,
)
