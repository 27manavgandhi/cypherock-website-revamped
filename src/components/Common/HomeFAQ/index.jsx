import '@styles/oldDesign/app.css';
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

export const FAQCoverLandingPage = [
  {
    question: 'What is a hardware wallet?',
    answer: (
      <div>
        <p>
          A hardware wallet is a physical device that securely stores your
          private keys offline, protecting your crypto from hacks and malware.
          Unlike software wallets, it keeps your keys isolated from the
          internet, reducing the risk of theft.
        </p>
      </div>
    )
  },
  {
    question: 'Are hardware wallets worth it?',
    answer: (
      <div>
        <p>
          Yes! Hardware wallets provide superior security by keeping your
          private keys offline, protecting your assets from phishing attacks and
          hacks. They are a must-have for long-term crypto holders and anyone
          serious about securing their funds.
        </p>
      </div>
    )
  },
  {
    question: 'Why should I use a hardware wallet?',
    answer: (
      <div>
        <p>
          A hardware wallet protects your crypto from online threats like
          hacking, phishing, and malware. It ensures you have full control over
          your private keys, reducing the risk of losing funds due to exchange
          failures or cyberattacks.
        </p>
      </div>
    )
  },
  {
    question: 'How does a hardware wallet work?',
    answer: (
      <div>
        <p>
          A hardware wallet generates and stores your private keys securely
          offline. When making transactions, you connect the wallet to a device,
          verify the transaction on the hardware wallet, and then sign it
          securely before broadcasting it to the blockchain.
        </p>
      </div>
    )
  },
  {
    question: 'How to transfer crypto to a hardware wallet?',
    answer: (
      <div>
        <p>
          To transfer crypto, generate a receiving address from your hardware
          wallet and copy it. Then, send your funds from an exchange or software
          wallet to this address. Once confirmed on the blockchain, your assets
          are safely stored offline.
        </p>
      </div>
    )
  },
  {
    question: 'How do I withdraw crypto from a hardware wallet?',
    answer: (
      <div>
        <p>
          To withdraw crypto, connect your hardware wallet, select the asset you
          want to send, enter the recipient’s address, and confirm the
          transaction on the device. The wallet signs the transaction securely
          before broadcasting it to the blockchain.
        </p>
      </div>
    )
  },
  {
    question: 'What are the disadvantages of hardware wallets?',
    answer: (
      <div>
        <p>
          Hardware wallets can be expensive and slightly less convenient than
          software wallets for frequent transactions. If lost or damaged without
          a backup, accessing funds may be difficult. However, solutions like
          Cypherock X1 eliminate seed phrase risks.
        </p>
      </div>
    )
  },
  {
    question: 'Do you lose your crypto if you lose your hardware wallet?',
    answer: (
      <div>
        <p>
          No, your crypto is stored on the blockchain, not the device. If you
          have a backup (like recovery seed or Cypherock X1’s key-sharing
          system), you can restore access. Without a backup, losing your private
          keys means losing your funds.
        </p>
      </div>
    )
  }
];

export const PinRecoveryFaqData = [
  {
    question: 'Why do I need the Cypherock Cover PIN recovery service?',
    answer: (
      <div>
        <p>
          Cypherock X1 uses a secure alphanumeric PIN (4-8 characters) to add
          extra protection to each of the four wallets you can create on the
          device. However, if you forget your wallet PIN, you risk losing access
          to your assets permanently. The Cypherock Cover on-demand PIN recovery
          service provides a safe way to recover access to your wallet PIN and
          regain control of your assets.
        </p>
      </div>
    )
  },
  {
    question: 'Do I need to purchase a Cypherock X1 to set up PIN Recovery?',
    answer: (
      <div>
        <p>
          Yes, a Cypherock X1 is required to set up the PIN Recovery service.
          The setup and recovery processes use the X1 vault, X1 cards, and the
          cySync app to ensure security. You can purchase the Cypherock X1{' '}
          <a
            href="https://www.cypherock.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          .
        </p>
      </div>
    )
  },
  {
    question: 'How can I purchase a PIN Recovery plan?',
    answer: (
      <div>
        <p>
          PIN Recovery is included in both Silver and Gold Plans. You can
          purchase the Cypherock Cover plans directly from our website{' '}
          <a
            href="https://www.cypherock.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          , using either fiat currency or cryptocurrency.
        </p>
      </div>
    )
  },
  {
    question:
      'What happens to my PIN Recovery plan if my X1 vault is lost or stolen and I also don’t remember my PIN?',
    answer: (
      <div>
        <p>
          If your X1 vault is lost or stolen and you don’t remember your PIN,
          you can still recover your wallets if you have at least 2 of the X1
          cards with those wallets. You can order a new X1 vault from our
          website{' '}
          <a
            href="https://www.cypherock.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          . Additionally, if you have set up the Cypherock Cover service, you
          can use it to recover the PIN for your wallets.
        </p>
      </div>
    )
  }
];

export const EstateRecoveryFaqData = [
  {
    question: 'Why do I need the Estate Recovery service?',
    answer: (
      <div>
        <p>
          Estate Recovery ensures your crypto assets can be securely passed on
          to your chosen nominee(s) without Cypherock ever in a position to
          compromise your assets. Since access to crypto relies on private keys,
          an inheritance plan is essential. Cypherock Cover protects your assets
          during your lifetime and provides your nominee(s) access in the future
          if needed.
        </p>
      </div>
    )
  },
  {
    question: 'Do I need to purchase a Cypherock X1 to use Estate Recovery?',
    answer: (
      <div>
        <p>
          Yes, you’ll need a Cypherock X1 to set up Estate Recovery. The process
          uses the X1 vault, X1 cards, and cySync app, and involves distributing
          your X1 cards among you and your nominee(s). You can purchase the
          Cypherock X1{' '}
          <a
            href="https://www.cypherock.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          .
        </p>
      </div>
    )
  },
  {
    question: 'What is a Designated Nominee?',
    answer: (
      <div>
        <p>
          A Designated Nominee is a trusted person you choose to receive your
          crypto assets when your Estate Recovery plan is activated. They will
          receive an email with instructions to securely access your assets.
        </p>
      </div>
    )
  },
  {
    question: 'Can I have more than one nominee?',
    answer: (
      <div>
        <p>
          Yes, you can add up to two nominees in your Estate Recovery plan. If
          you select two nominees, the second nominee will receive the recovery
          email three months after the first nominee.
        </p>
      </div>
    )
  },
  {
    question:
      'Can the nominee see my seed phrase if they only have access to one X1 card?',
    answer: (
      <div>
        <p>
          No, the nominee will need at least 2 X1 cards or 1 X1 card plus the X1
          device along with the PIN set by you to access the seed phrase.
        </p>
      </div>
    )
  },
  {
    question:
      'Does the nominee have to use the same X1 device/vault as mine to recover the crypto assets?',
    answer: (
      <div>
        <p>
          No, the nominee doesn’t need to use the same X1 device/vault. They can
          purchase a new X1 device and recover the crypto assets once the Estate
          Recovery is triggered.
        </p>
      </div>
    )
  },
  {
    question:
      'Does Estate Recovery support Crypto assets which are not yet supported by Cypherock X1?',
    answer: (
      <div>
        <p>
          Yes, Estate Recovery supports inheritance for all your crypto assets,
          even those not directly supported on the Cypherock X1. Your nominee(s)
          will receive access to your X1 cards and the PIN you had set, which
          contain your wallet’s seed phrase, allowing them to recover all assets
          associated with your wallet.
        </p>
      </div>
    )
  },
  {
    question:
      'Can I use Estate Recovery for inheritance of non-Crypto digital assets?'
  },
  {
    question: 'Can Cypherock see my seed phrases in Estate Recovery?',
    answer: (
      <div>
        <p>
          No, Cypherock cannot see your seed phrases. The private keys never
          leave your Cypherock X1 hardware and only an encrypted message is
          stored on the Cypherock server that only you can decrypt. Cypherock
          Cover prioritizes security, using advanced encryption to protect all
          critical information.
        </p>
      </div>
    )
  },
  {
    question: 'Can I have my lawyer as a nominee?',
    answer: (
      <div>
        <p>
          Yes, you can nominate anyone, including a lawyer, family member, or
          trusted acquaintance, as Cypherock Cover operates independently of
          legal custody requirements.
        </p>
      </div>
    )
  },
  {
    question:
      'What if Cypherock goes out of business. Will my Crypto assets be also lost?',
    answer: (
      <div>
        <p>
          There are a few cases and features that take care of our users even if
          the company goes bust:
        </p>
        <ol>
          <li>
            Cypherock X1 is an open-source product that lets developers build on
            top. So, even if we go bust, the software survives for eternity.
            Here is the{' '}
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
            Cypherock X1 allows users to view the seed phrase of any wallet
            secured by it. With the X1 Vault and any one X1 Card, users can view
            the seed phrase and transfer assets to another BIP39-compatible
            wallet. Here is the{' '}
            <a
              href="https://youtu.be/0W22TcY8MtQ?list=PL0db5IfQ4iyriWCgby_rJKeG31BLoxW7k"
              target="_blank"
              rel="noopener noreferrer"
            >
              video guide
            </a>
            .
          </li>
          <li>
            We will soon release an open-source Android and iOS app to recover
            the seed phrase using any 2 X1 Cards and a PIN. Here is a{' '}
            <a
              href="https://www.youtube.com/watch?v=k0MuyWUi2PY"
              target="_blank"
              rel="noopener noreferrer"
            >
              prototype video
            </a>
            .
          </li>
        </ol>
      </div>
    )
  },
  {
    question:
      'Are my crypto assets inheritable if I lose 4 of the 5 hardware parts of my Cypherock X1?',
    answer: (
      <div>
        <p>
          No, you need at least 2 of the 5 hardware parts to access your wallet.
          The inheritance process relies on the X1 vault, X1 cards, and cySync
          app, with the X1 cards securely distributed between you and your
          nominee(s).
        </p>
      </div>
    )
  },
  {
    question:
      'Is it possible to make my passphrase inheritable through Estate Recovery?',
    answer: (
      <div>
        <p>
          Yes, you can include your wallet passphrase in the message field
          within Estate Recovery, allowing your designated nominee to recover
          your crypto assets.
        </p>
      </div>
    )
  },
  {
    question: 'What happens if my nominee passes away?',
    answer: (
      <div>
        <p>
          If your nominee passes away, they won’t be able to recover your
          wallet, and the Estate Recovery process won’t be executed. However,
          you can update your designated nominee at any time in the CySync
          Cypherock Cover dashboard.
        </p>
      </div>
    )
  }
];

export const PlanPurchaseFaqData = [
  {
    question: 'Do I need to purchase a Cypherock X1 to use Cypherock Cover?',
    answer: (
      <div>
        <p>
          Yes, you’ll need a Cypherock X1 to set up Cypherock Cover. The process
          uses the X1 vault, X1 cards, and cySync app, and involves distributing
          your X1 cards among you and your nominee(s). You can purchase the
          Cypherock X1{' '}
          <a
            href="https://www.cypherock.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          .
        </p>
      </div>
    )
  },
  {
    question:
      'What happens to my Cypherock Cover plan if I stop paying for it?',
    answer: (
      <div>
        <p>
          If you don’t renew your Cypherock Cover subscription, your plan will
          be deactivated, and all associated services will be paused.
        </p>
      </div>
    )
  },
  {
    question: 'Can I upgrade my silver plan to a gold plan in the future?'
  },
  {
    question:
      'Does Cypherock store the encrypted data on the server if I cancel the plan?',
    answer: (
      <div>
        <p>
          No, your data will be permanently removed from Cypherock’s servers 7
          days after the cancellation, ensuring your information remains secure.
        </p>
      </div>
    )
  },
  {
    question: 'What is a hardware wallet?',
    answer: (
      <div>
        <p>
          A hardware wallet is a physical device that securely stores your
          private keys offline, protecting your crypto from hacks and malware.
          Unlike software wallets, it keeps your keys isolated from the
          internet, reducing the risk of theft.
        </p>
      </div>
    )
  },
  {
    question: 'Are hardware wallets worth it?',
    answer: (
      <div>
        <p>
          Yes! Hardware wallets provide superior security by keeping your
          private keys offline, protecting your assets from phishing attacks and
          hacks. They are a must-have for long-term crypto holders and anyone
          serious about securing their funds.
        </p>
      </div>
    )
  },
  {
    question: 'Why should I use a hardware wallet?',
    answer: (
      <div>
        <p>
          A hardware wallet protects your crypto from online threats like
          hacking, phishing, and malware. It ensures you have full control over
          your private keys, reducing the risk of losing funds due to exchange
          failures or cyberattacks.
        </p>
      </div>
    )
  },
  {
    question: 'How does a hardware wallet work?',
    answer: (
      <div>
        <p>
          A hardware wallet generates and stores your private keys securely
          offline. When making transactions, you connect the wallet to a device,
          verify the transaction on the hardware wallet, and then sign it
          securely before broadcasting it to the blockchain.
        </p>
      </div>
    )
  },
  {
    question: 'How to transfer crypto to a hardware wallet?',
    answer: (
      <div>
        <p>
          To transfer crypto, generate a receiving address from your hardware
          wallet and copy it. Then, send your funds from an exchange or software
          wallet to this address. Once confirmed on the blockchain, your assets
          are safely stored offline.
        </p>
      </div>
    )
  },
  {
    question: 'How do I withdraw crypto from a hardware wallet?',
    answer: (
      <div>
        <p>
          To withdraw crypto, connect your hardware wallet, select the asset you
          want to send, enter the recipient’s address, and confirm the
          transaction on the device. The wallet signs the transaction securely
          before broadcasting it to the blockchain.
        </p>
      </div>
    )
  },
  {
    question: 'What are the disadvantages of hardware wallets?',
    answer: (
      <div>
        <p>
          Hardware wallets can be expensive and slightly less convenient than
          software wallets for frequent transactions. If lost or damaged without
          a backup, accessing funds may be difficult. However, solutions like
          Cypherock X1 eliminate seed phrase risks.
        </p>
      </div>
    )
  },
  {
    question: 'Do you lose your crypto if you lose your hardware wallet?',
    answer: (
      <div>
        <p>
          No, your crypto is stored on the blockchain, not the device. If you
          have a backup (like recovery seed or Cypherock X1’s key-sharing
          system), you can restore access. Without a backup, losing your private
          keys means losing your funds.
        </p>
      </div>
    )
  }
];

// New FAQ data for Hardware Wallets
export const HardwareWalletFaqData = [
  {
    question: 'What is a hardware wallet?',
    answer: (
      <div>
        <p>
          A hardware wallet is a physical device that securely stores your
          private keys offline, protecting your crypto from hacks and malware.
          Unlike software wallets, it keeps your keys isolated from the
          internet, reducing the risk of theft.
        </p>
      </div>
    )
  },
  {
    question: 'Are hardware wallets worth it?',
    answer: (
      <div>
        <p>
          Yes! Hardware wallets provide superior security by keeping your
          private keys offline, protecting your assets from phishing attacks and
          hacks. They are a must-have for long-term crypto holders and anyone
          serious about securing their funds.
        </p>
      </div>
    )
  },
  {
    question: 'Why should I use a hardware wallet?',
    answer: (
      <div>
        <p>
          A hardware wallet protects your crypto from online threats like
          hacking, phishing, and malware. It ensures you have full control over
          your private keys, reducing the risk of losing funds due to exchange
          failures or cyberattacks.
        </p>
      </div>
    )
  },
  {
    question: 'How does a hardware wallet work?',
    answer: (
      <div>
        <p>
          A hardware wallet generates and stores your private keys securely
          offline. When making transactions, you connect the wallet to a device,
          verify the transaction on the hardware wallet, and then sign it
          securely before broadcasting it to the blockchain.
        </p>
      </div>
    )
  },
  {
    question: 'How to transfer crypto to a hardware wallet?',
    answer: (
      <div>
        <p>
          To transfer crypto, generate a receiving address from your hardware
          wallet and copy it. Then, send your funds from an exchange or software
          wallet to this address. Once confirmed on the blockchain, your assets
          are safely stored offline.
        </p>
      </div>
    )
  },
  {
    question: 'How do I withdraw crypto from a hardware wallet?',
    answer: (
      <div>
        <p>
          To withdraw crypto, connect your hardware wallet, select the asset you
          want to send, enter the recipient’s address, and confirm the
          transaction on the device. The wallet signs the transaction securely
          before broadcasting it to the blockchain.
        </p>
      </div>
    )
  },
  {
    question: 'What are the disadvantages of hardware wallets?',
    answer: (
      <div>
        <p>
          Hardware wallets can be expensive and slightly less convenient than
          software wallets for frequent transactions. If lost or damaged without
          a backup, accessing funds may be difficult. However, solutions like
          Cypherock X1 eliminate seed phrase risks.
        </p>
      </div>
    )
  },
  {
    question: 'Do you lose your crypto if you lose your hardware wallet?',
    answer: (
      <div>
        <p>
          No, your crypto is stored on the blockchain, not the device. If you
          have a backup (like recovery seed or Cypherock X1’s key-sharing
          system), you can restore access. Without a backup, losing your private
          keys means losing your funds.
        </p>
      </div>
    )
  }
];

const FaqMap = {
  landingPage: FAQCoverLandingPage,
  pinRecovery: PinRecoveryFaqData,
  estateRecovery: EstateRecoveryFaqData,
  planPurchase: PlanPurchaseFaqData,
  hardwareWallet: HardwareWalletFaqData
};

export const FAQ = ({ page = 'landingPage' }) => {
  const [expanded, setExpanded] = React.useState('panelfalse');

  const handleChange = panel => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  const faqs = FaqMap[page];

  return (
    <div className="common-faq__wrapper">
      <div className="common-faq__section-container">
        <h2 className="common-faq__title">Frequently asked questions</h2>
        <div container spacing={2} className="common-faq__container">
          {faqs.map((faq, index) => (
            <Accordion
              key={index}
              expanded={expanded === `panel${index}`}
              onChange={handleChange(`panel${index}`)}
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
