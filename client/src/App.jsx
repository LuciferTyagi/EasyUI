import {  Route, Routes } from "react-router-dom";

import Component from "./Components/Component";
import Layout from "./Components/Layout";
import Faq from "./Components/Faq";
import Home from "./pages/home/Home";
function App() {
  return (
    < div className="">
    <Routes>
      <Route element={<Layout />}>
           <Route path="/" element={<Home />} />
           <Route path="/components" element={<Component />} />
           <Route path="/faq" element={<Faq />} />
      </Route>
  </Routes>
    </div>
  )
}

export default App
