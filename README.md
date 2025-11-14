# Army Modeling Exercise

Exercise implementation for modeling armies with units, training, transformation, and battles.

## What does this app do?

This application models military armies with the following features:

- **Armies**: Create armies for different civilizations (Chinese, English, Byzantines) with initial units and 1000 gold coins
- **Units**: Three types of units (Pikemen, Archers, Knights) with different base strength points
- **Training**: Train units to increase their strength at a cost in gold
- **Transformation**: Transform units to other types (Pikeman → Archer → Knight) with cost
- **Battles**: Execute battles between armies where the winner receives gold and the loser loses units

## How to run

To run the demo application:

```bash
npm start
```

Or directly with Node.js:

```bash
node index.js
```

This will execute a complete example showing:
1. Initial army setup for all civilizations
2. Unit training
3. Unit transformation
4. Battle execution
5. Battle history

## Requirements

- Node.js (version 14 or higher recommended)
- No additional dependencies required
