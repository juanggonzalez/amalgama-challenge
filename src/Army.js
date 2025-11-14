import { Pikeman, Archer, Knight } from './Unit.js';
import { INITIAL_UNIT_QUANTITIES } from './Civilization.js';

/**
 * Army class representing a military force
 */
export class Army {
  constructor(civilization) {
    this.civilization = civilization;
    this.gold = 1000;
    this.units = [];
    this.battleHistory = [];
    this._initializeUnits();
  }

  /**
   * Initialize units based on civilization
   */
  _initializeUnits() {
    const quantities = this._getInitialQuantities();
    
    for (let i = 0; i < quantities.pikemen; i++) {
      this.units.push(new Pikeman());
    }
    
    for (let i = 0; i < quantities.archers; i++) {
      this.units.push(new Archer());
    }
    
    for (let i = 0; i < quantities.knights; i++) {
      this.units.push(new Knight());
    }
  }

  /**
   * Get initial unit quantities for this civilization
   */
  _getInitialQuantities() {
    return INITIAL_UNIT_QUANTITIES[this.civilization];
  }

  /**
   * Get total army strength points
   */
  getTotalStrength() {
    return this.units.reduce((total, unit) => total + unit.getBattleStrength(), 0);
  }

  /**
   * Get current gold amount
   */
  getGold() {
    return this.gold;
  }

  /**
   * Add gold to the army
   */
  addGold(amount) {
    this.gold += amount;
  }

  /**
   * Spend gold (returns true if successful, false if insufficient)
   */
  spendGold(amount) {
    if (this.gold >= amount) {
      this.gold -= amount;
      return true;
    }
    return false;
  }

  /**
   * Train a unit
   * @param {number} unitIndex - Index of the unit to train
   * @returns {boolean} - True if training was successful
   */
  trainUnit(unitIndex) {
    if (unitIndex < 0 || unitIndex >= this.units.length) {
      return false;
    }

    const unit = this.units[unitIndex];
    const trainingCost = this._getTrainingCost(unit.getType());
    
    if (!this.spendGold(trainingCost)) {
      return false;
    }

    const trainingPoints = this._getTrainingPoints(unit.getType());
    unit.train(trainingPoints);
    return true;
  }

  /**
   * Get training cost for a unit type
   */
  _getTrainingCost(unitType) {
    const costs = {
      'Pikeman': 10,
      'Archer': 20,
      'Knight': 30
    };
    return costs[unitType] || 0;
  }

  /**
   * Get training points for a unit type
   */
  _getTrainingPoints(unitType) {
    const points = {
      'Pikeman': 3,
      'Archer': 7,
      'Knight': 10
    };
    return points[unitType] || 0;
  }

  /**
   * Transform a unit to another type
   * @param {number} unitIndex - Index of the unit to transform
   * @param {string} targetType - Target unit type ('Archer' or 'Knight')
   * @returns {boolean} - True if transformation was successful
   */
  transformUnit(unitIndex, targetType) {
    if (unitIndex < 0 || unitIndex >= this.units.length) {
      return false;
    }

    const unit = this.units[unitIndex];
    const transformationCost = this._getTransformationCost(unit.getType(), targetType);
    
    if (transformationCost === -1 || !this.spendGold(transformationCost)) {
      return false;
    }

    const age = unit.getAge();
    const currentStrength = unit.getBattleStrength();
    const baseStrength = unit.baseStrength;
    const trainingPoints = unit.trainingPoints;

    // Create new unit of target type
    let newUnit;
    if (targetType === 'Archer') {
      newUnit = new Archer(age);
    } else if (targetType === 'Knight') {
      newUnit = new Knight(age);
    } else {
      return false;
    }

    // Preserve training points (adjust for base strength difference)
    const strengthDifference = currentStrength - baseStrength;
    if (strengthDifference > 0) {
      newUnit.train(strengthDifference);
    }

    this.units[unitIndex] = newUnit;
    return true;
  }

  /**
   * Get transformation cost for converting one unit type to another
   */
  _getTransformationCost(fromType, toType) {
    if (fromType === 'Pikeman' && toType === 'Archer') {
      return 30;
    } else if (fromType === 'Archer' && toType === 'Knight') {
      return 40;
    } else if (fromType === 'Knight') {
      return -1; // Knights cannot be transformed
    }
    return -1;
  }

  /**
   * Remove units from the army (used after battle losses)
   * @param {Array<number>} unitIndices - Array of unit indices to remove
   */
  removeUnits(unitIndices) {
    // Sort indices in descending order to remove from end to start
    const sortedIndices = [...unitIndices].sort((a, b) => b - a);
    sortedIndices.forEach(index => {
      if (index >= 0 && index < this.units.length) {
        this.units.splice(index, 1);
      }
    });
  }

  /**
   * Get the two units with highest strength (for battle losses)
   */
  getTwoHighestStrengthUnits() {
    const unitsWithIndices = this.units.map((unit, index) => ({
      unit,
      index,
      strength: unit.getBattleStrength()
    }));

    unitsWithIndices.sort((a, b) => b.strength - a.strength);
    return unitsWithIndices.slice(0, 2).map(u => u.index);
  }

  /**
   * Get a random unit index (for tie situations)
   */
  getRandomUnitIndex() {
    if (this.units.length === 0) return -1;
    return Math.floor(Math.random() * this.units.length);
  }

  /**
   * Record a battle in the history
   */
  recordBattle(enemyCivilization, won, goldEarned = 0) {
    this.battleHistory.push({
      enemyCivilization,
      won,
      goldEarned,
      timestamp: new Date()
    });
  }

  /**
   * Get battle history
   */
  getBattleHistory() {
    return [...this.battleHistory];
  }

  /**
   * Get civilization
   */
  getCivilization() {
    return this.civilization;
  }

  /**
   * Get all units
   */
  getUnits() {
    return [...this.units];
  }
}
