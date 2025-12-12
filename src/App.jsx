
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./style/index.scss";

import Main from "./modules/Main";
import Shop from "./modules/Shop";
import Faq from "./modules/Faq";


function App() {
  
  return(
    
    <Routes>
      <Route path="/" element={<Main/>} />
      <Route path="Main" element={<Main/>} />
      <Route path="Shop" element={<Shop/>} />
      <Route path="Faq" element={<Faq/>} />
      
    </Routes>
     
  );
}

export default App
