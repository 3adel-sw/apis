import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-500 p-4 text-white flex  gap-4">
      <Link to="/" className="hover:underline bg-blue-600 p-2 rounded gap-4 "> Home</Link>
      <Link to="/about" className="hover:underline">About</Link>
      <Link to="/contact" className="hover:underline">Contact</Link>
    </nav>
  );
};

export default Navbar;