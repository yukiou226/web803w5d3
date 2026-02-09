import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Navbar as BootstrapNavbar, NavbarBrand, Nav, NavItem, NavLink } from 'reactstrap';

class Navbar extends Component {
  render() {
    return (
      <BootstrapNavbar color="light" light expand="md">
        <NavbarBrand tag={Link} to="/">Home</NavbarBrand>
        <Nav className="ms-auto" navbar>
          <NavItem>
            <NavLink tag={Link} to="/inventories">Inventory List</NavLink>
          </NavItem>
        </Nav>
      </BootstrapNavbar>
    );
  }
}

export default Navbar;
