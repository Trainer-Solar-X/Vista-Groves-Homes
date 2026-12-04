const row = entries => entries.map(([number, status]) => ({ number: String(number), status }));

export const communitySitePlans = {
  'canopyglade-grove': {
    street: 'Canopyglade Grove Way',
    amenities: [
      ['entry', 'Sales office', 'house'], ['overlook', 'Pond overlook', 'water'],
      ['west', 'Pool & cabanas', 'pool'], ['center', 'Play & picnic lawn', 'park'],
      ['east', 'Dog park', 'dog'], ['trail', 'Oak Loop Trail', 'trail'],
    ],
    northLots: row([[14,'sold'], [15,'sold'], [16,'reserved'], [17,'available'], [18,'available'], [19,'reserved']]),
    southLots: row([[26,'sold'], [27,'reserved'], [28,'available'], [42,'available'], [43,'sold'], [44,'available']]),
  },
  'lakeview-preserve': {
    street: 'Lakeview Preserve Loop',
    amenities: [
      ['overlook', 'Lake overlook', 'water'], ['west', 'Community pool', 'pool'],
      ['center', 'Playground', 'park'], ['trail', 'Walking trails', 'trail'],
    ],
    northLots: row([[14,'sold'], [15,'reserved'], [16,'sold'], [17,'available'], [18,'available'], [19,'sold']]),
    southLots: row([[20,'sold'], [21,'available'], [22,'reserved'], [23,'available'], [24,'sold'], [25,'available']]),
  },
  'cypress-hammock': {
    street: 'Cypress Hammock Loop',
    amenities: [
      ['west', 'Cabana pool', 'pool'], ['center', 'Fitness lawn', 'fitness'],
      ['east', 'Dog park', 'dog'], ['trail', 'Pocket parks', 'park'],
    ],
    northLots: row([[29,'sold'], [30,'sold'], [31,'reserved'], [32,'available'], [33,'sold'], [34,'reserved']]),
    southLots: row([[35,'sold'], [36,'reserved'], [37,'available'], [38,'sold'], [39,'available'], [40,'sold']]),
  },
  'solara-grove': {
    street: 'Solara Grove Loop',
    amenities: [
      ['entry', 'Clubhouse', 'house'], ['west', 'Splash pad', 'water'],
      ['center', 'Sports field', 'fitness'], ['trail', 'Nature paths', 'trail'],
    ],
    northLots: row([[8,'sold'], [9,'available'], [10,'reserved'], [11,'available'], [12,'available'], [13,'sold']]),
    southLots: row([[14,'available'], [15,'sold'], [16,'available'], [17,'reserved'], [18,'sold'], [19,'available']]),
  },
};
