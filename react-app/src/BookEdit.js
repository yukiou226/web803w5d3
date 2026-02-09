import React, { Component } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Container, Form, FormGroup, Label, Input, Button } from 'reactstrap';

// Wrapper component to use hooks in class component
function BookEditWrapper() {
  const navigate = useNavigate();
  const { id } = useParams();
  return <BookEdit key={id} navigate={navigate} id={id} />;
}

class BookEdit extends Component {
  constructor(props) {
    super(props);
    this.state = {
      item: {
        title: '',
        author: ''
      },
      loading: false
    };
  }

  componentDidMount() {
    const { id } = this.props;
    if (id && id !== 'new') {
      this.fetchBook(id);
    }
  }

  componentDidUpdate(prevProps) {
    const { id } = this.props;
    if (id && id !== 'new' && id !== prevProps.id) {
      // Reset state when id changes
      this.setState({
        item: {
          title: '',
          author: ''
        },
        loading: true
      });
      this.fetchBook(id);
    }
  }

  async fetchBook(id) {
    if (!id || id === 'new') {
      return;
    }
    
    this.setState({ loading: true });
    try {
      const url = `http://localhost:8080/api/book/${id}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        if (response.status === 404) {
          console.error(`Book with id ${id} not found`);
          alert(`Book not found. Please check if the book exists.`);
        } else {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        this.setState({ loading: false });
        return;
      }
      
      const data = await response.json();
      console.log('Received data from API:', data);
      
      const updatedItem = {
        title: data.title || '',
        author: data.author || '',
        _id: data._id || data.id
      };
      
      console.log('Updated item to set in state:', updatedItem);
      
      this.setState({ 
        item: updatedItem,
        loading: false
      }, () => {
        console.log('State updated, current item:', this.state.item);
      });
    } catch (error) {
      console.error('Error fetching book:', error);
      alert(`Failed to load book: ${error.message}. Make sure the backend server is running on port 8080.`);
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
      const url = 'http://localhost:8080/api/book';
      const method = item._id ? 'PUT' : 'POST';
      
      await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(item)
      });
      
      navigate('/');
    } catch (error) {
      console.error('Error saving book:', error);
    }
  }

  render() {
    const { item, loading } = this.state;
    const { id } = this.props;
    const title = id === 'new' ? 'Add Book' : 'Edit Book';

    if (loading) {
      return (
        <Container>
          <p>Loading book data...</p>
        </Container>
      );
    }

    return (
      <Container>
        <h1>{title}</h1>
        <Form onSubmit={this.handleSubmit}>
          <FormGroup>
            <Label for="title">Book Title</Label>
            <Input
              type="text"
              name="title"
              id="title"
              value={item.title || ''}
              onChange={this.handleChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label for="author">Author</Label>
            <Input
              type="text"
              name="author"
              id="author"
              value={item.author || ''}
              onChange={this.handleChange}
              required
            />
          </FormGroup>
          <Button color="primary" type="submit">Save</Button>
          {' '}
          <Button 
            color="secondary" 
            onClick={() => this.props.navigate('/')}
          >
            Cancel
          </Button>
        </Form>
      </Container>
    );
  }
}

export default BookEditWrapper;
