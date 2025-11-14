import { Army } from './src/Army.js';
import { Civilization } from './src/Civilization.js';
import { Battle } from './src/Battle.js';

function main() {
  console.log('=== Army Modeling Exercise Demo ===\n');

  // Create armies for different civilizations
  const chineseArmy = new Army(Civilization.CHINESE);
  const englishArmy = new Army(Civilization.ENGLISH);
  const byzantineArmy = new Army(Civilization.BYZANTINES);

  console.log('1. Initial Army Setup:');
  console.log(`Chinese Army: ${chineseArmy.getUnits().length} units, ${chineseArmy.getGold()} gold, Strength: ${chineseArmy.getTotalStrength()}`);
  console.log(`English Army: ${englishArmy.getUnits().length} units, ${englishArmy.getGold()} gold, Strength: ${englishArmy.getTotalStrength()}`);
  console.log(`Byzantine Army: ${byzantineArmy.getUnits().length} units, ${byzantineArmy.getGold()} gold, Strength: ${byzantineArmy.getTotalStrength()}\n`);

  // Training example
  console.log('2. Training Units:');
  console.log(`Before training - Archer strength: ${chineseArmy.getUnits()[2].getStrength()}`);
  chineseArmy.trainUnit(2); // Train first archer
  console.log(`After training - Archer strength: ${chineseArmy.getUnits()[2].getStrength()}`);
  console.log(`Gold after training: ${chineseArmy.getGold()}\n`);

  // Transformation example
  console.log('3. Unit Transformation:');
  const pikemanIndex = 0;
  console.log(`Before transformation - Unit type: ${chineseArmy.getUnits()[pikemanIndex].getType()}`);
  chineseArmy.transformUnit(pikemanIndex, 'Archer');
  console.log(`After transformation - Unit type: ${chineseArmy.getUnits()[pikemanIndex].getType()}`);
  console.log(`Gold after transformation: ${chineseArmy.getGold()}\n`);

  // Battle example
  console.log('4. Battle Example:');
  console.log(`Before battle - Chinese Strength: ${chineseArmy.getTotalStrength()}, Units: ${chineseArmy.getUnits().length}`);
  console.log(`Before battle - English Strength: ${englishArmy.getTotalStrength()}, Units: ${englishArmy.getUnits().length}`);
  
  const battleResult = Battle.execute(chineseArmy, englishArmy);
  
  console.log(`Battle Result:`);
  console.log(`  Winner: ${battleResult.winner.getCivilization()} (Strength: ${battleResult.winner.getTotalStrength()}, Gold: ${battleResult.winner.getGold()})`);
  console.log(`  Loser: ${battleResult.loser.getCivilization()} (Units: ${battleResult.loser.getUnits().length})`);
  console.log(`After battle - Chinese Strength: ${chineseArmy.getTotalStrength()}, Units: ${chineseArmy.getUnits().length}, Gold: ${chineseArmy.getGold()}`);
  console.log(`After battle - English Strength: ${englishArmy.getTotalStrength()}, Units: ${englishArmy.getUnits().length}, Gold: ${englishArmy.getGold()}\n`);

  // Battle history
  console.log('5. Battle History:');
  chineseArmy.getBattleHistory().forEach((battle, index) => {
    console.log(`  Battle ${index + 1}: vs ${battle.enemyCivilization}, Won: ${battle.won}, Gold: ${battle.goldEarned}`);
  });

  console.log('\n=== Demo Complete ===');
}

// Run the demo
main();
