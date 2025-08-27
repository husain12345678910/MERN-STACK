import React from 'react';
import {BrowserRouter, Routes,  Route} from 'react-router-dom';
import Header from './component/Header';
import Footer from './component/Footer';
import Home from './component/Home';
import Dashboard from './component/Dashboard';
import Cartitem from './component/Cartitem';

function App() {
  return (
  
    <BrowserRouter>
    <Header/> 
    
    
    <Routes>


<Route path='/' element={<Home/>}/>
<Route path='/dashboard' element={<Dashboard/>}/>
<Route path='/cart' element={<Cartitem/>}/>



    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App;
