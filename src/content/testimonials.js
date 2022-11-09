const testimonials = [
  {
    tweetLink: "https://twitter.com/thebitsian/status/1220673617693831168",
    tweet: `@PeterSchiff recently complained about losing his entire bitcoin life savings of $50 because he didn't backup his seed phrase.`,
    tweet2: `Our very own hardware startup @CypherockWallet helps you backup your seed phrase without a single point of failure. `,
    customer: "Varun Deshpande",
    customerProfile: "Co-Founder of Juno",
    customerImage: "/assets/images/personalities/varundeshpande.png",
  },
  {
    tweetLink: "https://twitter.com/TonyCrusoe/status/1221773031816814592",
    tweet: `They are working on a really cool @CypherockWallet project, which dramatically increases security of the coins held and have some truly 🔥 ideas!`,
    tweet2: `Something I will definitely be following!`,
    customer: "Tony Crusoe",
    customerProfile: "English-Russian Bitcoin Translator",
    customerImage: "/assets/images/personalities/tonycrusoe.jpg",
  },
  {
    tweet: `The fact that one is not required to store his seed in the open is game changing. You guys have created an amazing product.`,
    tweet2: "I am quite impressed. Kudos!",
    customer: "Sathvik",
    customerProfile: "CEO of Unocoin",
    customerImage: "/assets/images/personalities/sathvik.jpg",
  },
  {
    tweetLink: "https://twitter.com/krishnayogik/status/1382340513831952386",
    tweet: `What cypherock is doing is nothing short of a revolution in Bitcoin/ Crypto security!`,
    tweet2:
      "Rarely do we have a product that improves both on security and convience!",
    customer: "Krishna Yogi",
    customerProfile: "CEO & Co-Founder of Bitdao",
    customerImage: "/assets/images/personalities/krishna_yogi.jpeg",
  },
  {
    tweetLink: "https://twitter.com/MalviyaOp/status/1569990337845919745",
    tweet: `Just recieved my @CypherockWallet wallet. Now I have a multi-sig hardware wallet where I don't need to store any seed-phrase.`,
    tweet2: `Can't wait to put this to work.`,
    customer: "Om Malviya",
    customerProfile: "Co-Founder of Tezsure, Plenty",
    customerImage: "/assets/images/personalities/omlviya.tez.jpg",
  },
  {
    tweetLink: "https://twitter.com/smarty_trader/status/1549269319875690497",
    tweet: `Finally i got my @CypherockWallet yesterday and i have to say it build quality is so much good. I didnt expect goodies like camera cover and Card covers(RFID COVER) you guys did such a remarkable work @rohanagarwal94 and @ThomasRishi for keep user engaged in community`,
    customer: "Smartytrader.crypto",
    customerProfile: "Crypto Trader",
    customerImage: "/assets/images/personalities/smartytrader.crypto.jpg",
  },
];

export const testimonials1 = testimonials.slice(0, 3);
export const testimonials2 = testimonials.slice(2, 5);
export const testimonials3 = [...testimonials.slice(4), testimonials[0]];
