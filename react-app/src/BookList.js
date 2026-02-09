import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Container, Button, Table } from 'reactstrap';

class BookList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      books: [],
      loading: true
    };
  }

  componentDidMount() {
    this.fetchBooks();
  }

  async fetchBooks() {
    try {
      const response = await fetch('http://localhost:8080/api/books');
      const data = await response.json();
      this.setState({ books: data, loading: false });
    } catch (error) {
      console.error('Error fetching books:', error);
      this.setState({ loading: false });
    }
  }

  async removeBook(id) {
    try {
      await fetch(`http://localhost:8080/api/book/${id}`, {
        method: 'DELETE'
      });
      const books = this.state.books.filter(book => book._id !== id);
      this.setState({ books });
    } catch (error) {
      console.error('Error deleting book:', error);
    }
  }

  render() {
    const { books, loading } = this.state;

    if (loading) {
      return (
        <Container>
          <p>Loading...</p>
        </Container>
      );
    }

    const bookRows = books.map(book => (
      <tr key={book._id}>
        <td>{book.title}</td>
        <td>{book.author}</td>
        <td>
          <Link to={`/book/${book._id}`}>
            <Button color="warning" size="sm">Edit</Button>
          </Link>
          {' '}
          <Button 
            color="danger" 
            size="sm" 
            onClick={() => this.removeBook(book._id)}
          >
            Delete
          </Button>
        </td>
      </tr>
    ));

    return (
      <Container>
        <div style={{ marginTop: '20px', marginBottom: '20px' }}>
          <Link to="/book/new">
            <Button color="success">Add Book</Button>
          </Link>
        </div>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Book Title</th>
              <th>Author</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookRows}
          </tbody>
        </Table>
      </Container>
    );
  }
}

export default BookList;
