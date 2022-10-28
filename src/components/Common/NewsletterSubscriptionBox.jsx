import React from "react";
import { CircularProgress } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

import axios from "axios";

function Alert(props) {
  return <MuiAlert elevation={6} variant="filled" {...props} />;
}

const PREFIX = "NewsletterSubscriptionBox";

const classes = {
  container: `${PREFIX}-container`,
  input: `${PREFIX}-input`,
  inputSm: `${PREFIX}-inputSm`,
  button: `${PREFIX}-button`,
  buttonSm: `${PREFIX}-buttonSm`,
};

const NewsletterSubscriptionBox = ({ variant, size }) => {
  const [email, setEmail] = React.useState("");
  const [isLoading, setLoading] = React.useState(false);

  const [snackbar, setSnackbar] = React.useState({
    open: false,
    severity: "success",
    message: "",
  });

  const handleCloseSnackbar = () => {
    setSnackbar({
      ...snackbar,
      open: false,
    });
  };

  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      subscribe();
    }
  };

  const subscribe = () => {
    if (!email) {
      setSnackbar({
        ...snackbar,
        open: true,
        severity: "error",
        message: "Please enter your email and try again",
      });
      return;
    }
    setLoading(true);

    var data = {
      email: email,
    };

    var config = {
      method: "post",
      url: "https://quiz.cypherock.com/contact-list",
      data: data,
    };

    axios(config)
      .then(function (response) {
        console.info(JSON.stringify(response.data));
        if (response?.data?.status !== 1) {
          throw new Error("Status 0 from server");
        }

        setSnackbar({
          ...snackbar,
          open: true,
          severity: "success",
          message: "Successfully Subscribed. Thanks for Subscribing :)",
        });
        localStorage.setItem("subs", true);
        setLoading(false);
        setEmail("");
      })
      .catch(function (error) {
        console.error(error);
        setSnackbar({
          ...snackbar,
          open: true,
          severity: "error",
          message: "Some Error Occured. Please Try Again Later :(",
        });
        setLoading(false);
        setEmail("");
      });
  };

  return (
    <>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={2500}
        onClose={handleCloseSnackbar}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
      <div className={classes.container}>
        <input
          onChange={handleChange}
          value={email}
          className={size === "sm" ? classes.inputSm : classes.input}
          placeholder="Your Email"
          disabled={isLoading}
          onKeyDown={onKeyDown}
          style={
            variant === "white"
              ? {
                  backgroundColor: "#fff",
                }
              : undefined
          }
        />
        <div>
          <button
            className={size === "sm" ? classes.buttonSm : classes.button}
            onClick={subscribe}
            disabled={isLoading}
          >
            {isLoading ? (
              <CircularProgress size={25} style={{ color: "#fff" }} />
            ) : (
              "Subscribe"
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default NewsletterSubscriptionBox;
