const URL = "https://www.cypherock.com";

const addCommonParams = (params) => {
  return {
    twitter: {
      handle: "@CypherockWallet",
      site: "@CypherockWallet",
      cardType: "summary_large_image",
    },
    ...params,
  };
};

const seo = {
  home: (pathname) =>
    addCommonParams({
      title: "Cypherock X1: The world's safest crypto hardware wallet",
      description:
        "Cypherock X1 is the First Hardware Wallet without a Seedphrase Backup. It never stores private keys in a single place making it most secure wallet",
      openGraph: {
        type: "website",
        url: `${URL}${pathname}`,
        image: `${URL}/assets/old/logo_preview.jpeg`,
      },
    }),

  getStarted: addCommonParams({
    title: "Getting Started - Download Cysync App | Cypherock",
    description:
      "Download Cypherock Cysync app and get started with your X1. Cysync app is our own software allowing you to set up your X1 and manage your crypto assets.",
    openGraph: {
      type: "website",
      url: `${URL}/get-started`,
      image: `${URL}/assets/old/logo_preview.jpeg`,
    },
  }),

  affiliate: addCommonParams({
    title: "Affiliate Program Registration Form | Cypherock",
    description:
      "Cypherock is proud to announce our affiliate program! Earn $ on every Cypherock X1 sale your traffic generates by joining the Cypherock affiliate program.",
    openGraph: {
      type: "website",
      url: `${URL}/affiliate`,
      image: `${URL}/assets/old/logo_preview.jpeg`,
    },
  }),

  security: addCommonParams({
    title: "Types of attacks on crypto hardware wallets | Cypherock",
    description:
      "Protect your assets by learning the types of hacks on hardware wallets. In the ever changing world of crypto, are you doing enough to keep your assets safe?",
    openGraph: {
      type: "website",
      url: `${URL}/security`,
      image: `${URL}/assets/old/assets_security/security_bg-min.png`,
    },
  }),

  newsletter: (meta, url) =>
    addCommonParams({
      title:
        meta.seoTitle || `Cypherock's weekly crypto round up: ${meta.title}`,
      description:
        meta.seoDescription ||
        "Cypherock's weekly newsletter covering the hottest topics in crypto security, DApps and more!",
      openGraph: {
        type: "article",
        url: `${URL}${url}`,
        image: `${URL}${meta.heroImage}`,
      },
    }),

  blog: (meta, url) =>
    addCommonParams({
      title: meta.seoTitle,
      description: meta.seoDescription,
      openGraph: {
        type: "article",
        url: `${URL}${url}`,
        image: `${URL}${meta.heroImage}`,
      },
    }),

  faq: addCommonParams({
    openGraph: {
      type: "website",
      url: `${URL}/faq`,
      image: `${URL}/assets/old/logo_preview.jpeg`,
    },
    title: "Frequently asked questions | Cypherock",
    description:
      "FAQs about Cypherock - How is Cypherock X1 different? What is Shamir Secret Sharing? What are Seedless wallets? Why hardware wallets are better?",
  }),

  about: addCommonParams({
    openGraph: {
      type: "website",
      image: `${URL}/assets/old/logo_preview.jpeg`,
      url: `${URL}/about`,
    },
    title: "Meet our Team | Cypherock",
    description:
      "Read about the team behind Cypherock, Vision & Mission. People and teams backing us in building the safest crypto hardware wallet.",
  }),

  newsletterHome: addCommonParams({
    openGraph: {
      type: "website",
      image: `${URL}/assets/old/logo_preview.jpeg`,
      url: `${URL}/newsletters`,
    },
    title: "Cypherock's weekly crypto round up",
    description:
      "Cypherock's weekly newsletter covering the hottest topics in crypto security, DApps and most intriguing Web3 discussions happening over twitter and reddit.",
  }),

  blogHome: addCommonParams({
    openGraph: {
      type: "website",
      image: `${URL}/assets/old/logo_preview.jpeg`,
      url: `${URL}/blogs`,
    },
    title: "Cypherock Blogs",
    description:
      "Learn here from top cybersecurity global leaders, catch on fast with the ever moving cryptocurrency best industry practices. Product features & updates.",
  }),
};

export default seo;
