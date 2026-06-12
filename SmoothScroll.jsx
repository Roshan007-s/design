

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 mix-blend-difference text-cream-100 flex justify-between items-center">
      <div className="text-2xl font-bold tracking-tighter uppercase">Sky.</div>
      <ul className="flex gap-8 font-medium">
        <li><a href="#work" className="hover:opacity-70 transition-opacity">Work</a></li>
        <li><a href="#skills" className="hover:opacity-70 transition-opacity">Skills</a></li>
        <li><a href="#contact" className="hover:opacity-70 transition-opacity">Contact</a></li>
      </ul>
    </nav>
  );
};
