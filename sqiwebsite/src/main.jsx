import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './navbar/Navbar.jsx'
import Hero from './hero/Hero.jsx'
import Secone from './secone/Secone.jsx'
import Sectwo from './sectwo/Sectwo.jsx'
import Secthree from './secthree/Secthree.jsx'
import Secfour from './secfour/secfour.jsx'
import Secfive from './secfive/Secfive.jsx'
import Secsix from './secsix/Secsix.jsx'
import Secseven from './secseven/Secseven.jsx'
import Seceight from './seceight/Seceight.jsx'
import Secnine from './secnine/Secnine.jsx'
import Secten from './secten/Secten.jsx'
import Footer from './footer/footer.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Navbar></Navbar>
    <Hero></Hero>
    <Secone></Secone>
    <Sectwo></Sectwo>
    <Secthree></Secthree>
    <Secfour></Secfour>
    <Secfive></Secfive>
    <Secsix></Secsix>
    <Secseven></Secseven>
    <Seceight></Seceight>
    <Secnine></Secnine>
    <Secten></Secten>
    <Footer></Footer>
    
  </StrictMode>,
)
