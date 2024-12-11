import axios from 'axios';

const getCoinList = async () => {
  const response = await axios
    .get(`https://api.coingecko.com/api/v3/coins/list`)
    .then(res => {
      return res.data;
    })
    .catch(err => {
      return err;
    });

  return response;
};
export default getCoinList;
