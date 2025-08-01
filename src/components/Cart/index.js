import {Component} from 'react'
import Header from '../Header'
import CartContext from '../Context'

import './index.css'

class Cart extends Component {
  state = {checkStatus: true}

  clickingMinus = (id, decreaseCount) => {
    decreaseCount(id)
  }

  clickingPlus = (id, increaseCount) => {
    increaseCount(id)
  }

  clickingCheckout = () => {
    this.setState({checkStatus: false})
  }

  clickingToHome = () => {
    const {history} = this.props
    history.replace('/')
  }

  getDataOfFinal = () => (
    <div className="paymentView">
      <img
        src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753893922/Group_7417_x6tect.png"
        alt=""
        className="imageSuccess"
      />
      <h2>Payment Successful</h2>
      <p>
        Thank you for ordering.
        <br />
        Your payment is successfully completed.
      </p>
      <button
        type="button"
        className="successbutton"
        onClick={this.clickingToHome}
      >
        Return to Homepage
      </button>
    </div>
  )

  renderProductDetails = () => (
    <CartContext.Consumer>
      {value => {
        const {cartData, decreaseCount, increaseCount} = value
        const filtered = cartData.filter(each => each.count > 0)
        const totalAmount = filtered.map(
          each => Number(each.price.slice(1)) * each.count,
        )
        const final = totalAmount.reduce((each, num) => each + num, 0)
        const {checkStatus} = this.state
        return (
          <>
            {checkStatus ? (
              <div className="cartFirst" data-testid="cartItem">
                {filtered.length > 0 ? (
                  <div className="d">
                    <h2 className="itemshead">Items</h2>
                    <div className="cartSecond">
                      {filtered.map(each => (
                        <div className="cartThird">
                          <div className="cartFourth">
                            <img
                              src={each.image}
                              className="cart-image"
                              alt=""
                            />
                            <div>
                              <p>{each.name}</p>
                              <p>{each.weight}</p>
                              <p>{each.price}</p>
                            </div>
                          </div>
                          <div className="buttonplusminus">
                            <button
                              type="button"
                              className="plus"
                              data-testid="decrement-quantity"
                              onClick={() =>
                                this.clickingMinus(each.id, decreaseCount)
                              }
                            >
                              -
                            </button>
                            <p className="plus" data-testid="item-quantity">
                              {each.count}
                            </p>
                            <button
                              data-testid="increment-quantity"
                              type="button"
                              className="plus"
                              onClick={() =>
                                this.clickingPlus(each.id, increaseCount)
                              }
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}

                      <div className="self">
                        <h1 data-testid="total-price">
                          Total({filtered.length} items) :₹ {final}
                        </h1>
                        <button
                          className="checkoutDesign"
                          type="button"
                          onClick={this.clickingCheckout}
                        >
                          Checkout
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="empty-cart">
                    <img
                      src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1754022794/Group_8_tyde01.png"
                      alt="empty cart"
                      className="im"
                    />
                    <p>Your cart is empty</p>
                  </div>
                )}
              </div>
            ) : (
              this.getDataOfFinal()
            )}
          </>
        )
      }}
    </CartContext.Consumer>
  )

  render() {
    return (
      <>
        <div className="cartPage" data-testid="cartItem">
          <Header />
          {this.renderProductDetails()}

          <div className="bottom">
            <div className="devaki">
              <div className="bottom-first">
                <p className="para-bottom">
                  For any queries, contact +91-9876543210  or mail us
                  help@nxtmart.co.in
                </p>
                <div className="icons-container" data-testid="cartItem">
                  <img
                    src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753637822/Frame_13_m8b6qa.png"
                    alt=""
                  />
                  <img
                    src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753637991/Frame_12_ow6kkc.png"
                    alt=""
                  />
                  <img
                    src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753638000/Twitter_bird_logo_2012_1_kq2qyu.png"
                    alt=""
                  />
                  <img
                    src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753638184/instagram_mghd7c.png"
                    alt=""
                  />
                </div>
                <p className="para-bottom">
                  Copyright © 2023 NxtMart Grocery Supplies Pvt Ltd
                </p>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }
}
export default Cart
