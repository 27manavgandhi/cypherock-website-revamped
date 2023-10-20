import tempRedirects from './tempRedirects.js';
import underscoreRedirects from './underscoreRedirects.js';

export default {
  '/security': {
    destination:
      'https://cypherock.gitbook.io/cypherock/security-overview/keylabs-third-party-security-audit',
    permanent: true
  },
  '/getstarted': {
    destination: '/get-started',
    permanent: true
  },
  '/gs': {
    destination: '/get-started',
    permanent: true
  },
  '/go': {
    destination: '/get-started',
    permanent: true
  },
  '/blogs/post_harware_wallet_experience_for_near': {
    destination: '/blogs/post_hardware_wallet_experience_for_near',
    permanent: true
  },
  '/docs': {
    destination: 'https://cypherock.gitbook.io/cypherock/',
    permanent: true
  },
  '/roadmap': {
    destination: 'https://trello.com/b/M4hu4Kcb/cypherock-roadmap',
    permanent: false
  },
  '/banshee': {
    destination: 'https://www.cypherock.com/product/cypherock-x1-banshee-edition',
    permanent: false
  },
  ...tempRedirects,
  ...underscoreRedirects
};
