import express from "express";
import querystring from "querystring";
import { handler as ssrHandler } from "./dist/server/entry.mjs";
import redirects from "./redirects.js";

const app = express();

app.use(express.static("dist/client/"));

app.get("*", (req, res, next) => {
  const fullUrl = req.protocol + "://" + req.hostname + req.originalUrl;

  let url = new URL(fullUrl);
  if (url.pathname === "") {
    url.pathname = "/";
  }

  if (redirects) {
    const redirect = redirects[url.pathname];
    let qString = "";

    const parsedQuery = querystring.encode(req.query);
    if (parsedQuery) {
      qString = "?" + parsedQuery;
    }

    if (redirect && redirect.destination) {
      if (redirect.permanent) {
        return res.redirect(301, redirect.destination + qString);
      } else {
        return res.redirect(302, redirect.destination + qString);
      }
    }
  }

  if (url.pathname.endsWith("/") && url.pathname !== "/") {
    const newUrl = url.pathname.slice(0, url.pathname.length - 1) + url.search;
    return res.redirect(301, url.origin + newUrl);
  }

  next();
});

app.use(ssrHandler);

app.use((req, res, next) => {
  req.url = "/404";
  return ssrHandler(req, res, next);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`> Read on http://localhost:${PORT}`);
});
