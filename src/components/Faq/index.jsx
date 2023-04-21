import React from "react";

import DarkExpand from "@assets/icons/darkexpand";
import DarkCollapse from "@assets/icons/darkcollapse";

// Material UI Imports
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import { Grid, styled } from "@mui/material";
import TextField from "@mui/material/TextField";

const Accordion = styled(MuiAccordion)({
  margin: "1.5rem 0rem",
  background: "rgba(0,0,0,0)",
  color: "#FFFFFF",
  border: "1px solid rgba(0, 0, 0, .125)",
  boxShadow: "none",
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&:before": {
    display: "none",
  },
  "& .Mui-expanded": {
    margin: "auto",
  },
});

const AccordionSummary = styled(MuiAccordionSummary)({
  backgroundColor: "rgba(0,0,0,0)",
  borderBottom: "1px solid rgba(0, 0, 0, .125)",
  marginBottom: -1,
  minHeight: 56,
  "& .Mui-expanded": {
    minHeight: 56,
  },
  "& .MuiAccordionSummary-content": {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    "&$expanded": {
      margin: "12px 0",
    },
  },
});

const AccordionDetails = styled(MuiAccordionDetails)(() => ({
  padding: "16px",
  borderBottom: "0.5px solid rgba(255,255,255,0.4)",
  "& p": {
    marginBottom: "1rem",
  },
}));

const CssTextField = styled(TextField)({
  "& label.Mui-focused": {
    color: "rgba(255,255,255,0.5)",
  },
  "& .MuiInput-underline:after": {
    borderBottomColor: "rgba(255,255,255,0.5)",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#1A1919",
    },
    "&:hover fieldset": {
      borderColor: "rgba(255,255,255,0.4)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "rgba(255,255,255,0.5)",
    },
    color: "#FFFFFF",
  },
  input: {
    color: "#FFFFFF",
  },
});

const originalFaqs = [
  {
    question: "How is it different from other hardware wallets?",
    answer: (
      <div>
        <p>
          All of the other hardware wallets require you to store a seed phrase
          on a piece of paper which is extremely risky for your Crypto private
          keys. Cypherock X1 does not require you to store your seed phrases
          anywhere since the Crypto private keys itself does not have loss and
          theft risks anymore due to the unique 2-of-5 architecture.
        </p>

        <p>
          All of the other hardware wallets require you to store a seed phrase
          on a piece of paper which is extremely risky for your Crypto private
          keys. Cypherock X1 does not require you to store your seed phrases
          anywhere since the Crypto private keys itself does not have loss and
          theft risks anymore due to the unique 2-of-5 architecture.
        </p>

        <p>
          There is no way to carry out inheritance of your assets/old safely and
          securely with other hardware wallets. Cypherock enables World’s first
          Inheritance service with your Cypherock X1 wallet that allows you to
          transfer your Crypto to your nominee without compromising privacy and
          control. Even we as a company will not be able to access your Crypto.
          The inheritance service is going to be launched soon.
        </p>
      </div>
    ),
  },
  {
    question: "Why do I need a hardware solution over a software solution?",
    answer: (
      <div>
        The Cypherock X1 device has chosen a hardware based approach to protect
        you from all kinds of online malware & physical attacks. This is
        possible since the whole device is offline at all times and there is no
        single point of failure in storing your Crypto private keys.
        Additionally by using the X1 cards, you don’t need to rely on a paper or
        metal sheet, that leaves your seed phrases or 24 recovery words
        completely exposed to prying eyes. Instead, the X1 cards are protected
        by a PIN you set that can be either stored in different geographic
        locations or given to people you trust.
      </div>
    ),
  },
  {
    question: "Why 2-of-5 Shamir's Secret Sharing (SSS) scheme is chosen?",
    answer: (
      <div>
        After extensive user feedback, 2 out of 5 Shamir’s Secret Sharing was
        found to be the most optimal for most of the users we talked with. We
        may offer a custom m-of-n scheme in the future.
      </div>
    ),
  },
  {
    question:
      "Why not use multisig over SSS for removing a single point of failure?",
    answer: (
      <div>
        Multisig is way too complex to set up for most of the users and is
        blockchain dependent. Not every blockchain has multisig support.
        Shamir’s Secret Sharing provides similar security as that of Multisig
        for all the Cryptocurrencies. In fact, if you want you can still carry
        out multisig transaction with your Cypherock X1 wallet. You read more
        about it on our blog -{" "}
        <a href="/blogs/post-multi-sig-shamir" target="_blank">
          https://www.cypherock.com/blogs/post-multi-sig-shamir
        </a>
      </div>
    ),
  },
  {
    question:
      "If I have a 2 of 4 seed phrase securely stored in\n" +
      "fireproof/waterproof safes, virtually nothing will cause\n" +
      "the writing to degrade on the paper (or steel if I" +
      "mprint it). But can't data corrupt overtime?",
    answer: "",
  },
  {
    question: "Can I backup my other wallets using Cypherock X1?",
    answer: (
      <div>
        Every software, hardware & paper wallet can be secured and backed up
        using Cypherock X1. Though Cypherock X1 is a hardware wallet, it can
        also be used as a backup solution for user’s existing wallets. Check out
        the demo -{" "}
        <a href="https://youtu.be/eD3CZMPumCk">https://youtu.be/eD3CZMPumCk</a>
      </div>
    ),
  },
  {
    question: "How many wallets can I generate/backup?",
    answer:
      "  Cypherock X1 allows you to store up to 4 wallets per\n" +
      "  device. Each wallet can store multiple coins.",
  },
  {
    question:
      "Can the company somehow steal the digital assets/old of the user?",
    answer:
      " It is not possible for the company to steal the\n" +
      " digital assets/old of the users. You can use Cypherock X1\n" +
      " without internet access. The device would need to be\n" +
      " connected to an internet connected device just for\n" +
      " broadcasting the transaction. The private keys need\n" +
      " not ever come in contact with an internet connected\n" +
      " device.",
  },
  {
    question: "What if my X1 wallet gets stolen or lost?",
    answer: (
      <div>
        Your funds are safe as long as any 2 X1 cards are safe. Your Crypto is
        never stored on the X1 wallet. The thief would need a minimum of 2 out
        of the 5 components (4 X1 cards + 1 X1 Wallet) and the PIN that is set
        by you to get their hands on your Crypto. The geographical distribution
        of the secrets stored in the X1 wallet & the 4 X1 cards makes this
        practically impossible. If your X1 wallet is stolen or lost, your Crypto
        is still safe and secure. You can buy another X1 wallet device from us
        and it will work the same as the old one.
      </div>
    ),
  },
  {
    question: "What happens if 3 of the X1 cards are lost and/or broken?",
    answer: "",
  },
  {
    question: "Is it necessary to set up a PIN associated with the wallet?",
    answer: (
      <div>
        It is recommended to set a PIN for your wallets in Cypherock X1,
        especially if you plan to use the Cypherock X1 for making transactions.
        However, setting a PIN is optional and if you are using Cypherock X1 for
        just storing your seed phrases, then you may not set a PIN protection
        for your wallets.
      </div>
    ),
  },
  {
    question: "How can I store my X1 cards?",
    answer: (
      <div>
        The recommended method for storing X1 cards is to keep them separate at
        different locations or distribute them among your trusted individuals.
        As an example, you can keep one at your home, another one in your
        office, another in a bank locker and the last one with your parents or
        any other trusted guardian.
      </div>
    ),
  },
  {
    question: "What if my X1 cards gets stolen or lost?",
    answer: (
      <div>
        As long as you have access to atleast 2 out of the 5 components (4 X1
        cards + 1 X1 Wallet), your funds are secure. In case you are not able to
        locate all of your X1 cards, it is advised to buy another set of 4 X1
        cards to transfer the wallets from the remaining cards to this new set
        of X1 cards, set a new PIN for these wallets and then destroy the old
        set of cards to be sure that no hacker can access your Crypto private
        keys.
      </div>
    ),
  },
];

const NoResultComponent = ({ search }) => {
  return (
    <div className="faq-no-result__container">
      <Typography
        variant={"h5"}
        className="faq-no-result__text"
        component={"div"}
      >
        Have a question that has not been answered? Write to us at{" "}
        <a
          href={`mailto:support@cypherock.com?subject=${encodeURIComponent(
            search
          )}`}
          className="faq-no-result__link"
        >
          support@cypherock.com
        </a>
      </Typography>

      <div className="faq-no-result__btn-container">
        <a
          className="faq-no-result__btn"
          href={`mailto:support@cypherock.com?subject=${encodeURIComponent(
            search
          )}`}
          target="_blank"
        >
          Write Us
        </a>
      </div>
    </div>
  );
};

export default function Faq() {
  const [search, setSearch] = React.useState("");

  const [faqs, setFaqs] = React.useState([...originalFaqs]);

  const [expanded, setExpanded] = React.useState("panel1");

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  React.useEffect(() => {
    const queryResult = originalFaqs.filter((faq) => {
      const ques = faq.question.toUpperCase();
      if (ques.includes(search.toUpperCase())) {
        return faq;
      }
    });

    setFaqs([...queryResult]);
  }, [search]);

  return (
    <div className="total-container">
      <div className="faq-frame">
        <div className="faq-contents">
          <div className="faq-frame__container-div">
            <div className="container-fluid" style={{ padding: "0" }}>
              <div className="faq-background__div">
                <img
                  src="/assets/old/faq-background.png"
                  alt="FAQ background"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="faq-background__contents">
          <div className="faq-background__container-div">
            <div className="faq-background">
              <div className="container-fluid faq-background__container faq-fix-padding">
                <div className="faq-heading">
                  <h1 className="faq-heading__text">
                    Frequently asked questions:
                  </h1>
                </div>
                <div className="faq-input__div">
                  <CssTextField
                    className="faq-input"
                    variant="outlined"
                    placeholder="Search your question....."
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                    }}
                    InputProps={{
                      startAdornment: (
                        <svg
                          className="MuiSvgIcon-root"
                          focusable="false"
                          view-box="0 0 24 24"
                          aria-hidden="true"
                          style={{
                            color: "rgba(255,255,255,0.4)",
                            marginRight: "1rem",
                          }}
                        >
                          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
                        </svg>
                      ),
                    }}
                    id="faq_input"
                  />
                </div>
                <br />
                <Grid container>
                  <Grid item sm={1} />
                  <Grid item xs={12} sm={10}>
                    {faqs.map((faq, index) => {
                      return (
                        faq.answer && (
                          <Accordion
                            square
                            expanded={expanded === `panel${index}`}
                            onChange={handleChange(`panel${index}`)}
                            key={`faq-${index}`}
                          >
                            <AccordionSummary
                              aria-controls={`panel${index}d-content`}
                              id={`panel${index}d-header`}
                            >
                              <Typography
                                variant={"h5"}
                                className={"question-text content"}
                                component={"div"}
                              >
                                {faq.question}
                              </Typography>
                              {expanded === `panel${index}` ? (
                                <DarkCollapse
                                  style={{ fill: "rgba(0,0,0, 0)" }}
                                />
                              ) : (
                                <DarkExpand
                                  style={{ fill: "rgba(0,0,0, 0)" }}
                                />
                              )}
                            </AccordionSummary>
                            <AccordionDetails>
                              <Typography component={"div"}>
                                {faq.answer}
                              </Typography>
                            </AccordionDetails>
                          </Accordion>
                        )
                      );
                    })}
                    <NoResultComponent search={search} />
                  </Grid>
                  <Grid item sm={1} />
                </Grid>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
