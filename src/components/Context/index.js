import React from 'react'

const CartContext = React.createContext({
  cartData: [],

  addingCardList: {},
  increaseCount: {},
  decreaseCount: {},
})

export default CartContext
