export default {
  "banana": {
    "title": "Banana bread",
    "defaults": {
      "amount": 3,
      "flour": "self",
      "fat": "butter",
      "extra": "none"
    },
    "fields": [
      [
        "amount",
        "How many bananas have you got?",
        1,
        8
      ],
      [
        "flour",
        "What flour have you got?",
        [
          "self",
          "plain"
        ]
      ],
      [
        "fat",
        "What fat are you using?",
        [
          "butter",
          "oil"
        ]
      ],
      [
        "extra",
        "Any extras?",
        [
          "none",
          "chocolate",
          "walnuts",
          "raisins"
        ]
      ]
    ]
  },
  "curry": {
    "title": "Chicken curry",
    "defaults": {
      "amount": 500,
      "paste": "tikka",
      "liquid": "coconut milk"
    },
    "fields": [
      [
        "amount",
        "How much chicken (g)?",
        100,
        2000
      ],
      [
        "paste",
        "Which curry paste?",
        [
          "tikka",
          "madras",
          "korma"
        ]
      ],
      [
        "liquid",
        "What have you got?",
        [
          "coconut milk",
          "double cream",
          "Elmlea"
        ]
      ]
    ]
  }
  ,...{
  "muffins": {
    "title": "Banana and chocolate-caramel muffins",
    "defaults": {
      "amount": 12
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 15,
    "cook": 25,
    "profile": "Sweet treat",
    "healthy": false,
    "servings": 12,
    "ingredients": [
      [
        5,
        "small bananas"
      ],
      [
        250,
        "g plain flour"
      ],
      [
        100,
        "g butter"
      ],
      [
        100,
        "g sugar"
      ],
      [
        2,
        "eggs"
      ],
      [
        1,
        "tsp vanilla"
      ],
      [
        1,
        "tsp bicarbonate of soda"
      ],
      [
        1,
        "pinch salt"
      ],
      [
        125,
        "g chocolate-caramel buttons"
      ],
      [
        2,
        "tbsp milk"
      ]
    ],
    "steps": [
      "Mash {0}; melt {2}.",
      "Whisk {3}, {4}, {5} and butter; mix in bananas.",
      "Fold in {1}, {6}, {7} and {8}; loosen with up to {9}.",
      "Divide into lined muffin tins (15cm parchment squares work as tulip cases). Bake at 160°C fan / 180°C for 20–25 minutes."
    ],
    "source": "Recovered earlier recipe"
  },
  "shepherd": {
    "title": "Shepherd’s pie",
    "defaults": {
      "amount": 4
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 20,
    "cook": 45,
    "profile": "Comfort food",
    "healthy": false,
    "servings": 4,
    "ingredients": [
      [
        500,
        "g lamb mince"
      ],
      [
        800,
        "g potatoes"
      ],
      [
        1,
        "onion"
      ],
      [
        2,
        "carrots"
      ],
      [
        150,
        "g peas"
      ],
      [
        250,
        "ml stock"
      ],
      [
        1,
        "tbsp tomato purée"
      ],
      [
        30,
        "g butter"
      ]
    ],
    "steps": [
      "Boil {1} until tender; mash with {7}.",
      "Brown {0}; add chopped {2}, {3}, {6} and {5}. Simmer 15 minutes; add {4}.",
      "Top with mash and bake at 180°C fan for 25 minutes until bubbling."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "sausages": {
    "title": "BBQ sausages and bacon",
    "defaults": {
      "amount": 2
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 10,
    "cook": 25,
    "profile": "Rich; occasional",
    "healthy": false,
    "servings": 2,
    "ingredients": [
      [
        4,
        "sausages"
      ],
      [
        4,
        "rashers bacon"
      ],
      [
        2,
        "tbsp BBQ sauce"
      ]
    ],
    "steps": [
      "Cook {0} in a frying pan over medium heat until cooked through.",
      "Fry {1} until crisp; add to sausages.",
      "Glaze with {2} in the final minute; serve with vegetables or potatoes."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "seabass": {
    "title": "Smoked sea bass rice",
    "defaults": {
      "amount": 2
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 10,
    "cook": 20,
    "profile": "Fish; add greens",
    "healthy": true,
    "servings": 2,
    "ingredients": [
      [
        200,
        "g smoked sea bass"
      ],
      [
        150,
        "g brown rice"
      ],
      [
        150,
        "g peas"
      ],
      [
        1,
        "lemon"
      ],
      [
        1,
        "tbsp olive oil"
      ]
    ],
    "steps": [
      "Cook {1} according to packet instructions; add {2} near the end.",
      "Check whether {0} is ready to eat; cook according to packaging if required, remove bones and flake.",
      "Fold fish into rice with {4} and juice from {3}."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "casserole": {
    "title": "Chicken casserole",
    "defaults": {
      "amount": 4
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 15,
    "cook": 45,
    "profile": "Protein and vegetables",
    "healthy": true,
    "servings": 4,
    "ingredients": [
      [
        600,
        "g chicken"
      ],
      [
        2,
        "carrots"
      ],
      [
        1,
        "onion"
      ],
      [
        2,
        "celery sticks"
      ],
      [
        400,
        "ml reduced-salt stock"
      ],
      [
        1,
        "tbsp oil"
      ],
      [
        1,
        "tsp thyme"
      ]
    ],
    "steps": [
      "Brown {0} in {5}.",
      "Add chopped {1}, {2}, {3}, {6} and {4}.",
      "Cover and simmer until vegetables are tender and chicken reaches 75°C, about 35–45 minutes."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "stew": {
    "title": "Beef stew",
    "defaults": {
      "amount": 4
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 20,
    "cook": 120,
    "profile": "Comfort food; vegetables",
    "healthy": false,
    "servings": 4,
    "ingredients": [
      [
        500,
        "g stewing beef"
      ],
      [
        2,
        "carrots"
      ],
      [
        1,
        "onion"
      ],
      [
        400,
        "g potatoes"
      ],
      [
        500,
        "ml stock"
      ],
      [
        1,
        "tbsp flour"
      ],
      [
        1,
        "tbsp oil"
      ]
    ],
    "steps": [
      "Coat {0} in {5} and brown in {6}.",
      "Add chopped {1}, {2}, {3} and {4}.",
      "Cover and simmer gently for about two hours until beef is tender."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "dumplings": {
    "title": "Suet dumplings",
    "defaults": {
      "amount": 4
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 10,
    "cook": 25,
    "profile": "Rich side",
    "healthy": false,
    "servings": 4,
    "ingredients": [
      [
        100,
        "g self-raising flour"
      ],
      [
        50,
        "g suet"
      ],
      [
        60,
        "ml water"
      ],
      [
        1,
        "pinch salt"
      ]
    ],
    "steps": [
      "Mix {0}, {1} and {3}; gradually add up to {2} to make a soft dough.",
      "Shape into balls; place on simmering stew, cover and cook 20–25 minutes."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "crumble": {
    "title": "Blackberry crumble",
    "defaults": {
      "amount": 4
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 15,
    "cook": 35,
    "profile": "Sweet treat",
    "healthy": false,
    "servings": 4,
    "ingredients": [
      [
        400,
        "g blackberries"
      ],
      [
        150,
        "g plain flour"
      ],
      [
        75,
        "g butter"
      ],
      [
        75,
        "g sugar"
      ]
    ],
    "steps": [
      "Put {0} in a baking dish with a little of {3}.",
      "Rub {2} into {1}; mix in remaining sugar and scatter over fruit.",
      "Bake at 180°C fan for 30–35 minutes."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "banoffee": {
    "title": "Banoffee pie",
    "defaults": {
      "amount": 8
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 20,
    "cook": 120,
    "profile": "Sweet treat; chilling",
    "healthy": false,
    "servings": 8,
    "ingredients": [
      [
        250,
        "g digestive biscuits"
      ],
      [
        100,
        "g butter"
      ],
      [
        397,
        "g caramel"
      ],
      [
        3,
        "bananas"
      ],
      [
        300,
        "ml double cream"
      ]
    ],
    "steps": [
      "Crush {0}, mix with melted {1}, press into tin and chill.",
      "Spread {2} over base; slice {3} on top.",
      "Whip {4}, spoon over and chill until set."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "jelly": {
    "title": "Gummy sweet jelly",
    "defaults": {
      "amount": 4
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 10,
    "cook": 240,
    "profile": "Sweet treat; chilling",
    "healthy": false,
    "servings": 4,
    "ingredients": [
      [
        150,
        "g gummy sweets"
      ],
      [
        250,
        "ml water"
      ]
    ],
    "steps": [
      "Gently heat {0} with {1}, stirring until dissolved.",
      "Pour into moulds and refrigerate until set; texture varies with sweets used."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "toast": {
    "title": "Honey butter toast",
    "defaults": {
      "amount": 2
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 5,
    "cook": 5,
    "profile": "Sweet snack",
    "healthy": false,
    "servings": 2,
    "ingredients": [
      [
        2,
        "slices bread"
      ],
      [
        20,
        "g butter"
      ],
      [
        1,
        "tbsp honey"
      ]
    ],
    "steps": [
      "Toast {0}.",
      "Mix softened {1} with {2} and spread over warm toast."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "cordial": {
    "title": "Blackberry cordial",
    "defaults": {
      "amount": 6
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 10,
    "cook": 20,
    "profile": "Sweet drink; dilute",
    "healthy": false,
    "servings": 6,
    "ingredients": [
      [
        500,
        "g blackberries"
      ],
      [
        250,
        "ml water"
      ],
      [
        200,
        "g sugar"
      ],
      [
        1,
        "lemon"
      ]
    ],
    "steps": [
      "Simmer {0} with {1} for 15 minutes; strain.",
      "Add {2} and juice of {3}; heat until dissolved.",
      "Cool, refrigerate and dilute to taste; use within a few days or freeze."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "torrijas": {
    "title": "Torrijas",
    "defaults": {
      "amount": 4
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 15,
    "cook": 15,
    "profile": "Sweet treat",
    "healthy": false,
    "servings": 4,
    "ingredients": [
      [
        4,
        "thick slices bread"
      ],
      [
        300,
        "ml milk"
      ],
      [
        2,
        "eggs"
      ],
      [
        1,
        "tsp cinnamon"
      ],
      [
        2,
        "tbsp sugar"
      ],
      [
        2,
        "tbsp oil"
      ]
    ],
    "steps": [
      "Warm {1} with {3}; soak {0} briefly.",
      "Beat {2}; dip soaked bread and fry in {5} until golden on both sides.",
      "Sprinkle with {4}."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "tresleches": {
    "title": "Tres leches cake",
    "defaults": {
      "amount": 8
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 20,
    "cook": 210,
    "profile": "Sweet treat; chilling",
    "healthy": false,
    "servings": 8,
    "ingredients": [
      [
        4,
        "eggs"
      ],
      [
        150,
        "g sugar"
      ],
      [
        150,
        "g plain flour"
      ],
      [
        1,
        "tsp baking powder"
      ],
      [
        397,
        "g condensed milk"
      ],
      [
        410,
        "g evaporated milk"
      ],
      [
        200,
        "ml milk"
      ],
      [
        200,
        "ml whipping cream"
      ]
    ],
    "steps": [
      "Whisk {0} and {1} until thick; fold in {2} and {3}. Bake at 160°C fan for 25–30 minutes.",
      "Cool and pierce cake; mix {4}, {5}, {6} and pour gradually over.",
      "Chill at least three hours; whip {7} and spread over cake."
    ],
    "source": "Reconstructed from earlier discussion; quantities are suggested"
  },
  "lentils": {
    "title": "Tomato and lentil soup",
    "defaults": {
      "amount": 4
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 10,
    "cook": 30,
    "profile": "Fibre-rich; plant protein",
    "healthy": true,
    "servings": 4,
    "ingredients": [
      [
        200,
        "g red lentils"
      ],
      [
        400,
        "g chopped tomatoes"
      ],
      [
        1,
        "onion"
      ],
      [
        2,
        "carrots"
      ],
      [
        750,
        "ml reduced-salt stock"
      ],
      [
        1,
        "tbsp olive oil"
      ]
    ],
    "steps": [
      "Soften chopped {2} and {3} in {5}.",
      "Add rinsed {0}, {1} and {4}; simmer 25–30 minutes until soft."
    ],
    "source": "New recommendation"
  },
  "salmon": {
    "title": "Salmon and roasted vegetables",
    "defaults": {
      "amount": 2
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 10,
    "cook": 25,
    "profile": "Oily fish; vegetables",
    "healthy": true,
    "servings": 2,
    "ingredients": [
      [
        2,
        "salmon fillets"
      ],
      [
        300,
        "g broccoli"
      ],
      [
        300,
        "g potatoes"
      ],
      [
        1,
        "pepper"
      ],
      [
        1,
        "tbsp olive oil"
      ],
      [
        1,
        "lemon"
      ]
    ],
    "steps": [
      "Chop {2} and {3}; toss in {4} and roast at 200°C fan for 15 minutes.",
      "Add {0} and {1}; roast another 10–15 minutes until fish is cooked through.",
      "Finish with juice from {5}."
    ],
    "source": "New recommendation"
  },
  "chickpeas": {
    "title": "Chickpea and spinach curry",
    "defaults": {
      "amount": 2
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ]
    ],
    "prep": 10,
    "cook": 25,
    "profile": "Fibre-rich; plant protein",
    "healthy": true,
    "servings": 2,
    "ingredients": [
      [
        400,
        "g tin chickpeas"
      ],
      [
        400,
        "g chopped tomatoes"
      ],
      [
        150,
        "g spinach"
      ],
      [
        1,
        "onion"
      ],
      [
        1,
        "tbsp curry paste"
      ],
      [
        1,
        "tbsp oil"
      ]
    ],
    "steps": [
      "Soften chopped {3} in {5}; stir in {4}.",
      "Add drained {0} and {1}; simmer 20 minutes.",
      "Stir in {2} until wilted."
    ],
    "source": "New recommendation"
  }
}
};