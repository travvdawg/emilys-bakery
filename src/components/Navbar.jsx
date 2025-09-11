import logo from '../assets/logo-1.png';

function Navbar() {
  return (
    <nav className='sticky top-0 z-50 flex items-center justify-between bg-[#FDE2E4] px-6 py-3 shadow-md'>
      <a href='/' className='flex items-center'>
        <img src={logo} alt='logo' className='h-12 w-auto' />
      </a>
      <ul className='flex space-x-1 md:space-x-4 sm:space-x-8'>
        <li className='relative font-semibold text-[#6B4E71] cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#D977A3] after:transition-all after:duration-300 hover:after:w-full'>
          Home
        </li>
        <li className='relative font-semibold text-[#6B4E71] cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#D977A3] after:transition-all after:duration-300 hover:after:w-full'>
          Contact
        </li>
        <li className='relative font-semibold text-[#6B4E71] cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#D977A3] after:transition-all after:duration-300 hover:after:w-full'>
          About
        </li>
      </ul>
    </nav>
  );
}
export default Navbar;
