import { PRICE } from './product.js'

/** The price in euros for this many keyboards, as the form shows it. */
export const orderTotal = (amount) => PRICE * amount
