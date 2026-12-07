import {BrowserRouter,Routes,Route} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import AdminMessages from './pages/AdminMessaes';
import AdminLogin from './pages/AdminLogin';

import ProtectedRoute from './routes/ProtetctedRoute';
import AdminDashboard from './pages/AdminDashboard';

import './App.css'





function App() {
 
  return (
   <BrowserRouter>

      <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/menu" element={<Menu/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/admin/login" element={<AdminLogin/>}  />
        <Route path="/admin/messages" element={
          <ProtectedRoute>
          <AdminMessages/> 
          </ProtectedRoute>
        }  />
        <Route path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard/>
          </ProtectedRoute>
        }
        />
      </Routes>

      <Footer/>

   </BrowserRouter>
  )
}

export default App;
