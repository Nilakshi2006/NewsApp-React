import React, { Component } from 'react'

export class NavBar extends Component {
  categories = [
    { label: 'General', value: 'general' },
    { label: 'Business', value: 'business' },
    { label: 'Entertainment', value: 'entertainment' },
    { label: 'Health', value: 'health' },
    { label: 'Science', value: 'science' },
    { label: 'Sports', value: 'sports' },
    { label: 'Technology', value: 'technology' }
  ];

  render() {
    const { selectedCategory, onCategoryChange } = this.props;
    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">NEWSAXIS</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {this.categories.map((category) => (
                <li className="nav-item" key={category.value}>
                  <button
                    type="button"
                    className={`nav-link btn btn-link ${selectedCategory === category.value ? 'active' : ''}`}
                    onClick={() => onCategoryChange(category.value)}
                  >
                    {category.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    )
  }
}

export default NavBar
