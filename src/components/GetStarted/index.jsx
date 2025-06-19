import React, { useState } from 'react';
import yaml from 'js-yaml';
import GetStartedHide from './GetStartedHide.jsx';

import DarkExpand from '@assets/icons/darkexpand';
import DarkCollapse from '@assets/icons/darkcollapse';
import androidIcon from '@assets/icons/android.svg';
import appleIcon from '@assets/icons/apple.svg';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material';

const Accordion = styled(MuiAccordion)({
  margin: '1.5rem 0rem',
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

const CHANNEL = 'latest';
const CHANNEL_LINK = `https://cypherock-updater-v2.s3-accelerate.amazonaws.com/cysync-desktop/${CHANNEL}.yml`;

const platformPrefix = {
  linux: 'linux-x86_64.AppImage',
  win: 'win32-x64.exe',
  mac: 'darwin-universal.dmg'
};

export const downloadFile = async url => {
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();
  const enc = new TextDecoder('utf-8');
  return enc.decode(new Uint8Array(buffer));
};

const getPlatformName = platform => {
  const macosPlatforms = ['Macintosh', 'MacIntel', 'MacPPC', 'Mac68K', 'macOS'];
  const windowsPlatforms = ['Win32', 'Win64', 'Windows', 'WinCE'];

  if (/android/i.test(platform)) {
    return 'android';
  } else if (/iphone/i.test(platform)) {
    return 'iphone';
  } else if (macosPlatforms.indexOf(platform) !== -1) {
    return 'mac';
  } else if (windowsPlatforms.indexOf(platform) !== -1) {
    return 'win';
  } else if (/Linux/.test(platform)) {
    return 'linux';
  } else {
    return null;
  }
};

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
          href="https://www.youtube.com/playlist?list=PL0db5IfQ4iyriWCgby_rJKeG31BLoxW7k"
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
          rel="noopener noreferrer"
        >
          replacement policy
        </a>
        .
      </p>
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
          place.
        </p>
        <p>
          If a malicious person gets access to more than one component, your
          funds are still safe if you have set up PIN protection over your
          wallet. Therefore, it is highly recommended to set up a Wallet PIN.
          You can read more about PIN protection{' '}
          <a
            href="https://docs.cypherock.com/design-decisions/pin-protection-on-cypherock-x1"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          .
        </p>
      </>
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
          href="https://youtu.be/Jx5j2G469MI?list=PL0db5IfQ4iyriWCgby_rJKeG31BLoxW7k"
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

const videos = [
  {
    title: 'How to Set Up the Cypherock X1 Hardware Wallet?',
    embedLink: 'https://www.youtube.com/embed/4AE--wk3XT4?si=M0anshFNgl5sMRZq'
  },
  {
    title: 'How to Create Wallet in Cypherock X1 Hardware Wallet?',
    embedLink: 'https://www.youtube.com/embed/yPDq_6RXbG4?si=-_lgLRnDhhB-y06f'
  },
  {
    title: 'How to Import Wallet in Cypherock X1 Hardware Wallet?',
    embedLink: 'https://www.youtube.com/embed/A1XqisIRbS0?si=Nrh9TXE7BPloGt_b'
  },
  {
    title: 'How to Add Coins/Tokens in Cypherock X1 Hardware Wallet',
    embedLink: 'https://www.youtube.com/embed/GrHQfiQ65XU?si=BD7lTwXLR6U4ujVk'
  },
  {
    title: 'How to Receive Tokens in Cypherock X1 Hardware Wallet?',
    embedLink: 'https://www.youtube.com/embed/kJpfP6gOPts?si=2MtP6Xt-WIfW3nc_'
  },
  {
    title: 'How to Send Tokens Using the Cypherock X1 Hardware Wallet?',
    embedLink: 'https://www.youtube.com/embed/_IBA1tGPfmQ?si=HxBYkpn_4IQFF0M1'
  },
  {
    title:
      'How to Interact With DApps & Manage DeFi Positions Using Cypherock X1 and WalletConnect',
    embedLink: 'https://www.youtube.com/embed/R0g35dKjRtI?si=hfdvmoEA6zFVLScm'
  },
  {
    title: 'How to Contact Cypherock X1 Support?',
    embedLink: 'https://www.youtube.com/embed/Za_DMeqXi9c?si=oX32cW8nf5a_qTY0'
  }
];

export default function Tutorial() {
  /**
   * Possible values: win, mac, linux, undefined
   */
  const [platform, setPlatform] = React.useState('win');
  const [loading, setLoading] = React.useState(true);
  const [expanded, setExpanded] = React.useState('panelfalse');
  const [version, setVersion] = React.useState('2.0.0');
  const [currentTutorialVideo, setCurrentTutorialVideo] = useState(0);

  const fetchDownloadLink = async () => {
    const detectedPlatform =
      getPlatformName(navigator?.userAgentData?.platform) ??
      getPlatformName(navigator?.platform) ??
      'other';
    setPlatform(detectedPlatform);
    try {
      const versionFile = await downloadFile(CHANNEL_LINK);
      const decodedFile = yaml.load(versionFile);
      if (decodedFile.version) {
        setVersion(decodedFile.version);
      } else {
        console.error('No version found in channel link', decodedFile);
      }
    } catch (error) {
      console.error('Failed to fetch latest version', error);
    }
    setLoading(false);
  };

  React.useEffect(() => {
    fetchDownloadLink();
  }, []);

  /**
   * Get the download link for a desktop platform.
   *
   * @param {('win'|'mac'|'linux')} _platform
   * @returns {string}
   */
  const getDownloadLink = _platform => {
    return `https://cypherock-updater-v2.s3-accelerate.amazonaws.com/cysync-desktop/cypherock-cysync-${version}-${platformPrefix[_platform]}`;
  };

  /**
   * Render alternative download links for desktop platforms and include mobile links.
   *
   * @param {string} currentPlatform - The currently active desktop platform.
   */
  const getOtherDownloadText = currentPlatform => {
    const allPlatforms = ['win', 'mac', 'linux'];
    const allSpans = [];
    for (const plat of allPlatforms) {
      if (plat === currentPlatform) continue;
      switch (plat) {
        case 'win':
          allSpans.push({
            component: (
              <span>
                <a href={getDownloadLink('win')}>Windows</a>
              </span>
            ),
            id: 'win'
          });
          break;
        case 'mac':
          allSpans.push({
            component: (
              <span>
                <a href={getDownloadLink('mac')}>Mac</a>
              </span>
            ),
            id: 'mac'
          });
          break;
        case 'linux':
          allSpans.push({
            component: (
              <span>
                <a href={getDownloadLink('linux')}>Linux</a>
              </span>
            ),
            id: 'linux'
          });
          break;
        default:
          break;
      }
    }
    return (
      <>
        <p>
          Not your OS? Download for{' '}
          {allSpans.map((sp, index) => {
            return (
              <span key={sp.id}>
                {sp.component}
                {index !== allSpans.length - 1 && ', '}
              </span>
            );
          })}
        </p>
        {/* Mobile download links*/}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            fontSize: '14px',
            marginTop: '1rem',
            whiteSpace: 'nowrap',
            gap: '8px'
          }}
        >
          <span style={{ color: '#8B8682' }}>Also available on</span>
          <a
            href="https://play.google.com/store/apps/details?id=com.cypherock.cysync"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              textDecoration: 'none',
              gap: '4px'
            }}
          >
            <img src={androidIcon} alt="Android" style={{ height: '16px' }} />
            <span
              style={{
                background: 'linear-gradient(90deg, #e0b36a, #aa813e)',
                WebkitBackgroundClip: 'text',
                color: 'transparent'
              }}
            >
              Android
            </span>
          </a>
          {/* "and" in white */}
          <span style={{ color: '#FFFFFF' }}>, and</span>
          {/* iOS link with icon and gradient text */}
          <a
            href="https://apps.apple.com/in/app/cypherock-cysync-crypto-wallet/id6743165054"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              textDecoration: 'none',
              gap: '4px'
            }}
          >
            <img src={appleIcon} alt="iOS" style={{ height: '16px' }} />
            <span
              style={{
                background: 'linear-gradient(90deg, #e0b36a, #aa813e)',
                WebkitBackgroundClip: 'text',
                color: 'transparent'
              }}
            >
              iOS
            </span>
          </a>
        </div>
      </>
    );
  };

  const getDownloadBtn = () => {
    switch (platform) {
      case 'mac':
        return (
          <div>
            <div className="gs__hero-btns-container">
              <a
                href={getDownloadLink('mac')}
                className="gs__hero-download-btn"
              >
                <span>Download for Mac</span>
              </a>
            </div>
            {getOtherDownloadText('mac')}
          </div>
        );
      case 'linux':
        return (
          <div>
            <div className="gs__hero-btns-container">
              <a
                href={getDownloadLink('linux')}
                className="gs__hero-download-btn"
              >
                <span>Download for Linux</span>
              </a>
            </div>
            {getOtherDownloadText('linux')}
          </div>
        );
      case 'win':
      default:
        return (
          <div>
            <div className="gs__hero-btns-container">
              <a
                href={getDownloadLink('win')}
                className="gs__hero-download-btn"
              >
                <span>Download for Windows</span>
              </a>
            </div>
            {getOtherDownloadText('win')}
          </div>
        );
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return <div className="h-screen w-full"></div>;
  }

  if (!['win', 'mac', 'linux'].includes(platform)) {
    return <GetStartedHide />;
  }

  const handleChange = panel => (event, newExpanded) => {
    console.log('changing');
    setExpanded(newExpanded ? panel : false);
  };

  return (
    <main>
      <div className="total-container">
        <div className="tutorial-frame">
          {/* Hero Section */}
          <div className="gs__hero-wrapper">
            <div className="gs__hero-container">
              <div className="gs__hero-content-container">
                <h1 className="gs__hero-title">
                  Congratulations on getting your new <span>Cypherock X1</span>
                </h1>
                <p className="gs__hero-subtitle">
                  Download the cySync app to get started
                </p>
                <div className="gs__downloading-instruction-container">
                  {getDownloadBtn()}
                </div>
              </div>
              <div className="gs__hero-video-container">
                <iframe
                  src="https://www.youtube.com/embed/JZtqlnmZtVI?si=BPL_-JdUM8ucDkNZ"
                  title="Cypherock X1 - Unboxing"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Tutorials Section */}
          <div className="gs__tutorials-wrapper">
            <div className="gs__tutorials-container">
              <h1 className="gs__tutorials-title">Tutorials</h1>
              <div className="gs__tutorials-carousel">
                <button
                  className="gs__tutorials-carousel-nav-btns"
                  onClick={() =>
                    setCurrentTutorialVideo(prev =>
                      prev - 1 < 0 ? videos.length - 1 : prev - 1
                    )
                  }
                >
                  <img
                    src="/assets/images/get-started/left-arrow.svg"
                    alt="Left"
                  />
                </button>
                <div className="gs__tutorials-carousel-items-container">
                  {videos.map(({ title, embedLink }, index) => (
                    <div
                      key={title}
                      className={`gs__tutorials-video-card ${
                        (currentTutorialVideo + 1 > videos.length
                          ? 0
                          : currentTutorialVideo + 1) === index
                          ? 'gs__tutorials-video-card--next'
                          : (currentTutorialVideo - 1 < 0
                              ? videos.length - 1
                              : currentTutorialVideo - 1) === index
                          ? 'gs__tutorials-video-card--prev'
                          : currentTutorialVideo === index
                          ? ''
                          : 'gs__tutorials-video-card--hidden'
                      }`}
                    >
                      <div className="gs__tutorials-video-card-header">
                        <div>
                          <span>{index + 1}</span>
                        </div>
                        <div>
                          <span>{title}</span>
                        </div>
                      </div>
                      <div className="gs__tutorials-video-iframe-container">
                        <iframe
                          width="100%"
                          height="100%"
                          src={embedLink}
                          title={title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        ></iframe>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  className="gs__tutorials-carousel-nav-btns"
                  onClick={() =>
                    setCurrentTutorialVideo(prev =>
                      prev + 1 >= videos.length ? 0 : prev + 1
                    )
                  }
                >
                  <img
                    src="/assets/images/get-started/right-arrow.svg"
                    alt="Right"
                  />
                </button>
              </div>
              <a
                target="_blank"
                href="https://www.youtube.com/playlist?app=desktop&list=PL0db5IfQ4iyo7GxBtFVBxxvanAngjdjLn"
                className="gs__tutorials-btn cy-btn cy-btn-secondary"
              >
                <span>Check other tutorials</span>
              </a>
            </div>
          </div>

          {/* cySync About Section */}
          <div className="gs__cysync-about-wrapper">
            <div className="gs__cysync-about-container">
              <div>
                <h1 className="gs__cysync-about-title">
                  One platform to manage it all.
                </h1>
                <p className="gs__cysync-about-subtitle">
                  cySync App comes with your Cypherock X1 crypto hardware wallet
                  to help you seamlessly manage your Crypto.
                </p>
              </div>
              <img
                src="/assets/images/portfolio-management/app.svg"
                alt="cysync screen"
              />
              <img
                className="gs__cysync-about-supported-img"
                src="/assets/images/get-started/supported-stripe.svg"
                alt="Supported Platforms"
              />
              {platform !== 'mac' ? (
                <div className="gs__cysync-sys-req-container">
                  <div>
                    <p className="gs__cysync-sys-req-title">
                      Minimum System Requirements
                    </p>
                    <ul>
                      <li>
                        CPU:{' '}
                        <a
                          href="https://ark.intel.com/content/www/us/en/ark/products/90729/intel-core-i3-6100-processor-3m-cache-3-70-ghz.html"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Intel® Core™ i3-6100 processor
                        </a>
                      </li>
                      <li>RAM: 8 GB</li>
                      <li>
                        OS:{' '}
                        {platform === 'win' ? 'Windows 10' : 'Ubuntu 22.04.3'}
                      </li>
                      <li>Free Disk Space: 4 GB</li>
                    </ul>
                  </div>
                  <div>
                    <p className="gs__cysync-sys-req-title">
                      Minimum Recommended Requirements
                    </p>
                    <ul>
                      <li>
                        CPU:{' '}
                        <a
                          href="https://ark.intel.com/content/www/us/en/ark/products/126687/intel-core-i5-8400-processor-9m-cache-up-to-4-00-ghz.html"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Intel® Core™ i5-8400 Processor
                        </a>
                      </li>
                      <li>RAM: 8 GB</li>
                      <li>
                        OS:{' '}
                        {platform === 'win' ? 'Windows 10' : 'Ubuntu 22.04.3'}
                      </li>
                      <li>Free Disk Space: 6 GB</li>
                    </ul>
                  </div>
                </div>
              ) : null}
              {platform !== 'mac' && (
                <div
                  className="gs__learn-more-container"
                  style={{ marginTop: '1.5rem' }}
                >
                  <a
                    href="https://www.cypherock.com/cysync"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cy-btn cy-btn-primary gs__learn-more-btn"
                    aria-label="Learn more about cySync"
                  >
                    <span>Learn More</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="gs__faq-wrapper">
            <div className="gs__faq-section-container">
              <h2 className="gs__faq-title">Frequently asked questions</h2>
              <div container spacing={2} className="gs__faqs-container">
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
              <a
                href="https://www.cypherock.com/faq"
                target="_blank"
                rel="noopener noreferrer"
                className="cy-btn cy-btn-secondary gs__more-faq-btn"
              >
                <span>Show More FAQs</span>
              </a>
            </div>
          </div>
        </div>
        <div className="black-footer__frame">
          <div className="footer-frame__container-div"></div>
        </div>
      </div>
    </main>
  );
}
