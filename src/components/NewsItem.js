import React, { Component } from 'react'

const DEFAULT_IMAGE = 'https://via.placeholder.com/640x360.png?text=No+Image+Available';

export class NewsItem extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showMore: false
    };
    this.toggleShowMore = this.toggleShowMore.bind(this);
  }

  toggleShowMore() {
    this.setState((prevState) => ({ showMore: !prevState.showMore }));
  }

  render() {
    let { title, description, imageUrl, source, author, publishedAt, content } = this.props;
    const imageSrc = imageUrl || DEFAULT_IMAGE;
    return (
      <div className="my-3">
        <div className="card h-100 shadow-sm">
          <img
            src={imageSrc}
            className="card-img-top"
            alt={title}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = DEFAULT_IMAGE;
            }}
          />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title">{title}</h5>
            <p className="card-text text-muted small mb-2">
              {source && <span>{source}</span>}
              {author ? ` • ${author}` : ''}
            </p>
            <p className="card-text">{description}</p>
            {this.state.showMore && (
              <p className="card-text text-secondary mt-2">{content || 'More details about this news item are not available.'}</p>
            )}
            <p className="card-text mt-auto small text-secondary">{new Date(publishedAt).toLocaleString()}</p>
            <button type="button" className="btn btn-sm btn-primary mt-2" onClick={this.toggleShowMore}>
              {this.state.showMore ? 'Show Less' : 'Read More'}
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default NewsItem
