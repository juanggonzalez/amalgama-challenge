import { Army } from './Army.js';

/**
 * Battle system for handling conflicts between armies
 */
export class Battle {
  /**
   * Execute a battle between two armies
   * @param {Army} attacker - The attacking army
   * @param {Army} defender - The defending army
   * @returns {Object} - Battle result with winner, loser, and tie information
   */
  static execute(attacker, defender) {
    const attackerStrength = attacker.getTotalStrength();
    const defenderStrength = defender.getTotalStrength();

    let result;

    if (attackerStrength > defenderStrength) {
      // Attacker wins
      this._handleWinner(attacker, defender);
      this._handleLoser(defender);
      
      result = {
        winner: attacker,
        loser: defender,
        tie: false
      };
    } else if (defenderStrength > attackerStrength) {
      // Defender wins
      this._handleWinner(defender, attacker);
      this._handleLoser(attacker);
      
      result = {
        winner: defender,
        loser: attacker,
        tie: false
      };
    } else {
      // Tie - both lose a unit
      this._handleTie(attacker, defender);
      
      result = {
        winner: null,
        loser: null,
        tie: true,
        attacker,
        defender
      };
    }

    return result;
  }

  /**
   * Handle winner consequences (receive 100 gold)
   */
  static _handleWinner(winner, loser) {
    winner.addGold(100);
    winner.recordBattle(loser.getCivilization(), true, 100);
    loser.recordBattle(winner.getCivilization(), false, 0);
  }

  /**
   * Handle loser consequences (lose two highest strength units)
   */
  static _handleLoser(loser) {
    const unitsToRemove = loser.getTwoHighestStrengthUnits();
    if (unitsToRemove.length > 0) {
      loser.removeUnits(unitsToRemove);
    }
  }

  /**
   * Handle tie consequences (both lose one unit)
   * Implementation decision: both armies lose a random unit
   */
  static _handleTie(army1, army2) {
    // Remove one unit from each army (random selection)
    const unitIndex1 = army1.getRandomUnitIndex();
    const unitIndex2 = army2.getRandomUnitIndex();

    if (unitIndex1 !== -1) {
      army1.removeUnits([unitIndex1]);
    }
    
    if (unitIndex2 !== -1) {
      army2.removeUnits([unitIndex2]);
    }

    // Record battle as tie for both
    army1.recordBattle(army2.getCivilization(), false, 0);
    army2.recordBattle(army1.getCivilization(), false, 0);
  }
}
