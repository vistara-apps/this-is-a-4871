import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <div className="flex bg-dark-bg min-h-screen">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />
      <Dashboard activeSection={activeSection} />
    </div>
  );
}

export default App;