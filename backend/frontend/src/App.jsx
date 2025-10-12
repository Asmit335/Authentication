import './App.css'
import ForgotPassword from './components/ForgotPassword';
import Login from './components/Login';
import Register from './components/Register'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ResetPassword from './components/ResetPassword';
import Otp from './components/Otp';

function App() {

  return (
    <>
     <BrowserRouter>
        <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forget" element={<ForgotPassword />} />
        <Route path="/reset" element={<ResetPassword />} />
        <Route path="/otp" element={<Otp />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
