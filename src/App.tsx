import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { PlanReader } from './pages/PlanReader';
import { CheckIn } from './pages/CheckIn';
import { Progress } from './pages/Progress';
import { Tools } from './pages/Tools';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/plan" element={<PlanReader />} />
          <Route path="/checkin" element={<CheckIn />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/tools" element={<Tools />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
