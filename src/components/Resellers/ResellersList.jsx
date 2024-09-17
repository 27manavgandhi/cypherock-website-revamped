const resellersList = [
  {
    name: 'The Crypto Merchant',
    location: 'USA',
    url: 'https://www.thecryptomerchant.com/products/cypherock-x1',
    logoSrc: '/assets/images/resellers/the-crypto-merchant.png'
  },
  {
    name: 'bitcoinwallet.sg',
    location: 'Singapore',
    url: 'https://bitcoinwallet.sg/products/cypherock-x1',
    logoSrc: '/assets/images/resellers/bitcoinwallet.png'
  },
  {
    name: 'Etherbit',
    location: 'India',
    url: 'https://www.etherbit.in/products/cypherock-x1',
    logoSrc: '/assets/images/resellers/etherbit.svg'
  },
  {
    name: 'BrickStreet Shop',
    location: 'India',
    url: 'https://brickstreet.shop/products/cypherock-x1',
    logoSrc: '/assets/images/resellers/brickstreet-shop.webp'
  },
  {
    name: 'Cryptomaan.eu',
    location: 'Europe',
    url: 'https://cryptomaan.eu/products/cypherock',
    logoSrc: '/assets/images/resellers/cryptomaan.png'
  },
  {
    name: 'Amazon India (Moor Trading Company)',
    location: 'India',
    url: 'https://amzn.eu/d/1FQpTcb',
    logoSrc: '/assets/images/resellers/amazon.svg'
  },
  {
    name: 'amazon.com (goGlocal)',
    location: 'USA, Canada, Germany, Australia, other countries',
    url: 'https://a.co/d/68zEq0A',
    logoSrc: '/assets/images/resellers/amazon.svg'
  },
  {
    name: 'Trend.HK',
    location: 'Hong Kong',
    url: 'https://store.trend.hk/products/cypherock-x1-hardware-wallet/',
    logoSrc: '/assets/images/resellers/trend-hk.png'
  },
  {
    name: 'Nayeem Rezvan',
    location: 'Bangladesh',
    url: 'https://store.nayeemrezvan.com/product/cypherock-x1-crypto-hardware-wallet/',
    logoSrc: '/assets/images/resellers/nayeem-rezvan.jpeg'
  },
  {
    name: 'LWallet.com.ua',
    location: 'Ukraine',
    url: 'https://lwallet.com.ua/product/cypherock-x1/',
    logoSrc: '/assets/images/resellers/lwallet.png'
  },
  {
    name: 'Krypto-Wallet.ch',
    location: 'Switzerland',
    url: 'https://krypto-wallet.ch/cypherock',
    logoSrc: '/assets/images/resellers/krypto-wallet.png'
  }
];

export function ResellersList() {
  return (
    <section className="resellers-list__wrapper">
      <div className="resellers-list__list-container">
        {resellersList.map(reseller => (
          <div className="resellers-list__reseller-container">
            <div className="resellers-reseller__logo-container">
              {reseller.logoSrc ? (
                <img src={reseller.logoSrc} alt={reseller.name} />
              ) : null}
            </div>
            <div className="resellers-reseller__details-container">
              <h6 className="resellers-reseller__name">{reseller.name}</h6>
              <div>
                <img src="/assets/icons/location-gold.svg" alt="" />
                <p>{reseller.location}</p>
              </div>
              {reseller.url ? (
                <div>
                  <img src="/assets/icons/reseller-url.svg" alt="" />
                  <a href={reseller.url} target="_blank">
                    {reseller.url}
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
