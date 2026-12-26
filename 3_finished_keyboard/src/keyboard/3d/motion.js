/** A number that moves to its target calmly, without swinging past it. */
export class Calm {
  constructor(value, speed) {
    Object.assign(this, { value, speed, velocity: 0 })
  }

  step(target, seconds, speed = this.speed) {
    const distance = this.value - target
    const fade = Math.exp(-speed * seconds)
    const change = (this.velocity + speed * distance) * seconds
    this.value = target + (distance + change) * fade
    this.velocity = (this.velocity - speed * change) * fade
    if (Math.abs(this.value - target) < 1e-4 && Math.abs(this.velocity) < 1e-3) this.set(target)
    return this.value
  }

  set(value) {
    this.value = value
    this.velocity = 0
    return value
  }
}
