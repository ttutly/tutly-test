import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing    from './Landing';
import Login      from './Login';
import Registro   from './Registro';
import Dashboard  from './Dashboard';
import BuscarProfesores from './BuscarProfesores';
import CrearTutoria from './CrearTutoria';
import SolicitarTutoria from './SolicitarTutoria';
import CrearPerfilProfesor from './CrearPerfilProfesor';
import PanelProfesor from './PanelProfesor';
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
        <Route path="/crear-perfil-profesor" element={<CrearPerfilProfesor />} />
        <Route path="/panel-profesor" element={<PanelProfesor />} />
        <Route path="/buscar-profesores" element={<BuscarProfesores />} />
        <Route path="/crear-tutoria" element={<CrearTutoria />} />
        <Route path="/solicitar-tutoria/:profesorId" element={<SolicitarTutoria />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/terminos"   element={<Terminos />}   />
        <Route path="/acerca"     element={<AcercaDe />}   />
      </Routes>
    </BrowserRouter>
  );
}
