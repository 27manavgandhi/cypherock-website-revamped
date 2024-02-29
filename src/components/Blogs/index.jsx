import React from 'react';

export default function Blogs({ posts }) {
  const [sortedIndicies, setSortedIndicies] = React.useState([]);
  const [filteredIndicies, setFilteredIndicies] = React.useState([]);

  React.useEffect(() => {
    let dates = [];

    posts
      .filter(post => !post.frontmatter.hideListing)
      .map((post, index) => {
        const { frontmatter: meta } = post;
        const datex = meta.date + ' 00:00:00';
        dates.push([index, new Date(datex)]);
      });

    dates.sort(function (a, b) {
      return b[1] - a[1];
    });

    setSortedIndicies([...dates]);
    setFilteredIndicies([...dates]);
  }, []);

  const handleSearch = term => {
    const searchTerm = term.trim().toLowerCase();
    setFilteredIndicies(
      sortedIndicies.filter(
        indice =>
          posts[indice[0]].frontmatter.title
            ?.toLowerCase()
            .includes(searchTerm) ||
          posts[indice[0]].frontmatter.description
            ?.toLowerCase()
            .includes(searchTerm)
      )
    );
  };

  return (
    <main>
      <div className="total-container">
        <div className="blog-frame">
          <div className="blog-heading-div">
            <h1 className="cypherock-blog-heading">Blogs</h1>
          </div>
          <div className={'blogs-menu'}>
            <div className="blog-filters-container">
              <div className="blog-search-input-container">
                <input
                  placeholder="Search..."
                  onChange={e => handleSearch(e.target.value)}
                />
                <img src="/assets/icons/search.svg" alt="Search" />
              </div>
            </div>
            {/*
                <StyledTabs value={value} onChange={handleChange} aria-label="styled tabs example">
                  <StyledTab label="All" />
                  <StyledTab label="Products" />
                  <StyledTab label="Company" />
                </StyledTabs>
              */}

            {filteredIndicies.length ? (
              <div className="blogs-list">
                {filteredIndicies.map((indice, index) => {
                  const { url, frontmatter: meta } = posts[indice[0]];
                  return (
                    <div className="sample-post" key={url}>
                      <div className="post-text-container">
                        <div>
                          <a href={url}>
                            <h3 className="post-text">
                              {meta.title?.slice(0, 85)}
                              {meta.title?.length > 85 ? '...' : ''}
                            </h3>
                          </a>
                          <p className="post-text post-description">
                            {meta.description?.slice(0, 250)}
                            {meta.description?.length > 250 ? '...' : ''}
                          </p>
                        </div>
                        <div className="post-details">
                          <div className="blog-date-and-readtime">
                            {/*<p className="post-text">{meta.date}</p>*/}
                            <span className="bullet" />
                            <p className="post-text">
                              {meta.readTime} min read
                            </p>
                            {/*<span className="bullet" />*/}
                          </div>
                          <p className="post-text">-{meta.creator}</p>
                        </div>
                      </div>
                      <img
                        className="post-thumbnail"
                        src={meta.heroImage}
                        alt={meta.title}
                      />
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="blog-not-found-container">
                <p>Nothing Found!</p>
                <p>Try searching different keyword</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
