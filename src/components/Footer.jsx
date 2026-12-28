const Footer = () => {
  return (
    <footer className="w-full min-h-14 bg-surface-container-lowest px-3 sm:px-4 py-4 md:py-0">
      <div className="flex flex-col md:flex-row w-full min-h-14 justify-between items-center gap-4 md:gap-6 text-on-surface-variant">
        <div className="flex w-full md:w-auto capitalize justify-center md:justify-start text-center md:text-left">
          <span>&copy;2026 Luxury todo.crafted to React learn</span>
        </div>
        <ul className=" flex w-full  md:w-auto justify-center md:justify-end sm:gap-6 md:gap-1 md:text-sm flex-wrap">
          <li>
            <a href="">privarcy policy</a>
          </li>
          <li>
            <a href="">Term of Service</a>
          </li>
          <li>
            <a href="">Documantation</a>
          </li>
          <li>
            <a href="">Github</a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
