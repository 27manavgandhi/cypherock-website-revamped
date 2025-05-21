const URL = 'https://www.cypherock.com';

const addCommonParams = params => {
  return {
    twitter: {
      handle: '@CypherockWallet',
      site: '@CypherockWallet',
      cardType: 'summary_large_image'
    },
    ...params
  };
};

/**
 * @param params {object}
 * @param params.title {string}
 * @param params.description {string}
 * @param params.image {string}
 * @param params.canonical {string}
 */
const constructWebsiteSeo = ({ title, description, image, canonical }) => {
  return pathname => {
    const baseSeo = {
      title,
      description,
      openGraph: {
        type: 'website',
        url: `${URL}${pathname}`, // This sets the OG URL, which is good
        image: `${URL}${image ?? '/assets/old/logo_preview.jpeg'}`
      }
    };
    if (canonical) {
      // Conditionally add canonical if provided
      baseSeo.canonical = canonical;
    }
    return addCommonParams(baseSeo);
  };
};

const seo = {
  home: constructWebsiteSeo({
    title:
      "Cypherock - World's Safest Hardware Wallet & Cold Wallet For Storing Your Digital Assets",
    description:
      "Welcome to Cypherock, where we are dedicated to building the world's safest cold wallet to protect your crypto. Discover Cypherock X1 with cutting-edge technology and robust security features.",

    canonical: `${URL}/`
  }),

  getStarted: constructWebsiteSeo({
    title: 'Getting Started - Download Cysync App | Cypherock',
    description:
      'Download Cypherock Cysync app and get started with your X1. Cysync app is our own software allowing you to set up your X1 and manage your crypto assets.'
  }),

  affiliate: constructWebsiteSeo({
    title: 'Affiliate Program Registration Form | Cypherock',
    description:
      'Cypherock is proud to announce our affiliate program! Earn $ on every Cypherock X1 sale your traffic generates by joining the Cypherock affiliate program.'
  }),

  security: constructWebsiteSeo({
    title: 'Types of attacks on crypto hardware wallets | Cypherock',
    description:
      'Protect your assets by learning the types of hacks on hardware wallets. In the ever changing world of crypto, are you doing enough to keep your assets safe?',
    image: `/assets/old/assets_security/security_bg-min.png`
  }),

  newsletter: (meta, url) =>
    addCommonParams({
      title:
        meta.seoTitle || `Cypherock's weekly crypto round up: ${meta.title}`,
      description:
        meta.seoDescription ||
        "Cypherock's weekly newsletter covering the hottest topics in crypto security, DApps and more!",
      openGraph: {
        type: 'article',
        url: `${URL}${url}`,
        image: `${URL}${meta.heroImage}`
      }
    }),

  blog: (meta, url) =>
    addCommonParams({
      title: meta.seoTitle,
      description: meta.seoDescription,
      openGraph: {
        type: 'article',
        url: `${URL}${url}`,
        image: `${URL}${meta.heroImage}`
      }
    }),

  faq: constructWebsiteSeo({
    title: 'Frequently asked questions | Cypherock',
    description:
      'FAQs about Cypherock - How is Cypherock X1 different? What is Shamir Secret Sharing? What are Seedless wallets? Why hardware wallets are better?'
  }),

  about: constructWebsiteSeo({
    title: 'Meet our Team | Cypherock',
    description:
      'Read about the team behind Cypherock, Vision & Mission. People and teams backing us in building the safest crypto hardware wallet.'
  }),

  newsletterHome: constructWebsiteSeo({
    title: "Cypherock's weekly crypto round up",
    description:
      "Cypherock's weekly newsletter covering the hottest topics in crypto security, DApps and most intriguing Web3 discussions happening over twitter and reddit."
  }),

  blogHome: constructWebsiteSeo({
    title: 'Cypherock Blogs',
    description:
      'Learn here from top cybersecurity global leaders, catch on fast with the ever moving cryptocurrency best industry practices. Product features & updates.'
  }),

  refundPolicy: constructWebsiteSeo({
    title:
      'Cypherock Cancellation and Replacement Policy - Ensuring Peace of Mind',
    description:
      "Learn about Cypherock's cancellation and replacement policy, designed to provide you with peace of mind when using the world's safest hardware wallet. Discover our commitment to customer satisfaction, how we handle cancellations and replacements."
  }),

  coinSupport: constructWebsiteSeo({
    title:
      'Cypherock Wallet Coin Support - 9000+ Cryptocurrency tokens Compatibility',
    description:
      'At Cypherock, we believe in inclusivity and security. Our hardware wallet supports over 3000 cryptocurrencies, allowing you to store and manage your diverse crypto portfolio. Learn more about our comprehensive coin support.'
  }),

  howItWorks: constructWebsiteSeo({
    title:
      'How Cypherock Works - Safeguarding Your Crypto with the Cypherock X1',
    description:
      'Explore our innovative features, state-of-the-art technology, and user-friendly design and how it works. Discover why Cypherock is trusted by crypto enthusiasts around the world as the best hardware wallet.'
  }),

  cypherockCover: constructWebsiteSeo({
    title:
      'Crypto Inheritance Made Easy | Secure Estate Planning with Cypherock Cover',
    description:
      'Ensure a seamless crypto inheritance process with Cypherock Cover. Non-custodial, secure, and hassle-free estate planning for digital assets. Learn more!'
  }),

  pinRecovery: constructWebsiteSeo({
    title:
      'Crypto Recovery Made Simple | Secure Your Crypto PIN with Cypherock Cover',
    description:
      'Discover Cypherock Cover, the ultimate solution for crypto recovery and protection against forgotten PINs or passwords. With non-custodial encryption, hardware-backed security, and flexible recovery options, regain access to your wallets safely and efficiently.'
  }),

  estateRecovery: constructWebsiteSeo({
    title:
      'Secure Crypto Inheritance & Estate Planning | Non-Custodial Recovery',
    description:
      'Protect your crypto legacy with Estate Recovery, the safest non-custodial and non-KYC solution for crypto inheritance and estate planning. Ensure secure asset transfer to your loved ones with complete control and hardware-backed security.'
  }),

  privacyPolicy: constructWebsiteSeo({
    title:
      'Privacy Policy - Commitment to Protecting Personal Information and Data',
    description:
      'At Cypherock, we value your privacy and are committed to protecting your personal information and data. Our privacy policy outlines how we collect, use, and secure your information. Discover our transparent approach to privacy and our commitment to keeping your data safe and confidential.'
  }),

  shippingPolicy: constructWebsiteSeo({
    title: 'Shipping Policy',
    description:
      'Everything you need to know about shipment processing from Cypherock.'
  }),

  termsOfService: constructWebsiteSeo({
    title: 'Terms of Service - Agreement for Using Cypherock Services',
    description:
      'By using Cypherock services, you agree to the following terms and conditions. These terms outline your rights and responsibilities as a user of our services. They also describe the proper use of our services, accountability for online actions, and the privacy policy outlining the use of personal data. We are committed to providing a transparent and secure service to our users, and we expect our users to respect our policies and guidelines.'
  }),

  features: constructWebsiteSeo({
    title:
      'Features - Discover the Disruptive Technology and Unmatched Security of Cypherock X1',
    description:
      "Explore features of Cypherock's hardware wallet, designed to provide unparalleled security for your crypto. Learn how Cypherock sets a new standard for hardware wallet security, providing you with confidence in safeguarding crypto investments."
  }),

  cySync: constructWebsiteSeo({
    title:
      'cySync App: Elevate Your Crypto Experience with Intuitive Portfolio Management.',
    description:
      'Maximize your crypto potential with cySync, the dedicated app for Cypherock X1. Seamlessly manage and monitor your crypto portfolio with an intuitive interface. Take control of your crypto journey!'
  }),
  cobranding: constructWebsiteSeo({
    title:
      'Cobranding - Explore co-branding options with Cypherock X1 - safest cold wallet.',
    description:
      "Cypherock X1 is the world's best hardware wallet. It is an audited and open source cold wallet to store crypto securely. Users can store 5000+ tokens including BTC, ETH. Explore co-branding options now!"
  }),
  resellers: constructWebsiteSeo({
    title: 'Resellers - Cypherock',
    description:
      'Cypherock X1 is the best hardware wallet to store your crypto and NFTs. Check out official Cypherock X1 cold wallet resellers across the globe in this page.'
  })
};

export default seo;
