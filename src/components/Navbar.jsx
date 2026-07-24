function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">FlavorFusion</h2>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#categories">Categories</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#popular">Popular</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;