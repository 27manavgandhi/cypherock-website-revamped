import '@styles/common/faq.scss';

import React from 'react';

import DarkExpand from '@assets/icons/darkexpand';
import DarkCollapse from '@assets/icons/darkcollapse';

// Material UI Imports
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material';

const Accordion = styled(MuiAccordion)({
  padding: 0,
  background: 'rgba(0,0,0,0)',
  color: '#FFFFFF',
  boxShadow: 'none',
  borderBottom: 0,
  '&:before': {
    display: 'none'
  },
  '& .Mui-expanded': {
    margin: 'auto'
  }
});

const AccordionSummary = styled(MuiAccordionSummary)({
  backgroundColor: 'rgba(0,0,0,0)',
  padding: 0,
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
  padding: 0,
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

const faqs = [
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
        <a href="https://youtu.be/Jx5j2G469MI" target="_blank">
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
          href="https://www.youtube.com/watch?v=TlApEgDzsCQ"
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
            href="https://www.youtube.com/watch?v=wg-GD0I59CM"
            target="_blank"
            rel="noopener noreferrer"
          >
            video tutorial
          </a>{' '}
          if you also lost the X1 Vault along with the X1 Card.
        </p>
      </>
    )
  }
];

export const FAQ = () => {
  const [expanded, setExpanded] = React.useState('panelfalse');

  const handleChange = panel => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  return (
    <div className="common-faq__wrapper">
      <div className="common-faq__section-container">
        <h2 className="common-faq__title">Frequently asked questions</h2>
        <div container spacing={2} className="common-faq__container">
          {faqs.slice(0, 10).map((faq, index) => (
            <Accordion
              key={index}
              expanded={expanded === `panel${index}`}
              onChange={handleChange(`panel${index}`)}
            >
              <AccordionSummary
                aria-controls={`panel${index}d-content`}
                id={`panel${index}d-header`}
              >
                <Typography variant="h5">{faq.question}</Typography>
                {expanded === `panel${index}` ? (
                  <DarkCollapse style={{ fill: 'rgba(0,0,0, 0)' }} />
                ) : (
                  <DarkExpand style={{ fill: 'rgba(0,0,0, 0)' }} />
                )}
              </AccordionSummary>
              <AccordionDetails>
                <Typography component="div">{faq.answer}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  );
};
