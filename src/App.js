import './App.css'
import {Component} from 'react'
import {Switch, Route} from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import NotFound from './components/NotFound'
import CartContext from './components/Context'
import Cart from './components/Cart'
import Protected from './components/protected'

class App extends Component {
  state = {cartData: []}

  componentDidMount() {
    const storedCart = localStorage.getItem('cartData')
    if (storedCart) {
      this.setState({cartData: JSON.parse(storedCart)})
    }
  }

  addingCardList = product => {
    const {cartData} = this.state
    const existingItem = cartData.find(item => item.id === product.id)

    if (existingItem) {
      this.setState(
        prev => ({
          cartData: prev.cartData.map(item =>
            item.id === product.id
              ? {...item, count: item.count + product.count}
              : item,
          ),
        }),
        () => {
          localStorage.setItem('cartData', JSON.stringify(cartData))
        },
      )
    } else {
      this.setState(
        prev => ({
          cartData: [...prev.cartData, product],
        }),
        () => {
          localStorage.setItem('cartData', JSON.stringify(cartData))
        },
      )
    }
  }

  decreaseCount = id => {
    this.setState(
      prev => ({
        cartData: prev.cartData.map(each => {
          if (each.id === id && each.count > 0) {
            return {...each, count: each.count - 1}
          }
          return each
        }),
      }),
      () => {
        const {cartData} = this.state
        localStorage.setItem('cartData', JSON.stringify(cartData))
      },
    )
  }

  increaseCount = id => {
    this.setState(
      prev => ({
        cartData: prev.cartData.map(each => {
          if (each.id === id) {
            return {...each, count: each.count + 1}
          }
          return each
        }),
      }),
      () => {
        const {cartData} = this.state
        localStorage.setItem('cartData', JSON.stringify(cartData))
      },
    )
  }

  render() {
    const {cartData} = this.state
    console.log(cartData)
    return (
      <CartContext.Provider
        value={{
          cartData,
          addingCardList: this.addingCardList,
          decreaseCount: this.decreaseCount,
          increaseCount: this.increaseCount,
        }}
      >
        <Switch>
          <Protected exact path="/" component={Home} />
          <Route exact path="/login" component={Login} />
          <Protected exact path="/cart" component={Cart} />
          <Route component={NotFound} />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
