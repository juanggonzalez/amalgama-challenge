/**
 * Base class for all unit types
 */
export class Unit {
  constructor(unitType, baseStrength, age = 0) {
    this.unitType = unitType;
    this.baseStrength = baseStrength;
    this.currentStrength = baseStrength;
    this.age = age;
    this.trainingPoints = 0;
  }

  /**
   * Get the age of the unit in years
   */
  getAge() {
    return this.age;
  }

  /**
   * Get the total strength points (base + training)
   */
  getStrength() {
    return this.currentStrength;
  }

  /**
   * Get the total strength points for battle calculations
   */
  getBattleStrength() {
    return this.currentStrength;
  }

  /**
   * Train the unit, adding training points to its strength
   * @param {number} points - Strength points to add
   */
  train(points) {
    this.trainingPoints += points;
    this.currentStrength += points;
  }

  /**
   * Get the unit type
   */
  getType() {
    return this.unitType;
  }

  /**
   * Age the unit by one year
   */
  ageByYear() {
    this.age++;
  }
}

/**
 * Pikeman unit - base strength: 5
 */
export class Pikeman extends Unit {
  constructor(age = 0) {
    super('Pikeman', 5, age);
  }
}

/**
 * Archer unit - base strength: 10
 */
export class Archer extends Unit {
  constructor(age = 0) {
    super('Archer', 10, age);
  }
}

/**
 * Knight unit - base strength: 20
 */
export class Knight extends Unit {
  constructor(age = 0) {
    super('Knight', 20, age);
  }
}
