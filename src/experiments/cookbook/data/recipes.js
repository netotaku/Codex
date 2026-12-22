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
  },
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
  },
  "healthy-1": {
    "title": "Apple porridge",
    "prep": 5,
    "cook": 8,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "ml milk"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "ml milk",
          "ml unsweetened fortified soya drink"
        ]
      ]
    ],
    "ingredients": [
      [
        80,
        "g oats"
      ],
      [
        400,
        "ml milk"
      ],
      [
        1,
        "apple"
      ],
      [
        0.5,
        "tsp cinnamon"
      ]
    ],
    "steps": [
      "Simmer {0} with {1} for 5–8 minutes, stirring.",
      "Grate {2} and stir in with {3}."
    ],
    "swapIndex": 1
  },
  "healthy-2": {
    "title": "Berry overnight oats",
    "prep": 5,
    "cook": 480,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "ml milk"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "ml milk",
          "ml unsweetened fortified soya drink"
        ]
      ]
    ],
    "ingredients": [
      [
        80,
        "g oats"
      ],
      [
        200,
        "ml milk"
      ],
      [
        100,
        "g plain yoghurt"
      ],
      [
        100,
        "g berries"
      ]
    ],
    "steps": [
      "Mix {0}, {1} and {2}; refrigerate overnight.",
      "Top with {3}."
    ],
    "swapIndex": 1
  },
  "healthy-3": {
    "title": "Banana oat pancakes",
    "prep": 5,
    "cook": 12,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        1,
        "banana"
      ],
      [
        2,
        "eggs"
      ],
      [
        60,
        "g oats"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Blend {0}, {1} and {2}.",
      "Heat {3} and fry small pancakes on both sides until set."
    ]
  },
  "healthy-4": {
    "title": "Mushroom omelette",
    "prep": 5,
    "cook": 10,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        4,
        "eggs"
      ],
      [
        150,
        "g mushrooms"
      ],
      [
        1,
        "tsp oil"
      ],
      [
        40,
        "g spinach"
      ]
    ],
    "steps": [
      "Slice {1} and fry in {2}; add {3}.",
      "Beat {0}, pour over and cook until set."
    ]
  },
  "healthy-5": {
    "title": "Avocado and egg toast",
    "prep": 5,
    "cook": 10,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        2,
        "eggs"
      ],
      [
        1,
        "avocado"
      ],
      [
        2,
        "slices wholemeal bread"
      ]
    ],
    "steps": [
      "Boil {0} until set to preference.",
      "Toast {2}, mash {1} and serve with peeled eggs."
    ]
  },
  "healthy-6": {
    "title": "Greek yoghurt fruit bowl",
    "prep": 5,
    "cook": 0,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g plain Greek yoghurt"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g plain Greek yoghurt",
          "g plain soya yoghurt"
        ]
      ]
    ],
    "ingredients": [
      [
        300,
        "g plain Greek yoghurt"
      ],
      [
        150,
        "g berries"
      ],
      [
        30,
        "g walnuts"
      ]
    ],
    "steps": [
      "Divide {0} between bowls.",
      "Top with {1} and chopped {2}."
    ],
    "swapIndex": 0
  },
  "healthy-7": {
    "title": "Tomato scrambled eggs",
    "prep": 5,
    "cook": 8,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        4,
        "eggs"
      ],
      [
        150,
        "g tomatoes"
      ],
      [
        1,
        "tsp oil"
      ],
      [
        2,
        "slices wholemeal bread"
      ]
    ],
    "steps": [
      "Chop {1} and soften in {2}.",
      "Add beaten {0} and stir until set; serve on toasted {3}."
    ]
  },
  "healthy-8": {
    "title": "Peanut butter banana toast",
    "prep": 5,
    "cook": 3,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        2,
        "slices wholemeal bread"
      ],
      [
        2,
        "tbsp peanut butter"
      ],
      [
        1,
        "banana"
      ]
    ],
    "steps": [
      "Toast {0}, spread with {1} and top with sliced {2}."
    ]
  },
  "healthy-9": {
    "title": "Carrot and ginger soup",
    "prep": 10,
    "cook": 25,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        400,
        "g carrots"
      ],
      [
        1,
        "onion"
      ],
      [
        1,
        "tsp grated ginger"
      ],
      [
        500,
        "ml reduced-salt stock"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Soften chopped {1} in {4}, add {2}, chopped {0} and {3}.",
      "Simmer until tender, then blend carefully."
    ]
  },
  "healthy-10": {
    "title": "Pea and mint soup",
    "prep": 5,
    "cook": 15,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g plain yoghurt"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g plain yoghurt",
          "g plain soya yoghurt"
        ]
      ]
    ],
    "ingredients": [
      [
        300,
        "g frozen peas"
      ],
      [
        400,
        "ml reduced-salt stock"
      ],
      [
        1,
        "tbsp mint"
      ],
      [
        80,
        "g plain yoghurt"
      ]
    ],
    "steps": [
      "Simmer {0} in {1} for 10 minutes.",
      "Add {2}, blend carefully and stir in {3}."
    ],
    "swapIndex": 3
  },
  "healthy-11": {
    "title": "White bean tomato soup",
    "prep": 10,
    "cook": 20,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g chopped tomatoes"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g chopped tomatoes",
          "g passata"
        ]
      ]
    ],
    "ingredients": [
      [
        240,
        "g drained cannellini beans"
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
        300,
        "ml reduced-salt stock"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Soften chopped {2} in {4}.",
      "Add {0}, {1} and {3}; simmer 15 minutes."
    ],
    "swapIndex": 1
  },
  "healthy-12": {
    "title": "Broccoli and potato soup",
    "prep": 10,
    "cook": 25,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        300,
        "g broccoli"
      ],
      [
        250,
        "g potatoes"
      ],
      [
        500,
        "ml reduced-salt stock"
      ],
      [
        1,
        "onion"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Soften chopped {3} in {4}.",
      "Add diced {1} and {2}; simmer 15 minutes, add {0} and cook until tender; blend."
    ]
  },
  "healthy-13": {
    "title": "Tuna and bean salad",
    "prep": 10,
    "cook": 0,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        120,
        "g drained tuna"
      ],
      [
        240,
        "g drained cannellini beans"
      ],
      [
        150,
        "g tomatoes"
      ],
      [
        1,
        "tbsp olive oil"
      ],
      [
        1,
        "tbsp lemon juice"
      ]
    ],
    "steps": [
      "Combine {0}, {1} and chopped {2}.",
      "Dress with {3} and {4}."
    ]
  },
  "healthy-14": {
    "title": "Chickpea cucumber salad",
    "prep": 10,
    "cook": 0,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        240,
        "g drained chickpeas"
      ],
      [
        150,
        "g cucumber"
      ],
      [
        150,
        "g tomatoes"
      ],
      [
        1,
        "tbsp olive oil"
      ],
      [
        1,
        "tbsp lemon juice"
      ]
    ],
    "steps": [
      "Dice {1} and {2}; combine with {0}.",
      "Dress with {3} and {4}."
    ]
  },
  "healthy-15": {
    "title": "Chicken hummus wraps",
    "prep": 10,
    "cook": 0,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        2,
        "wholemeal wraps"
      ],
      [
        160,
        "g cooked chicken"
      ],
      [
        60,
        "g hummus"
      ],
      [
        80,
        "g lettuce"
      ],
      [
        100,
        "g cucumber"
      ]
    ],
    "steps": [
      "Spread {0} with {2}.",
      "Fill with {1}, shredded {3} and sliced {4}; roll."
    ]
  },
  "healthy-16": {
    "title": "Egg and cress sandwiches",
    "prep": 5,
    "cook": 10,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g plain yoghurt"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g plain yoghurt",
          "g plain soya yoghurt"
        ]
      ]
    ],
    "ingredients": [
      [
        4,
        "slices wholemeal bread"
      ],
      [
        2,
        "eggs"
      ],
      [
        30,
        "g plain yoghurt"
      ],
      [
        20,
        "g cress"
      ]
    ],
    "steps": [
      "Hard-boil {1}, cool and peel.",
      "Mash with {2}, fill {0} and add {3}."
    ],
    "swapIndex": 2
  },
  "healthy-17": {
    "title": "Jacket potato with beans",
    "prep": 5,
    "cook": 60,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        2,
        "baking potatoes"
      ],
      [
        400,
        "g reduced-salt baked beans"
      ],
      [
        40,
        "g cheddar"
      ]
    ],
    "steps": [
      "Prick {0} and bake at 200°C fan until tender.",
      "Heat {1}, split potatoes and top with beans and grated {2}."
    ]
  },
  "healthy-18": {
    "title": "Cottage cheese jacket potato",
    "prep": 5,
    "cook": 60,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        2,
        "baking potatoes"
      ],
      [
        200,
        "g cottage cheese"
      ],
      [
        100,
        "g cucumber"
      ]
    ],
    "steps": [
      "Prick {0} and bake at 200°C fan until tender.",
      "Split and fill with {1}; serve with sliced {2}."
    ]
  },
  "healthy-19": {
    "title": "Lemon chicken traybake",
    "prep": 10,
    "cook": 35,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        300,
        "g chicken breast"
      ],
      [
        350,
        "g potatoes"
      ],
      [
        200,
        "g courgette"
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
      "Dice {1}, toss in half of {3} and roast at 200°C fan for 15 minutes.",
      "Add {0}, sliced {2}, remaining oil and juice of {4}; roast until chicken reaches 75°C and potatoes are tender."
    ]
  },
  "healthy-20": {
    "title": "Turkey meatballs and pasta",
    "prep": 15,
    "cook": 25,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g wholewheat pasta"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g wholewheat pasta",
          "g pasta"
        ]
      ]
    ],
    "ingredients": [
      [
        250,
        "g turkey mince"
      ],
      [
        150,
        "g wholewheat pasta"
      ],
      [
        400,
        "g passata"
      ],
      [
        1,
        "tsp dried oregano"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Shape {0} into small balls; brown in {4}.",
      "Add {2} and {3}, simmer until meatballs reach 75°C.",
      "Cook {1} according to packet and serve."
    ],
    "swapIndex": 1
  },
  "healthy-21": {
    "title": "Lentil bolognese",
    "prep": 10,
    "cook": 30,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g chopped tomatoes"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g chopped tomatoes",
          "g passata"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g red lentils"
      ],
      [
        400,
        "g chopped tomatoes"
      ],
      [
        1,
        "carrot"
      ],
      [
        1,
        "onion"
      ],
      [
        150,
        "g wholewheat spaghetti"
      ],
      [
        300,
        "ml water"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Soften chopped {2} and {3} in {6}.",
      "Add rinsed {0}, {1} and {5}; simmer until lentils soften.",
      "Cook {4} according to packet and serve."
    ],
    "swapIndex": 1
  },
  "healthy-22": {
    "title": "Baked cod with peas",
    "prep": 5,
    "cook": 25,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        2,
        "cod fillets"
      ],
      [
        300,
        "g potatoes"
      ],
      [
        150,
        "g peas"
      ],
      [
        1,
        "tbsp olive oil"
      ]
    ],
    "steps": [
      "Boil chopped {1} until tender.",
      "Brush {0} with {3} and bake at 180°C fan for 12–18 minutes until cooked through; check for bones.",
      "Cook {2} according to packet and serve."
    ]
  },
  "healthy-23": {
    "title": "Mackerel and potato salad",
    "prep": 10,
    "cook": 20,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g plain yoghurt"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g plain yoghurt",
          "g plain soya yoghurt"
        ]
      ]
    ],
    "ingredients": [
      [
        200,
        "g ready-to-eat smoked mackerel"
      ],
      [
        350,
        "g potatoes"
      ],
      [
        100,
        "g green beans"
      ],
      [
        60,
        "g plain yoghurt"
      ],
      [
        1,
        "tbsp lemon juice"
      ]
    ],
    "steps": [
      "Boil chopped {1} until tender; add {2} for final 5 minutes.",
      "Check {0} for bones and flake.",
      "Mix {3} and {4} and serve with fish and vegetables."
    ],
    "swapIndex": 3
  },
  "healthy-24": {
    "title": "Tofu vegetable stir-fry",
    "prep": 10,
    "cook": 15,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g brown rice"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g brown rice",
          "g white rice"
        ]
      ]
    ],
    "ingredients": [
      [
        250,
        "g firm tofu"
      ],
      [
        250,
        "g mixed stir-fry vegetables"
      ],
      [
        150,
        "g brown rice"
      ],
      [
        1,
        "tbsp oil"
      ],
      [
        1,
        "tbsp reduced-salt soy sauce"
      ]
    ],
    "steps": [
      "Cook {2} according to packet.",
      "Pat dry and cube {0}; fry in {3} until golden.",
      "Add {1} and {4}, stir-fry until tender-crisp and serve with rice."
    ],
    "swapIndex": 2
  },
  "healthy-25": {
    "title": "Chicken and broccoli rice",
    "prep": 10,
    "cook": 25,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g brown rice"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g brown rice",
          "g white rice"
        ]
      ]
    ],
    "ingredients": [
      [
        250,
        "g chicken breast"
      ],
      [
        150,
        "g brown rice"
      ],
      [
        200,
        "g broccoli"
      ],
      [
        1,
        "tbsp oil"
      ],
      [
        1,
        "tbsp reduced-salt soy sauce"
      ]
    ],
    "steps": [
      "Cook {1} according to packet.",
      "Dice {0}, fry in {3} until centre reaches 75°C.",
      "Steam {2} until tender and serve with chicken, rice and {4}."
    ],
    "swapIndex": 1
  },
  "healthy-26": {
    "title": "Black bean chilli",
    "prep": 10,
    "cook": 25,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g chopped tomatoes"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g chopped tomatoes",
          "g passata"
        ]
      ]
    ],
    "ingredients": [
      [
        240,
        "g drained black beans"
      ],
      [
        400,
        "g chopped tomatoes"
      ],
      [
        1,
        "pepper"
      ],
      [
        1,
        "onion"
      ],
      [
        1,
        "tsp cumin"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Soften chopped {2} and {3} in {5}.",
      "Add {0}, {1} and {4}; simmer 20 minutes."
    ],
    "swapIndex": 1
  },
  "healthy-27": {
    "title": "Sweet potato chickpea traybake",
    "prep": 10,
    "cook": 35,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        400,
        "g sweet potatoes"
      ],
      [
        240,
        "g drained chickpeas"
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
        "tsp paprika"
      ]
    ],
    "steps": [
      "Dice {0} and {2}; toss with {3} and {4}.",
      "Roast at 200°C fan for 20 minutes; add {1} and roast until tender."
    ]
  },
  "healthy-28": {
    "title": "Spinach and ricotta pasta",
    "prep": 5,
    "cook": 15,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g wholewheat pasta"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g wholewheat pasta",
          "g pasta"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g wholewheat pasta"
      ],
      [
        150,
        "g spinach"
      ],
      [
        120,
        "g ricotta"
      ],
      [
        1,
        "tsp olive oil"
      ]
    ],
    "steps": [
      "Cook {0} according to packet, reserving some cooking water.",
      "Wilt {1} in {3}; stir in {2} and pasta, loosening with reserved water."
    ],
    "swapIndex": 0
  },
  "healthy-29": {
    "title": "Roasted vegetable couscous",
    "prep": 10,
    "cook": 25,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        150,
        "g wholewheat couscous"
      ],
      [
        1,
        "courgette"
      ],
      [
        1,
        "pepper"
      ],
      [
        1,
        "red onion"
      ],
      [
        1,
        "tbsp olive oil"
      ],
      [
        120,
        "g drained chickpeas"
      ]
    ],
    "steps": [
      "Chop {1}, {2}, {3}; toss in {4} and roast at 200°C fan until tender.",
      "Prepare {0} according to packet; stir in {5} and roasted vegetables."
    ]
  },
  "healthy-30": {
    "title": "Beef and pepper stir-fry",
    "prep": 10,
    "cook": 15,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        250,
        "g lean beef strips"
      ],
      [
        2,
        "peppers"
      ],
      [
        150,
        "g wholewheat noodles"
      ],
      [
        1,
        "tbsp oil"
      ],
      [
        1,
        "tbsp reduced-salt soy sauce"
      ]
    ],
    "steps": [
      "Cook {2} according to packet.",
      "Fry {0} in {3} until cooked through; add sliced {1} and {4}, cook until tender-crisp.",
      "Toss with noodles."
    ]
  },
  "healthy-31": {
    "title": "Baked falafel bowls",
    "prep": 15,
    "cook": 25,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g plain yoghurt"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g plain yoghurt",
          "g plain soya yoghurt"
        ]
      ]
    ],
    "ingredients": [
      [
        240,
        "g drained chickpeas"
      ],
      [
        30,
        "g oats"
      ],
      [
        1,
        "tsp cumin"
      ],
      [
        1,
        "tbsp olive oil"
      ],
      [
        150,
        "g cucumber"
      ],
      [
        100,
        "g plain yoghurt"
      ]
    ],
    "steps": [
      "Mash {0} with {1} and {2}; shape into small patties and brush with {3}.",
      "Bake at 190°C fan for 20–25 minutes, turning once.",
      "Serve with sliced {4} and {5}."
    ],
    "swapIndex": 5
  },
  "healthy-32": {
    "title": "Prawn tomato pasta",
    "prep": 5,
    "cook": 15,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g wholewheat pasta"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g wholewheat pasta",
          "g pasta"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g wholewheat pasta"
      ],
      [
        200,
        "g raw peeled prawns"
      ],
      [
        300,
        "g passata"
      ],
      [
        1,
        "tsp olive oil"
      ],
      [
        1,
        "garlic clove"
      ]
    ],
    "steps": [
      "Cook {0} according to packet.",
      "Soften chopped {4} in {3}, add {2} and simmer 5 minutes.",
      "Add {1} and cook until opaque and cooked through; toss with pasta."
    ],
    "swapIndex": 0
  },
  "healthy-33": {
    "title": "Vegetable frittata",
    "prep": 10,
    "cook": 20,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        4,
        "eggs"
      ],
      [
        150,
        "g courgette"
      ],
      [
        100,
        "g peas"
      ],
      [
        40,
        "g cheddar"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Soften diced {1} and {2} in {4} in an ovenproof pan.",
      "Beat {0} with grated {3}, pour in and bake at 180°C fan until set."
    ]
  },
  "healthy-34": {
    "title": "Mushroom barley risotto",
    "prep": 10,
    "cook": 40,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        150,
        "g pearl barley"
      ],
      [
        200,
        "g mushrooms"
      ],
      [
        1,
        "onion"
      ],
      [
        600,
        "ml reduced-salt stock"
      ],
      [
        1,
        "tbsp olive oil"
      ]
    ],
    "steps": [
      "Soften chopped {2} and sliced {1} in {4}.",
      "Add rinsed {0} and {3} gradually; simmer until barley is tender, adding water if needed."
    ]
  },
  "healthy-35": {
    "title": "Sardines on toast",
    "prep": 5,
    "cook": 3,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        2,
        "slices wholemeal bread"
      ],
      [
        120,
        "g tinned sardines"
      ],
      [
        100,
        "g tomatoes"
      ],
      [
        1,
        "tbsp lemon juice"
      ]
    ],
    "steps": [
      "Toast {0}.",
      "Check {1} for any hard bones, serve on toast with sliced {2} and {3}."
    ]
  },
  "healthy-36": {
    "title": "Hummus and carrot sticks",
    "prep": 10,
    "cook": 0,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        240,
        "g drained chickpeas"
      ],
      [
        1,
        "tbsp tahini"
      ],
      [
        1,
        "tbsp lemon juice"
      ],
      [
        1,
        "tbsp olive oil"
      ],
      [
        200,
        "g carrots"
      ]
    ],
    "steps": [
      "Blend {0}, {1}, {2} and {3}, adding water to loosen.",
      "Peel and cut {4} into sticks; serve separately."
    ]
  },
  "healthy-37": {
    "title": "Apple and yoghurt dip",
    "prep": 5,
    "cook": 0,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g plain yoghurt"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g plain yoghurt",
          "g plain soya yoghurt"
        ]
      ]
    ],
    "ingredients": [
      [
        2,
        "apples"
      ],
      [
        150,
        "g plain yoghurt"
      ],
      [
        0.5,
        "tsp cinnamon"
      ]
    ],
    "steps": [
      "Slice {0}.",
      "Mix {1} with {2} and serve as a dip."
    ],
    "swapIndex": 1
  },
  "healthy-38": {
    "title": "Roasted chickpea snack",
    "prep": 5,
    "cook": 30,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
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
    "ingredients": [
      [
        240,
        "g drained chickpeas"
      ],
      [
        1,
        "tsp olive oil"
      ],
      [
        1,
        "tsp paprika"
      ]
    ],
    "steps": [
      "Dry {0} well and toss with {1} and {2}.",
      "Roast at 190°C fan for 25–30 minutes, shaking occasionally."
    ]
  },
  "healthy-39": {
    "title": "Berry banana smoothie",
    "prep": 5,
    "cook": 0,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g berries"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g berries",
          "g chopped fruit"
        ]
      ]
    ],
    "ingredients": [
      [
        1,
        "banana"
      ],
      [
        150,
        "g berries"
      ],
      [
        250,
        "ml milk"
      ],
      [
        30,
        "g oats"
      ]
    ],
    "steps": [
      "Blend {0}, {1}, {2} and {3} until smooth; serve immediately."
    ],
    "swapIndex": 1
  },
  "healthy-40": {
    "title": "Edamame and rice bowl",
    "prep": 5,
    "cook": 25,
    "profile": "Everyday balanced eating",
    "healthy": true,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "swap": "g brown rice"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "swap",
        "Which ingredient?",
        [
          "g brown rice",
          "g white rice"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g brown rice"
      ],
      [
        200,
        "g frozen shelled edamame"
      ],
      [
        100,
        "g cucumber"
      ],
      [
        1,
        "tbsp reduced-salt soy sauce"
      ]
    ],
    "steps": [
      "Cook {0} and {1} separately according to packets.",
      "Serve with sliced {2} and {3}."
    ],
    "swapIndex": 0
  },
  "arfid-1": {
    "title": "Plain buttered pasta",
    "prep": 5,
    "cook": 12,
    "profile": "Familiar ingredients; predictable preparation",
    "healthy": false,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g pasta"
      ],
      [
        20,
        "g butter"
      ],
      [
        30,
        "g grated cheddar"
      ]
    ],
    "steps": [
      "Cook {0} according to packet and drain.",
      "Serve with {1} and {2}."
    ]
  },
  "arfid-2": {
    "title": "Crispy chicken strips",
    "prep": 10,
    "cook": 20,
    "profile": "Familiar ingredients; predictable preparation",
    "healthy": false,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        250,
        "g chicken breast"
      ],
      [
        50,
        "ml milk"
      ],
      [
        60,
        "g breadcrumbs"
      ],
      [
        1,
        "tbsp oil"
      ]
    ],
    "steps": [
      "Cut {0} into even strips; dip in {1}, then {2}.",
      "Brush with {3} and bake at 200°C fan until centre reaches 75°C."
    ]
  },
  "arfid-3": {
    "title": "Smooth mashed potato",
    "prep": 5,
    "cook": 20,
    "profile": "Familiar ingredients; predictable preparation",
    "healthy": false,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        400,
        "g peeled potatoes"
      ],
      [
        30,
        "g butter"
      ],
      [
        60,
        "ml milk"
      ]
    ],
    "steps": [
      "Boil chopped {0} until tender and drain.",
      "Mash with {1} and warmed {2}; pass through a sieve if desired."
    ]
  },
  "arfid-4": {
    "title": "Plain rice and chicken",
    "prep": 5,
    "cook": 25,
    "profile": "Familiar ingredients; predictable preparation",
    "healthy": false,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g rice"
      ],
      [
        250,
        "g chicken breast"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Cook {0} according to packet.",
      "Cut {1} into even pieces and cook in {2} until centre reaches 75°C.",
      "Serve separately."
    ]
  },
  "arfid-5": {
    "title": "Cheese toastie",
    "prep": 5,
    "cook": 8,
    "profile": "Familiar ingredients; predictable preparation",
    "healthy": false,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        4,
        "slices bread"
      ],
      [
        80,
        "g cheddar"
      ],
      [
        20,
        "g butter"
      ]
    ],
    "steps": [
      "Fill {0} with sliced {1}; spread outside with {2}.",
      "Fry on medium heat until golden and cheese melts."
    ]
  },
  "arfid-6": {
    "title": "Smooth tomato pasta sauce",
    "prep": 5,
    "cook": 15,
    "profile": "Familiar ingredients; predictable preparation",
    "healthy": false,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        300,
        "g passata"
      ],
      [
        1,
        "tsp olive oil"
      ],
      [
        150,
        "g pasta"
      ]
    ],
    "steps": [
      "Simmer {0} with {1} for 10 minutes.",
      "Cook {2} according to packet; serve sauce separately if preferred."
    ]
  },
  "arfid-7": {
    "title": "Oven potato wedges",
    "prep": 5,
    "cook": 35,
    "profile": "Familiar ingredients; predictable preparation",
    "healthy": false,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        400,
        "g potatoes"
      ],
      [
        1,
        "tbsp oil"
      ]
    ],
    "steps": [
      "Cut {0} into even wedges, toss with {1}.",
      "Bake at 200°C fan until golden and tender, turning halfway."
    ]
  },
  "arfid-8": {
    "title": "Plain scrambled eggs",
    "prep": 5,
    "cook": 5,
    "profile": "Familiar ingredients; predictable preparation",
    "healthy": false,
    "arfid": false,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        4,
        "eggs"
      ],
      [
        20,
        "g butter"
      ],
      [
        2,
        "tbsp milk"
      ]
    ],
    "steps": [
      "Beat {0} with {2}.",
      "Melt {1} over low heat, stir in eggs and cook gently until set."
    ]
  },
  "arfid-bread-pasta-1": {
    "title": "Chicken and buttered pasta",
    "prep": 5,
    "cook": 20,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g pasta"
      ],
      [
        250,
        "g chicken breast"
      ],
      [
        20,
        "g butter"
      ]
    ],
    "steps": [
      "Cook {0} according to packet.",
      "Dice {1} evenly and fry in half of {2} until centre reaches 75°C.",
      "Toss pasta with remaining butter; serve chicken separately if preferred."
    ]
  },
  "arfid-bread-pasta-2": {
    "title": "Mild macaroni cheese",
    "prep": 5,
    "cook": 20,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g macaroni"
      ],
      [
        200,
        "ml milk"
      ],
      [
        60,
        "g cheddar"
      ],
      [
        15,
        "g plain flour"
      ],
      [
        15,
        "g butter"
      ]
    ],
    "steps": [
      "Cook {0} according to packet.",
      "Melt {4}, stir in {3}, then gradually whisk in {1}; simmer until smooth and thick.",
      "Stir in grated {2} off the heat; serve with pasta."
    ]
  },
  "arfid-bread-pasta-3": {
    "title": "Smooth tomato and beef pasta",
    "prep": 5,
    "cook": 25,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g pasta"
      ],
      [
        250,
        "g lean beef mince"
      ],
      [
        300,
        "g passata"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Cook {0} according to packet.",
      "Brown {1} in {3} thoroughly, breaking up lumps; add {2} and simmer 15 minutes until cooked through.",
      "Serve sauce separately if preferred."
    ]
  },
  "arfid-bread-pasta-4": {
    "title": "Mini pizza toasts",
    "prep": 5,
    "cook": 8,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        4,
        "slices bread"
      ],
      [
        80,
        "g passata"
      ],
      [
        80,
        "g mozzarella"
      ]
    ],
    "steps": [
      "Lightly toast {0}.",
      "Spread with {1} and top with grated {2}; grill until melted and golden."
    ]
  },
  "arfid-bread-pasta-5": {
    "title": "Chicken goujon sandwiches",
    "prep": 10,
    "cook": 20,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        250,
        "g chicken breast"
      ],
      [
        60,
        "g breadcrumbs"
      ],
      [
        50,
        "ml milk"
      ],
      [
        1,
        "tbsp oil"
      ],
      [
        4,
        "slices bread"
      ]
    ],
    "steps": [
      "Cut {0} into even strips; dip in {2}, then {1}.",
      "Brush with {3} and bake at 200°C fan until centre reaches 75°C, about 20 minutes.",
      "Serve with {4}, separately if preferred."
    ]
  },
  "arfid-bread-pasta-6": {
    "title": "Mild turkey burgers",
    "prep": 10,
    "cook": 15,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        250,
        "g turkey mince"
      ],
      [
        2,
        "bread rolls"
      ],
      [
        40,
        "g cheddar"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Shape {0} into two even patties per two portions.",
      "Fry in {3} until centre reaches 75°C; top with {2} if wanted.",
      "Serve with {1}."
    ]
  },
  "arfid-bread-pasta-7": {
    "title": "Tuna pasta",
    "prep": 5,
    "cook": 12,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g pasta"
      ],
      [
        120,
        "g drained tuna"
      ],
      [
        30,
        "g plain yoghurt"
      ]
    ],
    "steps": [
      "Cook {0} according to packet and drain.",
      "Flake {1} and offer {2} as an optional dressing; serve components separately if preferred."
    ]
  },
  "arfid-bread-pasta-8": {
    "title": "Chicken and cheese toastie",
    "prep": 5,
    "cook": 10,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        4,
        "slices bread"
      ],
      [
        120,
        "g cooked chicken"
      ],
      [
        60,
        "g cheddar"
      ],
      [
        15,
        "g butter"
      ]
    ],
    "steps": [
      "Fill {0} with {1} and sliced {2}.",
      "Spread outside with {3}; fry over medium heat until golden and piping hot throughout."
    ]
  },
  "arfid-bread-pasta-9": {
    "title": "Smooth tomato and lentil sauce",
    "prep": 5,
    "cook": 30,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g pasta"
      ],
      [
        80,
        "g red lentils"
      ],
      [
        300,
        "g passata"
      ],
      [
        250,
        "ml water"
      ]
    ],
    "steps": [
      "Rinse {1} and simmer with {2} and {3} until completely tender, about 25 minutes; blend carefully until smooth.",
      "Cook {0} according to packet; offer sauce separately and explain its ingredients."
    ]
  },
  "arfid-bread-pasta-10": {
    "title": "Mild chicken pasta bake",
    "prep": 10,
    "cook": 30,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        150,
        "g pasta"
      ],
      [
        250,
        "g chicken breast"
      ],
      [
        200,
        "ml milk"
      ],
      [
        60,
        "g cheddar"
      ],
      [
        15,
        "g flour"
      ],
      [
        15,
        "g butter"
      ]
    ],
    "steps": [
      "Cook {0} according to packet.",
      "Dice {1} and cook in half of {5} until centre reaches 75°C.",
      "Melt remaining butter, stir in {4}, whisk in {2} and simmer until thick; add grated {3}.",
      "Combine only if preferred; bake at 180°C fan for 10 minutes until bubbling, or serve separately."
    ]
  },
  "arfid-bread-pasta-11": {
    "title": "Beef burger in a bun",
    "prep": 5,
    "cook": 15,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        250,
        "g lean beef mince"
      ],
      [
        2,
        "bread rolls"
      ],
      [
        1,
        "tsp oil"
      ]
    ],
    "steps": [
      "Shape {0} into even patties.",
      "Fry in {2} until centre reaches 75°C.",
      "Serve with {1}, keeping components separate if preferred."
    ]
  },
  "arfid-bread-pasta-12": {
    "title": "Scrambled eggs on toast",
    "prep": 5,
    "cook": 5,
    "profile": "Familiar foods; optional separate serving",
    "healthy": true,
    "arfid": true,
    "servings": 2,
    "defaults": {
      "amount": 2,
      "presentation": "Separate components"
    },
    "fields": [
      [
        "amount",
        "How many portions?",
        1,
        24
      ],
      [
        "presentation",
        "How should it be served?",
        [
          "Separate components",
          "As described"
        ]
      ]
    ],
    "ingredients": [
      [
        4,
        "eggs"
      ],
      [
        20,
        "g butter"
      ],
      [
        2,
        "tbsp milk"
      ],
      [
        4,
        "slices bread"
      ]
    ],
    "steps": [
      "Beat {0} with {2}.",
      "Melt {1} over low heat and stir in eggs until set.",
      "Toast {3}; serve separately if preferred."
    ]
  }
};
