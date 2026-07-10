import React from 'react';
import { NavLink } from 'react-router-dom';
import './ComosNavLink.css';

const ComosNavLink = () => {
  return (
    <div className="navbar">
      <NavLink to="/product">Product</NavLink>

      <NavLink to="/product/create">
        Create Product
      </NavLink>

      <NavLink to="/user">User</NavLink>

      <NavLink to="/user/create">
        Create User
      </NavLink>

      <NavLink to="/school">School</NavLink>

      <NavLink to="/school/create">
        Create School
      </NavLink>
    </div>
  );
};

export default ComosNavLink;