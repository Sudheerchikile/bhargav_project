
import Shop from './Pages/Shop'
import NewArrival from './Pages/NewArrival'
import Brand from './Pages/Brand' 
import Contact from './Pages/Contact'
import Header from './Pages/Header' 
import Home from './Pages/Home'
import PageDetails from "./Pages/PageDetails";

import './App.css'

import {Routes,Route} from 'react-router-dom'


const App = () => {
  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/newarrival' element={<NewArrival />} />
          <Route path='/brand' element={<Brand />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
        <Home />
        <PageDetails />
      </main>
      <footer>
        &copy; {new Date().getFullYear()} My E-Commerce Store. All rights reserved.
      </footer>
    </div>
  );
}

export default App