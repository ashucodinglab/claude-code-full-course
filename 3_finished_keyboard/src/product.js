export const PRICE = 189

export const LIGHTS = [
  { name: 'Ember', from: '#1F9DFF', to: '#FF4D0D' },
  { name: 'Aurora', from: '#2F6BFF', to: '#FF2F9E' },
  { name: 'Reactor', from: '#00D5C0', to: '#B6FF1F' },
  { name: 'Lava', from: '#FF1A2E', to: '#FFAE1A' },
]

export const CASES = [
  { name: 'Gunmetal', color: '#4A4E57' },
  { name: 'Bone', color: '#A39C8E' },
  { name: 'Copper', color: '#A55A36' },
]

export const formatPrice = (euros) => `€${euros.toLocaleString('en')}`
