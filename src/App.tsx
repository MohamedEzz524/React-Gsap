import { Route, Routes } from 'react-router-dom';
import routes from './pages/Exportaion';
import PageNotFound from './components/pageNotFound';
import Header from './components/Header';

function App() {
  return (
    <main className="App">
      <Header />
      <Routes>
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </main>
  );
}

export default App;
