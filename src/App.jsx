import { useState } from 'react';
import "./index.css"
import './App.css'
import './styles/header.css'
import './styles/controlPanel.css'
import './styles/catCard.css'
import { Header } from './componentes/Header'
import { CatGallery } from './componentes/CatGallery'
import { ControlPanel } from './componentes/ControlPanel'
import { Footer } from "./componentes/Footer"
import "./footer.css"

export default function App() {
  const [generatedCats, setGeneratedCats] = useState([]);

  const addCatToGallery = (url) => {
    setGeneratedCats(prev => [...prev, url]);
  };
 
  return (
    <div className="app-container">
    <Header />
    <div className="main-content">
      <ControlPanel onAddCat={addCatToGallery} />
      <CatGallery cats={generatedCats} />
    </div>
    <Footer />
    </div>
  )
}

