import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing    from './Landing';
import Login      from './Login';
import Registro   from './Registro';
import Dashboard  from './Dashboard';
import CrearTutoria from './CrearTutoria';
import Privacidad from './Privacidad';
import Terminos   from './Terminos';
import AcercaDe   from './AcercaDe';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"           element={<Landing />}    />
        <Route path="/login"      element={<Login />}      />
        <Route path="/registro"   element={<Registro />}   />
        <Route path="/dashboard"  element={<Dashboard />}  />
        <Route path="/crear-tutoria" element={<CrearTutoria />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/terminos"   element={<Terminos />}   />
        <Route path="/acerca"     element={<AcercaDe />}   />
      </Routes>
    </BrowserRouter>
  );
}
