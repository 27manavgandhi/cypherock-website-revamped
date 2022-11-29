import tempRedirects from "./tempRedirects.js";

export default {
  "/getstarted": {
    destination: "/get-started",
    permanent: true,
  },
  "/gs": {
    destination: "/get-started",
    permanent: true,
  },
  "/blogs/post_harware_wallet_experience_for_near": {
    destination: "/blogs/post_hardware_wallet_experience_for_near",
    permanent: true,
  },
  "/affiliate": {
    destination: "https://cypherock.tapfiliate.com",
    permanent: false,
  },
  ...tempRedirects,
};
