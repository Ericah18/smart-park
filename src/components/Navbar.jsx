import {Link} from 'react-router-dom';
function Navbar(){
    return(
        <nav className='flex justify-center gap-8 bg-gray-800 text-white text-center py-4'>
            <Link to="/" className = 'text-2xl font-bold'>Login</Link>
            <Link to="/Stockout" className = 'text-xl'>Stockout</Link>
            <Link to="/Stockin" className = 'text-xl'>Stockin</Link>
            <Link to="/Sparepart" className = 'text-xl'>Sparepart</Link>
        </nav>
    )
}
export default Navbar;
