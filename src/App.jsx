import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRout';
import Home from './pages/Home';
import InstrumentFinder from './pages/InstrumentFinder';
import BuyingGuide from './pages/BuyingGuide';
import Contact from './pages/Contact';
import './App.css'
import { useState } from 'react';
import Credits from './components/Credits';

function InstrumentFinderRoute({ onHeadingChange }) {
  const location = useLocation();

  return (
    <InstrumentFinder
      key={location.key}
      onHeadingChange={onHeadingChange}
    />
  );
}

function App() {
  const [instrumentHeading, setInstrumentHeading] = useState(null);
  return(
    <HashRouter>
      <Header instrumentHeading={instrumentHeading}/>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route element={<ProtectedRoute />}>
            <Route
              path="/instrument-finder"
              element={
                <InstrumentFinderRoute
                  onHeadingChange={setInstrumentHeading} 
                />
              }
            />
            <Route
              path="/buying-guide"
              element={<BuyingGuide />}
            />
            <Route
              path="/contact"
              element={<Contact />}
            />
            <Route
              path="/credits"
              element={<Credits />}
            />
          </Route>
        </Routes>
      </main>

      <Footer />
    </HashRouter>
  );
}

export default App;
