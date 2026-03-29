const Header = () => {
    const links = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
        { name: "Blog", path: "/blog" },
    ];
  return (
    <nav className="w-full h-30  bg-white shadow-md flex items-center justify-center"
    >
        <ul className="flex gap-6 py-8">
            {links.map((link) => (
                <li key={link.path} className="text-gray-700 py-4 hover:text-blue-500 cursor-pointer">
                    {link.name}
                </li>
            ))}
        </ul>  
    </nav>
  )
}

export default Header
