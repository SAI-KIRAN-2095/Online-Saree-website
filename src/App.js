import React from "react" ;
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import Navbar from "./Navbar";
import LoginSignup from "./components/LoginSignup";
import Header from "./Header";
import Faq from "./components/bars/Faq's"
import Cart from "./components/bars/Cart";
import Track from "./components/bars/Track";
import DownloadPage from "./components/bars/Download";
import Shipping from "./components/bars/Shipping"
import Footer from "./components/Footer";
import Google from "./Google"
import Contact from "./components/bars/Contact";
import Homepage from "./components/bars/Homepage";
import Kanchivaram from "./shop/Kanchivaram";
import Banara from "./shop/Banara";
import Mysore from "./shop/Mysore";
import Organza from "./shop/Organza";
import Handloom from "./shop/Handloom";
import Tussar from "./shop/Tussar";
import Georgatte from "./shop/Georgatte";
import Chiffon from "./shop/Chiffon";
import Crepe from "./shop/Crepe";
import Avriti from "./shop/Avriti";
import Profile from "./components/bars/Profile";
import Imagetotext from "./Imagetotext"
import Generator from "./Generator";
import Sidenav from './components/bars/Sidenav';
import Fassion from "./Fassion";


function App() {
  return (
    <div >
      <Navbar/>
      <Router >
        <Routes>
          <Route path="/" element={<LoginSignup />} />
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/main" element={<Homepage/>}/>
          <Route path="/faq" element={<Faq/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/track" element={<Track/>}/>
          <Route path="/download" element={<DownloadPage/>}/>
          <Route path="/shipping" element={<Shipping/>}/>
          <Route path="/kanchi" element={<Kanchivaram/>}/>
          <Route path="/banara" element={<Banara/>}/>
          <Route path="/mysore" element={<Mysore/>}/>
          <Route path="/organza" element={<Organza/>}/>
          <Route path="/handloom" element={<Handloom/>}/>
          <Route path="/tussar" element={<Tussar/>}/>
          <Route path="/georgatte" element={<Georgatte/>}/>
          <Route path="/chiffon" element={<Chiffon/>}/>
          <Route path="/crepe" element={<Crepe/>}/>
          <Route path="/avriti" element={<Avriti/>}/>
          <Route path="/home" element={<Header/>} />
          <Route path="/sidenav" element={<Sidenav/>} />
          <Route path="/logo" element={<Generator/>}/>
          <Route path="/chatbot" element={<Google/>}/>
          <Route path="/fassion" element={<Fassion/>}/>
          <Route path="/image" element={<Imagetotext />}/>
          <Route path="profile" element={<Profile/>}/>
         </Routes>
     </Router>
     <Footer/>
    </div>
  );
}
export default App;


