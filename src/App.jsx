import { Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Stockout from './pages/Stockout'; 
import Stockin from './pages/Stockin';   
import Sparepart from './pages/Sparepart';
import Navbar from './components/Navbar';

function App() {
  return (
    <div>
      <Navbar />
      {/* Fixed 'text-font-bold-500' to 'font-bold text-white' */}
      <h1 className='text-center bg-blue-500 text-white font-bold text-xl p-5 underline'>
        Welcome, Here.
      </h1>
      <Routes>
        <Route path="/" element={<Login />} />
        {/* Changed paths to lowercase to match your updated Navbar */}
        <Route path="/stockout" element={<Stockout />} /> 
        <Route path="/stockin" element={<Stockin />} />   
        <Route path="/sparepart" element={<Sparepart />} />
      </Routes>
    </div>
  );
}

export default App;