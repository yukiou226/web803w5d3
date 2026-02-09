import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Container, Button, Table } from 'reactstrap';
import Navbar from './Navbar';

class InventoryList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      inventories: [],
      loading: true
    };
  }

  componentDidMount() {
    this.fetchInventories();
  }

  async fetchInventories() {
    try {
      const response = await fetch('http://localhost:8080/api/inventories');
      const data = await response.json();
      this.setState({ inventories: data, loading: false });
    } catch (error) {
      console.error('Error fetching inventories:', error);
      this.setState({ loading: false });
    }
  }

  async removeInventory(id) {
    try {
      await fetch(`http://localhost:8080/api/inventory/${id}`, {
        method: 'DELETE'
      });
      const inventories = this.state.inventories.filter(inv => inv._id !== id);
      this.setState({ inventories });
    } catch (error) {
      console.error('Error deleting inventory:', error);
    }
  }

  render() {
    const { inventories, loading } = this.state;

    if (loading) {
      return (
        <div>
          <Navbar />
          <Container>
            <p>Loading...</p>
          </Container>
        </div>
      );
    }

    const inventoryRows = inventories.map(inventory => (
      <tr key={inventory._id}>
        <td>{inventory.prodname}</td>
        <td>{inventory.qty}</td>
        <td>{inventory.price}</td>
        <td>{inventory.status}</td>
        <td>
          <Link to={`/inventory/${inventory._id}`}>
            <Button color="warning" size="sm">Edit</Button>
          </Link>
          {' '}
          <Button 
            color="danger" 
            size="sm" 
            onClick={() => this.removeInventory(inventory._id)}
          >
            Delete
          </Button>
        </td>
      </tr>
    ));

    return (
      <div>
        <Navbar />
        <Container>
          <Link to="/inventory/new">
            <Button color="success" className="mb-3">Add Inventory</Button>
          </Link>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventoryRows}
            </tbody>
          </Table>
        </Container>
      </div>
    );
  }
}

export default InventoryList;
