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
};
