import React from 'react';
import './Navbar.css';
import navlogo from '../../assets/nav-logo.svg';
import navuser from '../../assets/nav-profile.svg';

const Navbar = () => {
  return (
    <div className='navbar'>
      <img src={navlogo} alt="Logo" className='nav-logo' />
      <img src={navuser} alt="User" className='nav-user' />
    </div>
  );
};

export default Navbar;
