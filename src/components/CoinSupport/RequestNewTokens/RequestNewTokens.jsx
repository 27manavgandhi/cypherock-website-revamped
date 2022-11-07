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
      <section class="request-token__container text-center">
        <div class="request-token__body">
          <div class="request-token__heading">Request new tokens</div>

          {coins.map((c, i) => {
            if (i == 0) {
              return (
                <>
                  <div class="request-token__input-container">
                    <div class="request-token__input_section-one">
                      <input
                        class="request-token__input"
                        placeholder="Full Name"
                        value={fullName}
                        onInput={(e) => setFullName(e.target.value)}
                      />
                      <input
                        class="request-token__input"
                        placeholder="Email"
                        value={email}
                        onInput={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div class="request-token__input_section-two">
                      <input
                        class="request-token__input"
                        placeholder="Coin Name"
                        value={coins[i].coinName}
                        onInput={(e) => setCoinName(e.target.value, i)}
                      />
                      <input
                        class="request-token__input"
                        placeholder="Coinmarketcap link"
                        value={coins[i].coinLink}
                        onInput={(e) => setCoinLink(e.target.value, i)}
                      />
                    </div>
                    <div class="request-token__input_section-three">
                      <button
                        class="request-token_plus-btn btn-secondary"
                        onClick={() => modifyCoins(i)}
                      >
                        {i === 0 ? <span>+</span> : <span>-</span>}
                      </button>
                    </div>
                  </div>
                </>
              );
            } else {
              return (
                <>
                  <div class="request-token__input-container">
                    <div class="request-token__input_section-two">
                      <input
                        class="request-token__input"
                        placeholder="Coin Name"
                        value={coins[i].coinName}
                        onInput={(e) => setCoinName(e.target.value, i)}
                      />
                      <input
                        class="request-token__input"
                        placeholder="Coinmarketcap link"
                        value={coins[i].coinLink}
                        onInput={(e) => setCoinLink(e.target.value, i)}
                      />
                    </div>
                    <div class="request-token__input_section-three">
                      <button
                        class="request-token_plus-btn btn-secondary"
                        onClick={() => modifyCoins(i)}
                      >
                        {i === 0 ? <span>+</span> : <span>-</span>}
                      </button>
                    </div>
                  </div>
                </>
              );
            }
          })}
        </div>

        <button class="btn btn-secondary ">
          <span>Submit Request</span>
        </button>
      </section>
    </>
  );
};
