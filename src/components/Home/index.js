import {Component} from 'react'

import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import Header from '../Header'

import CartContext from '../Context'

import './index.css'

const constantsDetails = {
  initial: '',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loader: 'LOADER',
}
class Home extends Component {
  state = {
    showCase: constantsDetails.initial,
    fetchedData: {},
  }

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    this.setState({showCase: constantsDetails.loader})
    const token = Cookies.get('jwt_token')
    const url = 'https://apis2.ccbp.in/nxt-mart/category-list-details'

    const options = {
      method: 'get',
      headers: {
        authorization: `Bearer ${token}`,
      },
    }
    try {
      const response = await fetch(url, options)
      const data = await response.json()

      if (response.ok === true) {
        this.setState({showCase: constantsDetails.success, fetchedData: data})
      } else {
        this.setState({showCase: constantsDetails.failure})
      }
    } catch (err) {
      this.setState({showCase: constantsDetails.failure})
      console.log(err)
    }
  }

  clickingAdd = (each1, addingCardList) => {
    addingCardList({...each1, count: 1})
  }

  clickingMinus = (id, decreaseCount) => {
    decreaseCount(id)
  }

  clickingPlus = (id, increaseCount) => {
    increaseCount(id)
  }

  successView = () => {
    const {fetchedData} = this.state
    return (
      <CartContext.Consumer>
        {value => {
          const {cartData, decreaseCount, increaseCount, addingCardList} = value

          return (
            <>
              <div className="homeTotalCard">
                <ul className="categorieslist">
                  <li className="list-style">
                    <p className="title">Categories</p>
                  </li>
                  <li className="list-style">
                    <a href="#Fruits & Vegetables">
                      <button type="button" className="category-type">
                        All
                      </button>
                    </a>
                  </li>
                  {fetchedData.categories.map(each => (
                    <li className="list-style">
                      <a href={`#${each.name}`}>
                        <button type="button" className="category-type">
                          {each.name}
                        </button>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="a-frame">
                  {fetchedData.categories.map(each => (
                    <div className="b-frame" id={each.name}>
                      <h3>{each.name}</h3>

                      <div className="c-frame">
                        {each.products.map(each1 => (
                          <div className="d-frame" data-testid="product">
                            <img
                              src={each1.image}
                              alt=""
                              className="product-image"
                            />
                            <div className="e-frame">
                              <div className="f-frame">
                                <p className="para">{each1.name}</p>
                                <p className="para">{each1.weight}</p>
                                <p className="para">{each1.price}</p>
                              </div>
                              {cartData.some(item => item.id === each1.id) &&
                              cartData.find(item => item.id === each1.id)
                                .count > 0 ? (
                                <div className="buttonplusminus">
                                  <button
                                    type="button"
                                    data-testid="decrement-count"
                                    className="plus"
                                    onClick={() =>
                                      this.clickingMinus(
                                        each1.id,
                                        decreaseCount,
                                      )
                                    }
                                  >
                                    -
                                  </button>
                                  <p
                                    className="plus"
                                    data-testid="active-count"
                                  >
                                    {
                                      cartData.find(
                                        item => item.id === each1.id,
                                      ).count
                                    }
                                  </p>
                                  <button
                                    type="button"
                                    data-testid="increment-count"
                                    className="plus"
                                    onClick={() =>
                                      this.clickingPlus(each1.id, increaseCount)
                                    }
                                  >
                                    +
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  className="addButton"
                                  data-testid="add-button"
                                  onClick={() =>
                                    this.clickingAdd(each1, addingCardList)
                                  }
                                >
                                  Add
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )
        }}
      </CartContext.Consumer>
    )
  }

  loaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#263868" height={50} width={50} />
    </div>
  )

  clickingRetry = () => {
    this.getData()
  }

  failureView = () => (
    <div className="failure-style">
      <img
        src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753598221/Group_7519_fqm5kd.png"
        alt="failure view"
      />
      <h1>Oops! Something went wrong.</h1>
      <p>We are having some trouble.</p>
      <button type="button" onClick={this.clickingRetry}>
        Retry
      </button>
    </div>
  )

  renderFinal = () => {
    const {showCase} = this.state

    switch (showCase) {
      case constantsDetails.success:
        return this.successView()
      case constantsDetails.failure:
        return this.failureView()
      case constantsDetails.loader:
        return this.loaderView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="home-mainpage">
        <Header />
        {this.renderFinal()}
        <div className="bottom">
          <div className="devaki">
            <div className="bottom-first">
              <p className="para-bottom">
                For any queries, contact +91-9876543210  or mail us
                help@nxtmart.co.in
              </p>
              <div className="icons-container">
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
            </div>
            <p className="para-bottomfirst">
              Copyright © 2023 NxtMart Grocery Supplies Pvt Ltd
            </p>
          </div>
        </div>
      </div>
    )
  }
}
export default Home
