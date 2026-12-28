import { Route, Routes } from 'react-router-dom';
import SiteHeader from './components/SiteHeader.jsx';
import Home from './pages/Home.jsx';
import Pipeline from './pages/Pipeline.jsx';
import Deployment from './pages/Deployment.jsx';

export default function App() {
  return (
    <>
      <SiteHeader />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/deployment" element={<Deployment />} />
        </Routes>
      </main>
    </>
  );
}
