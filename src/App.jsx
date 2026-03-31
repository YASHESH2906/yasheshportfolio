import { useState } from 'react';
import CustomCursor from './components/CustomCursor';
import SortingHat from './components/SortingHat';
import SmokeEffect from './components/SmokeEffect';
import Home from './components/sections/Home';
import Projects from './components/sections/Projects';
import Journey from './components/sections/Journey';
import TechStack from './components/sections/TechStack';
import Contact from './components/sections/Contact';
import DailyProphet from './components/DailyProphet';

function App() {
  const [sorted, setSorted] = useState(false);
  const [activeLocation, setActiveLocation] = useState("the Great Hall");

  return (
    <>
      <CustomCursor activeLocation={sorted ? activeLocation : ""} />
      
      {!sorted && <SortingHat onComplete={() => setSorted(true)} />}
      
      {sorted && (
        <main style={{ width: '100%', overflowX: 'hidden' }}>
          <SmokeEffect triggerKey={activeLocation} />
          <Home onEnter={setActiveLocation} />
          <Projects onEnter={setActiveLocation} />
          <Journey onEnter={setActiveLocation} />
          <TechStack onEnter={setActiveLocation} />
          <Contact onEnter={setActiveLocation} />
          <DailyProphet />
        </main>
      )}
    </>
  );
}

export default App;
