import React from 'react';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

import { Grid } from '@mui/material';

export default function Blogs({ posts }) {
  const [sortedIndices, setSortedIndices] = React.useState([]);

  React.useEffect(() => {
    let dates = [];
    posts.map((post, index) => {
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
          <div className="blog-heading-div">
            <h1 className="cypherock-blog-heading">Cypherock Blog</h1>
          </div>
          <div className="blog-menu-container">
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
                  const { url, frontmatter: meta } = posts[indice[0]];

                  return (
                    <Grid item sm={6} xs={12} key={url}>
                      <div
                        className="sample-post"
                        style={{ background: `url(${meta.heroImage})` }}
                      >
                        <a className="post-content" href={url}>
                          <div className="post-text-container">
                            <h3 className="post-text">{meta.title}</h3>
                            <div className="post-details">
                              <p className="post-text">{meta.date}</p>
                              <a href={url} className="post-link cool-link">
                                {' '}
                                Read More
                                <ArrowRightAltIcon className="read-more-arrow" />
                              </a>
                            </div>
                          </div>
                        </a>
                      </div>
                    </Grid>
                  );
                })}
              </Grid>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
