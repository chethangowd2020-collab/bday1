import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Level1 } from './components/levels/Level1';
import { Level2 } from './components/levels/Level2';
import { Level3 } from './components/levels/Level3';
import { Level4 } from './components/levels/Level4';
import { Level5 } from './components/levels/Level5';
import { Level6 } from './components/levels/Level6';
import { FinalLevel } from './components/levels/FinalLevel';
import { Admin } from './components/levels/Admin';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/level1" replace />} />
        <Route path="/level1" element={<Level1 />} />
        <Route path="/level2" element={<Level2 />} />
        <Route path="/level3" element={<Level3 />} />
        <Route path="/level4" element={<Level4 />} />
        <Route path="/level5" element={<Level5 />} />
        <Route path="/level6" element={<Level6 />} />
        <Route path="/final" element={<FinalLevel />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/level1" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
