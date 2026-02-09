import React, { Component } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Container, Form, FormGroup, Label, Input, Button } from 'reactstrap';
import Navbar from './Navbar';

// Wrapper component to use hooks in class component
function InventoryEditWrapper() {
  const navigate = useNavigate();
  const { id } = useParams();
  return <InventoryEdit key={id} navigate={navigate} id={id} />;
}

class InventoryEdit extends Component {
  constructor(props) {
    super(props);
    this.state = {
      item: {
        prodname: '',
        qty: '',
        price: '',
        status: ''
      },
      loading: false
    };
  }

  componentDidMount() {
    const { id } = this.props;
    if (id && id !== 'new') {
      this.fetchInventory(id);
    }
  }

  componentDidUpdate(prevProps) {
    const { id } = this.props;
    if (id && id !== 'new' && id !== prevProps.id) {
      // Reset state when id changes
      this.setState({
        item: {
          prodname: '',
          qty: '',
          price: '',
          status: ''
        },
        loading: true
      });
      this.fetchInventory(id);
    }
  }

  async fetchInventory(id) {
    if (!id || id === 'new') {
      return;
    }
    
    this.setState({ loading: true });
    try {
      const url = `http://localhost:8080/api/inventory/${id}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        if (response.status === 404) {
          console.error(`Inventory with id ${id} not found`);
          alert(`Inventory item not found. Please check if the item exists.`);
        } else {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        this.setState({ loading: false });
        return;
      }
      
      const data = await response.json();
      console.log('Received data from API:', data); // Debug log
      
      const updatedItem = {
        prodname: data.prodname || '',
        qty: data.qty !== undefined && data.qty !== null ? String(data.qty) : '',
        price: data.price !== undefined && data.price !== null ? String(data.price) : '',
        status: data.status || '',
        _id: data._id || data.id
      };
      
      console.log('Updated item to set in state:', updatedItem); // Debug log
      
      this.setState({ 
        item: updatedItem,
        loading: false
      }, () => {
        console.log('State updated, current item:', this.state.item); // Debug log after state update
      });
    } catch (error) {
      console.error('Error fetching inventory:', error);
      alert(`Failed to load inventory: ${error.message}. Make sure the backend server is running on port 8080.`);
      this.setState({ loading: false });
    }
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      item: {
        ...this.state.item,
        [name]: value
      }
    });
  }

  handleSubmit = async (e) => {
    e.preventDefault();
    const { navigate } = this.props;
    const { item } = this.state;
    
    try {
      const url = 'http://localhost:8080/api/inventory';
      const method = item._id ? 'PUT' : 'POST';
      
      // Convert string values back to numbers for qty and price
      const submitData = {
        ...item,
        qty: item.qty ? Number(item.qty) : 0,
        price: item.price ? Number(item.price) : 0
      };
      
      await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submitData)
      });
      
      navigate('/inventories');
    } catch (error) {
      console.error('Error saving inventory:', error);
    }
  }

  render() {
    const { item, loading } = this.state;
    const { id } = this.props;
    const title = id === 'new' ? 'Add Inventory' : 'Edit Inventory';

    if (loading) {
      return (
        <div>
          <Navbar />
          <Container>
            <p>Loading inventory data...</p>
          </Container>
        </div>
      );
    }

    return (
      <div>
        <Navbar />
        <Container>
          <h1>{title}</h1>
          <Form onSubmit={this.handleSubmit}>
            <FormGroup>
              <Label for="prodname">Product Name</Label>
              <Input
                type="text"
                name="prodname"
                id="prodname"
                value={item.prodname || ''}
                onChange={this.handleChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label for="qty">Quantity</Label>
              <Input
                type="number"
                name="qty"
                id="qty"
                value={item.qty || ''}
                onChange={this.handleChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label for="price">Price</Label>
              <Input
                type="number"
                step="0.01"
                name="price"
                id="price"
                value={item.price || ''}
                onChange={this.handleChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label for="status">Status</Label>
              <Input
                type="text"
                name="status"
                id="status"
                value={item.status || ''}
                onChange={this.handleChange}
                required
              />
            </FormGroup>
            <Button color="primary" type="submit">Save</Button>
            {' '}
            <Button 
              color="secondary" 
              onClick={() => this.props.navigate('/inventories')}
            >
              Cancel
            </Button>
          </Form>
        </Container>
      </div>
    );
  }
}

export default InventoryEditWrapper;
