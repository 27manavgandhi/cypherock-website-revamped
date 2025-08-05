import React from 'react';

import DarkExpand from '@assets/icons/darkexpand';
import DarkCollapse from '@assets/icons/darkcollapse';

// Material UI Imports
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { Grid, styled } from '@mui/material';
import TextField from '@mui/material/TextField';
import {
  EstateRecoveryFaqData,
  FAQCoverLandingPage,
  PinRecoveryFaqData,
  PlanPurchaseFaqData
} from '../Common/FAQ';

const Accordion = styled(MuiAccordion)({
  margin: '1.5rem 0rem',
  background: 'rgba(0,0,0,0)',
  color: '#FFFFFF',
  border: '1px solid rgba(0, 0, 0, .125)',
  boxShadow: 'none',
  '&:not(:last-child)': {
    borderBottom: 0
  },
  '&:before': {
    display: 'none'
  },
  '& .Mui-expanded': {
    margin: 'auto'
  }
});

const AccordionSummary = styled(MuiAccordionSummary)({
  backgroundColor: 'rgba(0,0,0,0)',
  borderBottom: '1px solid rgba(0, 0, 0, .125)',
  marginBottom: -1,
  minHeight: 56,
  '& .Mui-expanded': {
    minHeight: 56
  },
  '& .MuiAccordionSummary-content': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '&$expanded': {
      margin: '12px 0'
    }
  }
});

const AccordionDetails = styled(MuiAccordionDetails)(() => ({
  padding: '16px',
  borderBottom: '0.5px solid rgba(255,255,255,0.4)',
  '& p': {
    marginBottom: '1rem'
  },
  '& a': {
    color: '#e0b36a',
    textDecoration: 'none'
  },
  '& a:hover': {
    color: '#aa813e'
  },
  '& ol, & ul': {
    listStyle: 'auto'
  }
}));

const CssTextField = styled(TextField)({
  '& label.Mui-focused': {
    color: 'rgba(255,255,255,0.5)'
  },
  '& .MuiInput-underline:after': {
    borderBottomColor: 'rgba(255,255,255,0.5)'
  },
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: '#1A1919'
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255,255,255,0.4)'
    },
    '&.Mui-focused fieldset': {
      borderColor: 'rgba(255,255,255,0.5)'
    },
    color: '#FFFFFF'
  },
  input: {
    color: '#FFFFFF'
  }
});

const originalFaqs = [
  {
    question: 'Can I interact with NFTs and DeFi on Cypherock X1?',
    answer: (
      <div>
        <p>
          You can interact with NFTs and Defi through Walletconnect. Here is a{' '}
          <a
            href="https://youtu.be/R0g35dKjRtI"
            target="_blank"
            rel="noopener noreferrer"
          >
            {' '}
            video tutorial
          </a>{' '}
          for Defi and here is a{' '}
          <a
            href="https://youtu.be/cibtzk1l9rU"
            target="_blank"
            rel="noopener noreferrer"
          >
            {' '}
            video tutorial
          </a>{' '}
          for NFTs of the same.
        </p>
      </div>
    )
  },
  {
    question: 'Can I still see my seed phrase of the wallet if I want to?',
    answer: (
      <div>
        <p>
          Cypherock X1 allows users to be able to view the seed phrase of any of
          the wallets that are currently being secured. Therefore, having the X1
          Vault and any one of the X1 Cards in possession, a user can view the
          seed phrase and transfer assets to another Crypto wallet of their
          choosing, which is BIP39 compatible. Here is the{' '}
          <a
            href="https://www.youtube.com/watch?v=0W22TcY8MtQ&list=PL0db5IfQ4iyriWCgby_rJKeG31BLoxW7k"
            target="_blank"
            rel="noopener noreferrer"
          >
            video guide
          </a>{' '}
          for the same. To view the seed phrase, you don't even need to connect
          it to the cySync desktop app. You can view the seed phrase by
          connecting the device to a power bank as well.
        </p>
      </div>
    )
  },
  {
    question: 'What happens if Cypherock goes out of business?',
    answer: (
      <div>
        <p>
          There are a few cases and features that take care of our users even if
          the company goes bust:
        </p>
        <ol>
          <li>
            Cypherock X1 is an open-source product that lets developers build on
            top. So, even if we go bust the software survives for eternity. Here
            is the{' '}
            <a
              href="https://github.com/cypherock"
              target="_blank"
              rel="noopener noreferrer"
            >
              link
            </a>{' '}
            to the codebase.
          </li>
          <li>
            Cypherock X1 allows users to be able to view the seed phrase of any
            of the wallets that are currently being secured. Therefore, having
            the X1 Vault and any one of the X1 Cards in possession, a user can
            view the seed phrase and transfer assets to another Crypto wallet of
            their choosing, which is BIP39 compatible. Here is the{' '}
            <a
              href="https://youtu.be/0W22TcY8MtQ?list=PL0db5IfQ4iyriWCgby_rJKeG31BLoxW7k"
              target="_blank"
              rel="noopener noreferrer"
            >
              video guide
            </a>{' '}
            for the same. To view the seed phrase, you don't even need to
            connect it to the cySync desktop app. You can view the seed phrase
            by connecting the device to a power bank as well.
          </li>
          <li>
            In case Cypherock goes out of business and the user also breaks the
            X1 Vault, we will soon be releasing an open-source Android and IOS
            app that will allow the user to tap their X1 cards directly on an
            NFC-enabled smartphone to recover the seed phrase by entering the
            PIN and using any 2 X1 Cards. Here is a{' '}
            <a
              href="https://www.youtube.com/watch?v=k0MuyWUi2PY"
              target="_blank"
              rel="noopener noreferrer"
            >
              prototype video
            </a>{' '}
            of the same.
          </li>
        </ol>
      </div>
    )
  },
  {
    question: 'Can I import my own seed phrase into Cypherock X1?',
    answer: (
      <p>
        Yes, you can import your own seed phrase into Cypherock X1. The product
        supports 12/18/24 words for your seed phrases. Here is a{' '}
        <a href="https://youtu.be/A1XqisIRbS0" target="_blank">
          video tutorial
        </a>{' '}
        on how to import a seed phrase into Cypherock X1.
      </p>
    )
  },
  {
    question: 'Is Cypherock X1 open source?',
    answer: (
      <p>
        Yes, Cypherock X1 is open-source. To view the GitHub repository, please
        visit the link -{' '}
        <a
          href="https://github.com/Cypherock"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://github.com/Cypherock
        </a>
      </p>
    )
  },
  {
    question: 'What happens if I break/lose my X1 Vault?',
    answer: (
      <p>
        If your X1 Vault is broken or lost, your funds are still safe as long as
        you have 2 of the 4 X1 Cards. Although, you will need to buy a new X1
        Vault. You will be needing any 2 of the 4 X1 Cards in order to restore
        your recover old lost X1 Vault into the new X1 Vault. Here is the{' '}
        <a
          href="https://www.youtube.com/watch?v=crBpWY_eh9Q"
          target="_blank"
          rel="noopener noreferrer"
        >
          video tutorial
        </a>{' '}
        for the same.
      </p>
    )
  },
  {
    question: 'What happens if I break/lose my X1 Card?',
    answer: (
      <>
        <p>
          If your X1 Card is broken or lost, your funds are still safe as long
          as you have at least the X1 Vault + 1 X1 Card or 2 X1 Cards. It is
          highly recommended to buy a new set of X1 Cards and replace them with
          the existing cards since you will not be able to add new wallets to
          Cypherock X1 if you don't have all of the 4 cards.
        </p>
        <p>
          In case, you lose or break two or three X1 Cards, it is recommended to
          use one X1 Card with your X1 Vault to view your seed phrase and record
          it for safety purposes. You can buy a new Cypherock X1 and restore
          your wallet accounts on it. Here is the{' '}
          <a
            href="https://www.youtube.com/watch?v=8uZmJ-5r_-g"
            target="_blank"
            rel="noopener noreferrer"
          >
            video tutorial
          </a>{' '}
          if you lost only X1 Cards and here is the{' '}
          <a
            href="https://www.youtube.com/watch?v=5OFLv6l0amo"
            target="_blank"
            rel="noopener noreferrer"
          >
            video tutorial
          </a>{' '}
          if you also lost the X1 Vault along with the X1 Card.
        </p>
      </>
    )
  },
  {
    question: 'What happens if someone gets access to my X1 Vault or X1 Cards?',
    answer: (
      <>
        <p>
          If a malicious person gets access to either your X1 Vault or X1 Card,
          your funds are safe because none of the individual components have the
          complete private key to compromise your assets. Unlike other wallets,
          Cypherock X1 never stores your private keys permanently in a single
          place. If a malicious person gets access to more than one component,
          your funds are still safe if you have set up PIN protection over your
          wallet. Therefore, it is highly recommended to set up a Wallet PIN.
          You can read more about PIN protection{' '}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://docs.cypherock.com/design-decisions/pin-protection-on-cypherock-x1"
          >
            here
          </a>
          . If you think you can forget the PIN you can backup the PIN
          separately so that you don't lose access to your assets.
          Alternatively, you can setup Cypherock Cover to ensure your assets are
          recoverable in the case of PIN loss or death. You can read more about
          this here -{' '}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.cypherock.com/blogs/cypherock-cover"
          >
            https://www.cypherock.com/blogs/cypherock-cover
          </a>
        </p>
      </>
    )
  },
  {
    question: 'Can I buy an extra set of X1 Cards separately?',
    answer: (
      <p>
        Yes, you can buy an extra set of X1 cards from{' '}
        <a
          href="https://www.cypherock.com/product/x1-cards"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        . Your old X1 Vault can be synced with this new X1 Cards as well.
      </p>
    )
  },
  {
    question: 'Can I buy an extra X1 Vault separately?',
    answer: (
      <p>
        Yes, you can buy an extra X1 Vault from{' '}
        <a
          href="https://www.cypherock.com/product/x1-vault"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        . Your old X1 Cards can be synced with this new X1 Vault as well.
      </p>
    )
  },
  {
    question: 'Where is Cypherock X1 manufactured?',
    answer: <p>Cypherock X1 is manufactured in India.</p>
  },
  {
    question: 'How is the Cypherock X1 different from other hardware wallets?',
    answer: (
      <p>
        Unlike other hardware wallets, Cypherock X1 does not require you to back
        up the seed phrase on a piece of paper. You can check out more detailed
        differences{' '}
        <a
          href="https://www.cypherock.com/features"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        .
      </p>
    )
  },
  {
    question:
      'Is there a list of tutorials I can view to see how Cypherock X1 works?',
    answer: (
      <p>
        Yes, you can view all of the tutorials{' '}
        <a
          href="https://youtube.com/playlist?list=PL0db5IfQ4iyo7GxBtFVBxxvanAngjdjLn&feature=shared"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        .
      </p>
    )
  },
  {
    question: 'Does Cypherock X1 come with a warranty?',
    answer: (
      <p>
        Yes, Cypherock X1 comes with a warranty of 1 year. You can read more
        about it in the{' '}
        <a
          href="https://www.cypherock.com/cancellation-and-replacement-policy"
          target="_blank"
        >
          replacement policy
        </a>
        .
      </p>
    )
  },
  {
    question:
      'What happens with my personal data like my physical address after I receive my order?',
    answer: (
      <p>
        Cypherock team believes in customer data protection and therefore
        deletes personal data like physical address after one month of order
        delivery. We do retain email addresses for any emergency purposes.
        Please read our{' '}
        <a href="https://www.cypherock.com/privacy" target="_blank">
          privacy policy
        </a>{' '}
        for more details.
      </p>
    )
  },
  {
    question: 'Is there a Cypherock community I can join?',
    answer: (
      <p>
        You can join our telegram community{' '}
        <a
          href="https://t.me/cypherock"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        .
      </p>
    )
  },
  {
    question: 'Which coins or tokens does Cypherock X1 support?',
    answer: (
      <p>
        Cypherock X1 currently supports Bitcoin, Ethereum, and all of the major
        chains today. You can find the complete list{' '}
        <a
          href="https://www.cypherock.com/coin-support"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        .
      </p>
    )
  },
  {
    question:
      'How do I transfer my coins and tokens from another wallet to Cypherock X1?',
    answer: (
      <p>
        The easiest way to transfer the assets from another wallet to Cypherock
        X1 is by importing the seed phrase from your other wallet into Cypherock
        X1. Here is the{' '}
        <a
          href="https://youtu.be/A1XqisIRbS0"
          target="_blank"
          rel="noopener noreferrer"
        >
          video tutorial
        </a>{' '}
        to do the same. Once the seed phrase is imported, you can then add coins
        on cySync app to view them. The other way is to create a new wallet on
        the Cypherock X1, adding coins on the cySync app to generate the receive
        address of each of those coins & tokens and then transferring each one
        of the coins from your existing wallet into your new Cypherock X1. This
        method is more expensive but it is the most secure.
      </p>
    )
  },
  {
    question: 'Does Cypherock have an affiliate program?',
    answer: (
      <p>
        Yes, Cypherock has an affiliate program and it offers one of the highest
        affiliate commissions in the industry. Once you order a Cypherock X1,
        you have an option to automatically become a Cypherock affiliate.
        Alternatively, you can sign up to become an affiliate{' '}
        <a
          href="https://www.cypherock.com/affiliate"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        .
      </p>
    )
  },
  {
    question: 'Does Cypherock X1 have a public roadmap?',
    answer: (
      <p>
        Yes, you can contribute to the public roadmap of Cypherock X1{' '}
        <a
          href="https://cypherock.com/roadmap"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        .
      </p>
    )
  },
  {
    question: 'Does Cypherock X1 have a bug bounty program?',
    answer: (
      <p>
        We at Cypherock build everything with security as a core value. We are
        successfully audited by{' '}
        <a
          href="https://www.cypherock.com/keylabs"
          target="_blank"
          rel="noopener noreferrer"
        >
          Keylabs
        </a>
        , who have found vulnerabilities in Ledger and Trezor wallets before. We
        have a live bug bounty program as well which you can find{' '}
        <a
          href="https://www.cypherock.com/bug-bounty"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        .
      </p>
    )
  },
  {
    question: 'Can Cypherock somehow steal the digital assets of the users?',
    answer: (
      <p>
        To prevent the scenario where a rogue employee from Cypherock themselves
        pushes a malicious software update, unlike other wallets, Cypherock X1
        is designed such that the private keys are never permanently stored on
        upgradable hardware. X1 Vault is an upgradable hardware that stores 1
        key shard out of the 5 and the 4 X1 Cards once shipped cannot be
        upgraded even by Cypherock, which stores the rest of the 4 key shards
        each. Additionally, Cypherock is{' '}
        <a
          href="https://github.com/cypherock"
          target="_blank"
          rel="noopener noreferrer"
        >
          open-source
        </a>{' '}
        and has its software builds{' '}
        <a
          href="https://walletscrutiny.com/hardware/cypherockx1/"
          target="_blank"
          rel="noopener noreferrer"
        >
          reproduced by Wallet Scrutiny
        </a>{' '}
        to ensure that the firmware running on the hardware is the same as what
        Cypherock claims in its open-source codebase.
      </p>
    )
  },
  {
    question: 'What if I forget my PIN for my Cypherock X1?',
    answer: (
      <p>
        If you forget the PIN you had set over your Cypherock X1, since this is
        decentralized product, even the Cypherock team cannot recover the assets
        on behalf of you. If you think you can forget the PIN, it is recommended
        to back up the PIN somewhere. Backing up a PIN is still 100 times more
        secure than backing up a seed phrase, since if a malicious person gets
        access to the seed phrase your assets can be compromised. But if he gets
        access to the PIN, he will still not be able to compromise the assets
        without getting access to at least 2 of the 5 components physically.
      </p>
    )
  },
  {
    question:
      'What if my PC is hacked? Can my assets stored on the Cypherock X1 be compromised?',
    answer: (
      <p>
        No, the private keys are always offline in Cypherock X1. Even if your PC
        has been infected with a virus, it is not possible for the virus to
        compromise your Cypherock X1.
      </p>
    )
  },
  {
    question: 'Can Cypherock X1 be used as a seed phrase backup? ',
    answer: (
      <p>
        Yes, you can secure multiple seed phrases inside Cypherock X1 and use it
        as a seed phrase backup manager for all of your other wallets as well.
        You can read more about it{' '}
        <a
          href="https://www.cypherock.com/wallet-backup"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        .
      </p>
    )
  },
  {
    question: 'Does Cypherock X1 have a mobile app?',
    answer: (
      <p>
        Cypherock X1 does not have an IOS / Android app currently. We are in the
        process of launching a mobile app soon.
      </p>
    )
  },
  {
    question: "What is Shamir's Secret Sharing?",
    answer: (
      <p>
        Shamir's Secret Sharing (SSS) is used to secure a secret in a
        distributed way. The secret is split into multiple parts, called
        shares/shards, which individually should not give any information about
        the secret. In our case, the secret is the private keys to your wallet.
      </p>
    )
  },
  {
    question: 'How long does it take to ship Cypherock X1?',
    answer: (
      <p>
        It usually takes 2-3 days to process the shipment. You can find more
        details about our shipping policy{' '}
        <a
          href="https://www.cypherock.com/shipping"
          target="_blank"
          rel="noopener noreferrer"
        >
          here
        </a>
        .
      </p>
    )
  }
];

/*const NoResultComponent = ({ search }) => {
  return (
    <div className="faq-no-result__container">
      <Typography
        variant={'h5'}
        className="faq-no-result__text"
        component={'div'}
      >
        Have a question that has not been answered? Write to us at{' '}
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
          Write to Us
        </a>
      </div>
    </div>
  );
};*/

/*export default function Faq() {
  const [search, setSearch] = React.useState('');

  const [faqs, setFaqs] = React.useState([
    ...originalFaqs,
    ...FAQCoverLandingPage,
    ...EstateRecoveryFaqData,
    ...PinRecoveryFaqData,
    ...PlanPurchaseFaqData
  ]);

  const [expanded, setExpanded] = React.useState('panel0');

  const handleChange = panel => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  React.useEffect(() => {
    const queryResult = originalFaqs.filter(faq => {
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
            <div className="container-fluid" style={{ padding: '0' }}>
              <div className="faq-background__div">
                <img
                  src="/assets/old/faq-background.webp"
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
                    onChange={event => {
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
                            color: 'rgba(255,255,255,0.4)',
                            marginRight: '1rem'
                          }}
                        >
                          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
                        </svg>
                      )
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
                                variant={'h5'}
                                className={'question-text content'}
                                component={'div'}
                              >
                                {faq.question}
                              </Typography>
                              {expanded === `panel${index}` ? (
                                <DarkCollapse
                                  style={{ fill: 'rgba(0,0,0, 0)' }}
                                />
                              ) : (
                                <DarkExpand
                                  style={{ fill: 'rgba(0,0,0, 0)' }}
                                />
                              )}
                            </AccordionSummary>
                            <AccordionDetails>
                              <Typography component={'div'}>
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
}*/

const NoResultComponent = ({ search }) => {
  return (
    <div className="faq-no-result__container">
      <div className="faq-no-result__text">
        Have a question that has not been answered? Write to us at{' '}
        <a
          href={`mailto:support@cypherock.com?subject=${encodeURIComponent(
            search
          )}`}
          className="faq-no-result__link"
        >
          support@cypherock.com
        </a>
      </div>

      <div className="faq-no-result__btn-container">
        <a
          className="faq-no-result__btn"
          href={`mailto:support@cypherock.com?subject=${encodeURIComponent(
            search
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Write to Us
        </a>
      </div>
    </div>
  );
};

export default function Faq() {
  const [search, setSearch] = React.useState('');
  const [faqs, setFaqs] = React.useState([
    ...originalFaqs,
    ...FAQCoverLandingPage,
    ...EstateRecoveryFaqData,
    ...PinRecoveryFaqData,
    ...PlanPurchaseFaqData
  ]);
  const [expandedItems, setExpandedItems] = React.useState({});

  const toggleExpanded = index => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  React.useEffect(() => {
    const queryResult = originalFaqs.filter(faq => {
      const ques = faq.question.toUpperCase();
      if (ques.includes(search.toUpperCase())) {
        return faq;
      }
    });

    setFaqs([...queryResult]);
    setExpandedItems({}); // Reset expanded items when search changes
  }, [search]);

  return (
    <div className="total-container">
      <div className="faq-frame">
        <div className="faq-contents">
          <div className="faq-frame__container-div">
            <div className="container-fluid" style={{ padding: '0' }}>
              <div className="faq-background__div">
                <img
                  src="/assets/old/faq-background.webp"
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
                <div className="faq-subtitle">
                  Everything you need to know about Cypherock X1 Vault,
                  Cypherock X1 Cards, CySync App or anything else
                </div>

                <div className="faq-input__div">
                  <div className="faq-input-container">
                    <input
                      className="faq-input"
                      placeholder="What are you looking for?"
                      value={search}
                      onChange={event => setSearch(event.target.value)}
                    />
                    <svg
                      className="faq-search-icon"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                    </svg>
                  </div>
                </div>

                <div className="faq-questions-container">
                  {faqs.map((faq, index) => {
                    if (!faq.answer) return null;

                    const isExpanded = expandedItems[index];

                    return (
                      <div key={`faq-${index}`} className="faq-question-item">
                        <div
                          className="faq-question-header"
                          onClick={() => toggleExpanded(index)}
                        >
                          <h3 className="faq-question-text">{faq.question}</h3>
                          <div
                            className={`faq-expand-icon ${
                              isExpanded ? 'expanded' : ''
                            }`}
                          />
                        </div>
                        <div
                          className={`faq-answer ${
                            isExpanded ? 'expanded' : ''
                          }`}
                        >
                          <div className="faq-answer-content">{faq.answer}</div>
                        </div>
                      </div>
                    );
                  })}

                  {faqs.length === 0 && <NoResultComponent search={search} />}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
