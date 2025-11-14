/**
 * Civilization enum with initial unit quantities
 */
export const Civilization = {
  CHINESE: 'Chinese',
  ENGLISH: 'English',
  BYZANTINES: 'Byzantines'
};

/**
 * Initial unit quantities per civilization
 */
export const INITIAL_UNIT_QUANTITIES = {
  [Civilization.CHINESE]: {
    pikemen: 2,
    archers: 25,
    knights: 2
  },
  [Civilization.ENGLISH]: {
    pikemen: 10,
    archers: 10,
    knights: 10
  },
  [Civilization.BYZANTINES]: {
    pikemen: 5,
    archers: 8,
    knights: 15
  }
};
