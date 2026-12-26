// The same limits are in the database function place_order. Change both together.
const NAME_MAX = 80
const EMAIL_MAX = 254
export const AMOUNT_MIN = 1
export const AMOUNT_MAX = 9
// Counts characters as the database does: an emoji is one, not two.
const length = (text) => [...text].length

/** Says what is wrong with an order form, one message per field. Empty when all is well. */
export function checkOrder({ name, email, amount }) {
  const found = {}
  if (!name.trim()) found.name = 'Please enter your name.'
  else if (length(name.trim()) > NAME_MAX) found.name = `Please use ${NAME_MAX} characters or fewer.`
  if (!/^[^@\s]+@[^@\s.]+(\.[^@\s.]+)+$/.test(email.trim())) found.email = 'Please enter a full email address.'
  else if (length(email.trim()) > EMAIL_MAX) found.email = `Please use ${EMAIL_MAX} characters or fewer.`
  if (!Number.isInteger(amount) || amount < AMOUNT_MIN || amount > AMOUNT_MAX)
    found.amount = `Please choose ${AMOUNT_MIN} to ${AMOUNT_MAX} keyboards.`
  return found
}
