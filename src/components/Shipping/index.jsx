import Planner from '@assets/icons/planner';

export default function Shipping() {
  return (
    <main>
      <div className="total-container">
        <div className="privacy-frame">
          <div className="privacy-frame__container-div">
            <div className="container-fluid">
              <div className="row privacy-content-root">
                <div className="privacy-top">
                  <h1 className="privacy-heading">Shipping Policy</h1>
                  <div className="privacy-info__text">
                    Everything you need to know about shipment processing from
                    Cypherock
                  </div>
                </div>
                <div className="privacy-image">
                  <img
                    src="/assets/old/privacy_background.webp"
                    alt="Privacy Background"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <img
          src="/assets/old/horizontal_dotted.png"
          className="dotted__horizontal"
          alt="dotted background"
        />
        <img
          src="/assets/old/semi-background.png"
          className="semi_background"
          alt="wave background"
        />
        <div className="privacy-frame__1">
          <div className="privacy-1__container-div">
            <div className="container-fluid privacy-frame__container-1">
              <div className="planner-div">
                <Planner style={{ fontSize: '128', fill: 'none' }} />
              </div>
              <div className="privacy-row">
                <div className="privacy-item">
                  <div className="definition-heading">
                    SHIPMENT PROCESSING TIME
                  </div>
                  <div className="privacy-info-content">
                    Once an order is created, it will usually be processed
                    within 2-3 business days. Orders placed over the weekend
                    will be dispatched on Mondays. Orders placed over the
                    holidays will be dispatched when the holidays are over. You
                    will receive an email when the item is shipped from
                    Cypherock's warehouse.
                  </div>
                  <div className="definition-sub__heading">SHIPPING RATES</div>
                  <div className="privacy-info-content">
                    Below are the estimated delivery time and shipment costs for
                    some countries. Detailed shipping charges for your order
                    will be calculated and displayed at checkout.
                  </div>
                  <div className="privacy-info-content">
                    If your country is not listed above and can't be found at
                    checkout, please contact us by email on{' '}
                    <span style={{ color: '#E0B36A' }}>
                      support@cypherock.com
                    </span>{' '}
                    for further assistance.
                  </div>
                  <div className="privacy-info-content">
                    <table className="shipping-rates-table">
                      <tr>
                        <th>Shipment method</th>
                        <th>*Estimated delivery time</th>
                        <th>Shipment cost</th>
                      </tr>
                      <tr>
                        <td>India</td>
                        <td>3-4 business days</td>
                        <td>USD $5</td>
                      </tr>
                      <tr>
                        <td>Switzerland</td>
                        <td>5-8 business days</td>
                        <td>USD $35</td>
                      </tr>
                      <tr>
                        <td>Rest of the countries</td>
                        <td>5-8 business days</td>
                        <td>USD $20</td>
                      </tr>
                    </table>
                  </div>
                  <div className="privacy-info-content">
                    * The estimated delivery time and shipment cost may vary
                    according to different situations. Please go to the checkout
                    page for the most accurate rate.
                  </div>
                  <div className="definition-sub__heading">
                    CUSTOM DUTIES AND TAXES
                  </div>
                  <div className="privacy-info-content">
                    Please note that Cypherock is not responsible for any
                    customs and taxes applied to your order. All fees imposed
                    during or after shipping are the responsibility of the
                    customer (tariffs, taxes, etc.). Please pay attention to the
                    status of your package and assist in customs clearance in
                    time.
                  </div>
                  <div className="definition-sub__heading">DAMAGES</div>
                  <div className="privacy-info-content">
                    If you received a defective product, please get in touch
                    with us by submitting a request for further assistance.
                    Please go through our{' '}
                    <span style={{ color: '#E0B36A' }}>
                      <a href="https://www.cypherock.com/cancellation-and-replacement-policy">
                        replacement policy
                      </a>
                    </span>{' '}
                    for more details.
                  </div>
                  <div className="definition-sub__heading">
                    SHIPMENT NOTIFICATIONS AND ORDER TRACKING
                  </div>
                  <div className="privacy-info-content">
                    Once an order is created, there will be two separate emails
                    sent to the customer’s mailbox at different stages:
                  </div>
                  <div className="privacy-info__flex">
                    <div className="bullet" />
                    <span style={{ marginLeft: '11px' }}>
                      The first email is an order confirmation notification,
                      containing all the order details(Name, shipping
                      information, etc). Customers will receive this email once
                      the order is created. Customers can verify the order
                      details and reach out to the Cypherock support if any
                      information is incorrect.
                    </span>
                  </div>
                  <div className="privacy-info__flex">
                    <div className="bullet" />
                    <span style={{ marginLeft: '11px' }}>
                      The second email is the shipping confirmation
                      notification, containing all the shipping details of the
                      package(Carrier, tracking number, etc). Customers will
                      receive this email once the package is sent. The shipping
                      confirmation email will usually be updated in 2-3 business
                      days after you place the order and receive the order
                      confirmation email.
                    </span>
                  </div>
                  <div className="privacy-info-content">
                    * Please make sure to leave the correct email to us, or you
                    may not receive the confirmation email.
                  </div>

                  <div className="privacy-info-content">
                    To make sure the package is delivered to the correct address
                    on time, please carefully examine if you have entered the
                    correct address and phone number before submitting the
                    order. Make sure you fill in a contact number that is
                    accessible in case of missing delivery calls.
                  </div>
                  <div className="privacy-info-content">
                    After the order is submitted, a tracking number will be
                    updated to your email. Please pay close attention to the
                    status of your package and reach out to us if you notice
                    anything wrong with the order.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
