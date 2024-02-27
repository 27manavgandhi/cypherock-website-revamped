import React from 'react';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

import { Grid } from '@mui/material';

export default function Blogs({ posts }) {
  const [sortedIndices, setSortedIndices] = React.useState([]);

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

    setSortedIndices([...dates]);
  }, []);

  return (
    <main>
      <div className="total-container">
        <div className="blog-frame">
          <div className="blog-frame__container-div">
            <div className="blog-heading-div">
              <h1 className={'blog-heading'}>Cypherock Blog</h1>
            </div>
            {sortedIndices.map((indice, index) => {
              if (index === 0) {
                const { url, frontmatter: meta } = posts[indice[0]];

                return (
                  <div
                    className="container-fluid blog-container"
                    key={meta.title}
                  >
                    <a className="blog-card row" href={url}>
                      <div className="preview-image__div col-md-6">
                        <img
                          src={meta.heroImage}
                          className="blog-preview__avatar"
                        />
                      </div>
                      <div className="col-md-6 blog-preview__div">
                        <div className="blog-preview__profile">
                          <img
                            src={meta.creatorImg}
                            variant="avatar"
                            className="avatar_image"
                          />
                          <div className="blog-preview__profile-label">
                            {meta.creator} on {meta.date}
                          </div>
                          <div className="blog-time__limit">
                            <img src="/assets/images/blogs/timer.svg" />
                            <span style={{ marginLeft: '5px' }}>
                              {meta.readTime} min read
                            </span>
                          </div>
                        </div>
                        <div className="blog-preview__heading">
                          {meta.title}
                        </div>
                        <div className="short-text__div">
                          <div className="short-text">{meta.description}</div>
                        </div>
                        <a className="open-blog__button cool-link" href={url}>
                          <OpenInNewIcon
                            style={{
                              fill: '#DAA147',
                              fontSize: '30px',
                              marginTop: -3
                            }}
                          />
                          <span style={{ marginLeft: '20px' }}>Know More</span>
                        </a>
                      </div>
                    </a>
                  </div>
                );
              }
            })}

            <div className={'blogs-menu'}>
              {/*
                <StyledTabs value={value} onChange={handleChange} aria-label="styled tabs example">
                  <StyledTab label="All" />
                  <StyledTab label="Products" />
                  <StyledTab label="Company" />
                </StyledTabs>
              */}
              <Grid
                container
                spacing={3}
                style={{ padding: '20px 0px !important' }}
              >
                {sortedIndices.map((indice, index) => {
                  if (index !== 0) {
                    const { url, frontmatter: meta } = posts[indice[0]];

                    return (
                      <Grid item sm={6} xs={12} key={url}>
                        <div
                          className="sample-post"
                          style={{ background: `url(${meta.heroImage})` }}
                        >
                          <a className="post-content" href={url}>
                            <h3 className="post-text">{meta.title}</h3>
                            <p
                              className="post-text"
                              style={{ color: '#E0B36A' }}
                            >
                              {meta.date}
                            </p>
                            <p className="post-text">{meta.description}</p>
                            <a href={url} className="post-link cool-link">
                              {' '}
                              Read More
                              <ArrowRightAltIcon className="read-more-arrow" />
                            </a>
                          </a>
                        </div>
                      </Grid>
                    );
                  }
                })}
              </Grid>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
