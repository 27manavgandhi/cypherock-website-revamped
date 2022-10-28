import React from "react";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import NewsletterSubscriptionBox from "@components/Common/NewsletterSubscriptionBox";

import { Grid } from "@mui/material";

export default function Newsletters({ posts }) {
  const [sortedIndices, setSortedIndices] = React.useState([]);

  React.useEffect(() => {
    let dates = [];
    console.log(posts);
    posts.map((post, index) => {
      const { frontmatter } = post;
      dates.push([index, new Date(frontmatter.date)]);
    });

    dates.sort(function (a, b) {
      return b[1] - a[1];
    });

    setSortedIndices([...dates]);
  }, []);

  return (
    <div className="total-container">
      <div className="blog-frame">
        <div className="blog-frame__container-div">
          <div className="newsletter-heading-div">
            <h1 className={"newsletter-heading"}>Cypherock Newsletter</h1>
            <div className="newsletter-signup-container">
              <NewsletterSubscriptionBox />
            </div>
          </div>
          {sortedIndices.map((indice, index) => {
            if (index === 0) {
              const { frontmatter, url } = posts[indice[0]];

              return (
                <div
                  className="container-fluid newsletter-container"
                  key={frontmatter.title}
                >
                  <a className="blog-card blog-card-sm row" href={url}>
                    <div
                      className="preview-image__div-sm preview-image__bg col-md-6"
                      style={{
                        backgroundImage: `url("${frontmatter.heroImage}")`,
                      }}
                    ></div>
                    <div className="col-md-6 blog-preview__div blog-preview__div-sm">
                      <div className="blog-preview__heading">
                        {frontmatter.title}
                      </div>
                      <div className="blog-preview__profile">
                        <div
                          className="blog-preview__profile-label"
                          style={{ marginLeft: 0 }}
                        >
                          {frontmatter.date}
                        </div>
                      </div>
                      <a className="open-blog__button cool-link" href={url}>
                        <OpenInNewIcon
                          style={{
                            fill: "#DAA147",
                            fontSize: "30px",
                            marginTop: -3,
                          }}
                        />
                        <span style={{ marginLeft: "20px" }}>Know More</span>
                      </a>
                    </div>
                  </a>
                </div>
              );
            }
          })}

          <div className={"blogs-menu"}>
            <Grid
              container
              spacing={3}
              style={{ padding: "20px 0px !important" }}
            >
              {sortedIndices.map((indice, index) => {
                if (index !== 0) {
                  const { frontmatter, url } = posts[indice[0]];

                  return (
                    <Grid item sm={6} xs={12} key={url}>
                      <div
                        className="sample-post"
                        style={{
                          background: `url(${frontmatter.heroImage})`,
                        }}
                      >
                        <a className="post-content" href={url}>
                          <h3 className="post-text">{frontmatter.title}</h3>
                          <p className="post-text" style={{ color: "#E0B36A" }}>
                            {frontmatter.date}
                          </p>
                          <a href={url} className="post-link cool-link">
                            {" "}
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
  );
}
