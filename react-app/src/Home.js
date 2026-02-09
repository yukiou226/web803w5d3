import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Container, Button } from 'reactstrap';
import Navbar from './Navbar';

class Home extends Component {
  render() {
    return (
      <div>
        <Navbar />
        <Container>
          <h1>Welcome to Inventory Management</h1>
          <Link to="/inventories">
            <Button color="primary" size="lg">Manage Inventory List</Button>
          </Link>
        </Container>
      </div>
    );
  }
}

export default Home;
