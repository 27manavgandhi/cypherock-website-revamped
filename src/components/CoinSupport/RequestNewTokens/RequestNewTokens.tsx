import { h, Fragment } from "preact";
import { useState } from "preact/hooks";

export const CoinSupport = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const [coins, setCoins] = useState([
    {
      coinName: "",
      coinLink: "",
      uid: 1,
    },
  ]);

  const setCoinName = (value, i) => {
    const tempCoins = [...coins];
    tempCoins[i].coinName = value;
    setCoins(tempCoins);
  };

  const setCoinLink = (value, i) => {
    const tempCoins = [...coins];
    tempCoins[i].coinLink = value;
    setCoins(tempCoins);
  };

  const modifyCoins = (i) => {
    if (i === 0) {
      setCoins((c) => [
        {
          coinName: "",
          coinLink: "",
          uid: coins[coins.length - 1] + 1,
        },
        ...c,
      ]);
    } else {
      const tempCoins = [...coins];
      tempCoins.splice(i, 1);
      setCoins(tempCoins);
    }
  };

  return (
    <>
      <section class="request-token_container">
        <div class="request-token_body">
          <div class="request-token_heading">Request new tokens</div>

          {coins.map((c, i) => {
            return (
              <div class="request-token_input-container">
                <div class="request-token__input__sectionone">
                  <input
                    class="request-token_input"
                    placeholder="Full Name"
                    value={fullName}
                    onInput={(e) => setFullName(e.target.value)}
                  />
                  <input
                    class="request-token_input"
                    placeholder="Email"
                    value={email}
                    onInput={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div class="request-token__input__sectiontwo">
                  <input
                    class="request-token_input"
                    placeholder="Coin Name"
                    value={coins[i].coinName}
                    onInput={(e) => setCoinName(e.target.value, i)}
                  />
                  <input
                    class="request-token_input"
                    placeholder="Coinmarketcap link"
                    value={coins[i].coinLink}
                    onInput={(e) => setCoinLink(e.target.value, i)}
                  />
                </div>
                <div class="request-token__input__sectionthree">
                  <button
                    class="request-token_plus-btn btn-secondary"
                    onClick={() => modifyCoins(i)}
                  >
                    {i === 0 ? <span>+</span> : <span>-</span>}
                  </button>
                </div>
              </div>
            );
          })}

          <button class="btn btn-secondary">
            <span>Submit Request</span>
          </button>
        </div>
      </section>
    </>
  );
};
