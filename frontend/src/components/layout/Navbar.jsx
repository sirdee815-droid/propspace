import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600 tracking-tight">
          Prop<span className="text-gray-800">Space</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm text-gray-600 hover:text-blue-600 transition">Browse</Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard/listings" className="text-sm text-gray-600 hover:text-blue-600 transition">My Listings</Link>
              <Link to="/dashboard/new" className="btn-primary text-sm">+ Add Listing</Link>
              <Link to="/dashboard/profile" className="text-sm text-gray-600 hover:text-blue-600 transition">
                {user?.username}
              </Link>
              <button onClick={handleLogout} className="text-sm text-red-500 hover:text-red-700 transition">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-gray-600 hover:text-blue-600 transition">Login</Link>
              <Link to="/register" className="btn-primary text-sm">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
