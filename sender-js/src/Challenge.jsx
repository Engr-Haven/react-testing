function Challenge() {
  return (
    <div className="payment-form">
      <div className="topics">
        <h1>Payments</h1>
        <p>Pay with credit card</p>
      </div>

      <form>
        <div className="payment-mthd">
          <h1>Choose preferred payment method</h1>
          <div className="input-label-cont">
            <div className="card-type-cont">
              <input
                type="radio"
                id="mastercard"
                name="card-type"
                value="mastercard"
              />
              <label htmlFor="mastercard">
                <img src="./src/assets/mastercard.png" alt="mastercard" />
              </label>
            </div>

            <div className="card-type-cont">
              <input type="radio" id="verve" name="card-type" value="verve" />
              <label htmlFor="verve">
                <img src="./src/assets/verve.png" alt="verve-card" />
              </label>
            </div>

            <div className="card-type-cont">
              <input type="radio" id="visa" name="card-type" value="visa" />
              <label htmlFor="visa">
                <img src="./src/assets/visa.png" alt="visa-card" />
              </label>
            </div>
          </div>
        </div>

        <div className="other-card-info">
          <div className="credit-card-cont">
            <label htmlFor="card-num">Credit card number</label>
            <input
              type="text"
              id="card-num"
              name="card-number"
              inputMode="numeric"
              pattern="[0-9\s]*"
              maxLength="19"
              placeholder="1234 5678 9012 3456"
            />
          </div>

          <div className="cvv-expiry-cont">
            <div className="cvv-cont">
              <label htmlFor="cvv-num">CVV</label>
              <input
                type="password"
                id="cvv-num"
                name="cvv-number"
                maxLength="4"
                placeholder="1234"
              />
            </div>

            <div className="expiry-date-cont">
              <label htmlFor="expiry-date">Expiry date</label>
              <input
                type="text"
                id="expiry-date"
                name="expiry-date"
                maxLength="5"
                placeholder="MM/YY"
              />
            </div>
          </div>

          <div className="cardholders-cont">
            <label htmlFor="card-holder">Cardholder's name</label>
            <input
              type="text"
              id="card-holder"
              name="card-holder"
              placeholder="Emeka Haruna"
            />
          </div>

          <div className="country-cont">
            <label htmlFor="country">Country</label>
            <input
              type="text"
              id="country"
              name="country"
              placeholder="Ethiopia"
            />
          </div>
        </div>
        <button type="submit">Pay Now</button>
      </form>
    </div>
  );
}

export default Challenge;
