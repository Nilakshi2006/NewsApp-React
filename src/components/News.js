import React, { Component } from 'react'
import NewsItem from './NewsItem'

export class News extends Component {
  articles = [
    {
      source: { id: null, name: 'BBC News' },
      author: 'Jane Doe',
      title: 'Global Climate Summit Yields New Green Energy Deals',
      description: 'World leaders agreed on new clean energy targets and funding for sustainable transport.',
      content: 'Delegates negotiated new renewable energy targets, with specific commitments for solar and wind expansion across 20 countries.',
      url: 'https://www.bbc.com/news/climate-summit-green-energy',
      urlToImage: 'https://picsum.photos/seed/news1/640/360',
      publishedAt: '2026-07-05T08:15:00Z',
      category: 'science'
    },
    {
      source: { id: null, name: 'Reuters' },
      author: 'Amit Patel',
      title: 'Stock Markets Rally on Strong Tech Earnings',
      description: 'Investors cheered better-than-expected reports from leading software and chip firms.',
      content: 'Major indexes rose after earnings beat expectations, led by semiconductor stocks and cloud services revenue growth.',
      url: 'https://www.reuters.com/finance/markets/stock-market-tech-rally-2026-07-05/',
      urlToImage: 'https://picsum.photos/seed/news2/640/360',
      publishedAt: '2026-07-05T09:40:00Z',
      category: 'business'
    },
    {
      source: { id: null, name: 'CNN' },
      author: 'Priya Shah',
      title: 'Championship Win Sparks Celebration in Local Community',
      description: 'Fans poured into the streets after the underdog team won the national title in a thrilling finish.',
      content: 'Community leaders praised the athletes and organized a victory parade, highlighting the team’s decade-long journey to the title.',
      url: 'https://www.cnn.com/sports/championship-win-celebration',
      urlToImage: 'https://picsum.photos/seed/news3/640/360',
      publishedAt: '2026-07-04T18:20:00Z',
      category: 'sports'
    },
    {
      source: { id: null, name: 'The Verge' },
      author: 'Michael Green',
      title: 'New Smartphone Launch Promises Faster Charging and Brighter Display',
      description: 'The latest flagship device also includes upgraded cameras and smarter AI features.',
      content: 'The new model brings a larger OLED screen, a faster charging system, and an advanced on-device assistant for smarter workflows.',
      url: 'https://www.theverge.com/2026/07/new-smartphone-fast-charging',
      urlToImage: 'https://picsum.photos/seed/news4/640/360',
      publishedAt: '2026-07-03T11:35:00Z',
      category: 'technology'
    },
    {
      source: { id: null, name: 'Hollywood Reporter' },
      author: 'Sara Collins',
      title: 'Summer Blockbuster Breaks Opening Weekend Records',
      description: 'The new action-adventure film is dominating theaters worldwide and drawing rave reviews.',
      content: 'Box office receipts topped projections, with critics praising the film’s visuals and lead performances.',
      url: 'https://www.hollywoodreporter.com/movies/movie-news/summer-blockbuster-breaking-records',
      urlToImage: 'https://picsum.photos/seed/news5/640/360',
      publishedAt: '2026-07-02T14:50:00Z',
      category: 'entertainment'
    },
    {
      source: { id: null, name: 'Healthline' },
      author: 'Laura Kim',
      title: 'New Study Shows Benefits of Daily Walking for Heart Health',
      description: 'Experts recommend at least 30 minutes of steady walking to reduce cardiovascular risk.',
      url: 'https://www.healthline.com/health/daily-walking-heart-health',
      urlToImage: 'https://healthline.com/images/walking-benefits.jpg',
      publishedAt: '2026-07-01T07:10:00Z',
      category: 'health'
    },
    {
      source: { id: null, name: 'TechCrunch' },
      author: 'Nina Rodriguez',
      title: 'Startups Pitch New AI Tools for Remote Work',
      description: 'Investors are backing platforms that automate collaboration, security, and meeting summaries.',
      url: 'https://techcrunch.com/2026/07/ai-tools-remote-work/',
      urlToImage: 'https://techcrunch.com/images/ai-remote-work.jpg',
      publishedAt: '2026-06-30T12:00:00Z',
      category: 'technology'
    },
    {
      source: { id: null, name: 'ESPN' },
      author: 'Chris Lee',
      title: 'Tennis Star Wins Grand Slam After Five-Set Thriller',
      description: 'The champion sealed the victory with a dramatic comeback in the final set.',
      url: 'https://www.espn.com/tennis/grand-slam-thriller',
      urlToImage: 'https://a3.espncdn.com/tennis.jpg',
      publishedAt: '2026-06-29T20:45:00Z',
      category: 'sports'
    },
    {
      source: { id: null, name: 'Bloomberg' },
      author: 'Rebecca Sun',
      title: 'Renewable Energy Investments Reach Record Levels',
      description: 'Governments and corporations are pouring billions into solar and wind infrastructure.',
      url: 'https://www.bloomberg.com/news/renewable-investments-record',
      urlToImage: 'https://www.bloomberg.com/images/renewable-energy.jpg',
      publishedAt: '2026-06-28T10:30:00Z',
      category: 'business'
    },
    {
      source: { id: null, name: 'Variety' },
      author: 'Noah Turner',
      title: 'Award Season Predictions: Who Will Take Home the Top Prizes?',
      description: 'Critics weigh in on the most likely favorites ahead of this year’s major award gala.',
      url: 'https://variety.com/2026/awards-season-predictions',
      urlToImage: 'https://variety.com/images/award-show.jpg',
      publishedAt: '2026-06-27T09:55:00Z',
      category: 'entertainment'
    }
  ]

  constructor() {
    super();
    this.state = {
      articles: this.articles,
      loading: false
    }
  }

  getFilteredArticles() {
    if (!this.props.category || this.props.category === 'general') {
      return this.state.articles;
    }
    return this.state.articles.filter(article => article.category === this.props.category);
  }

  formatCategoryName(name) {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  render() {
    const filteredArticles = this.getFilteredArticles();
    const currentCategory = this.formatCategoryName(this.props.category || 'general');

    return (
      <div className='container my-4'>
        <h2 className='mb-4'>NEWSAXIS - {currentCategory} Headlines</h2>
        <div className='row gy-4'>
          {filteredArticles.map((element) => {
            return (
              <div className='col-md-4' key={element.url}>
                <NewsItem
                  title={element.title}
                  description={element.description}
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                  source={element.source.name}
                  author={element.author}
                  publishedAt={element.publishedAt}
                />
              </div>
            )
          })}
        </div>
      </div>
    )
  }
}

export default News
