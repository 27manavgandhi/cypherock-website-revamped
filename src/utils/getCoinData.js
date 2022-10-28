import axios from "axios";

const getCoinData = async (coin = "bitcoin") => {
  const response = await axios
    .get(`https://api.coingecko.com/api/v3/coins/${coin}`)
    .then((res) => {
      console.log(res.data);
      return res.data;
    })
    .catch((err) => {
      return err;
    });

  return response;
};
export default getCoinData;
