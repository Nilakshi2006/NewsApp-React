import './App.css';
import React, { Component } from 'react'
import NavBar from './components/NavBar';
import News from './components/News';

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      category: 'general'
    };
    this.handleCategoryChange = this.handleCategoryChange.bind(this);
  }

  handleCategoryChange(category) {
    this.setState({ category });
  }

  render() {
    return (
      <>
        <NavBar
          selectedCategory={this.state.category}
          onCategoryChange={this.handleCategoryChange}
        />
        <News category={this.state.category} />
      </>
    )
  }
}
