/* Flag shapes, colors, symbols, and drawing algorithm adapted from PolitiScales DBHQ Edition (MIT). */
flagShapes = [
  /*
  ****************************************************************************
  3C, REVO, JREH
  ****************************************************************************
  */
  // Révo, Int++
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 6, 0, 1 / 6],
      [2, 0, 1 / 6, 1, 1 / 6, 1, 2 / 6, 0, 2 / 6],
      [1, 0, 2 / 6, 1, 2 / 6, 1, 3 / 6, 0, 3 / 6],
      [2, 0, 3 / 6, 1, 3 / 6, 1, 4 / 6, 0, 4 / 6],
      [1, 0, 4 / 6, 1, 4 / 6, 1, 5 / 6, 0, 5 / 6],
      [2, 0, 5 / 6, 1, 5 / 6, 1, 1, 0, 1],
      [0, 0, 0, 0.5, 0.5, 0, 1]
    ],
    symbol: [0.2, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -1.0,
        vmax: -0.66
      }
    ]
  },
  // Révo, Int+
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 5, 0, 1 / 5],
      [2, 0, 1 / 5, 1, 1 / 5, 1, 2 / 5, 0, 2 / 5],
      [1, 0, 2 / 5, 1, 2 / 5, 1, 3 / 5, 0, 3 / 5],
      [2, 0, 3 / 5, 1, 3 / 5, 1, 4 / 5, 0, 4 / 5],
      [1, 0, 4 / 5, 1, 4 / 5, 1, 1, 0, 1],
      [0, 0, 0, 0.5, 0.5, 0, 1]
    ],
    symbol: [0.2, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -0.66,
        vmax: -0.33
      }
    ]
  },
  // Révo
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 4, 0, 1 / 4],
      [2, 0, 1 / 4, 1, 1 / 4, 1, 2 / 4, 0, 2 / 4],
      [1, 0, 2 / 4, 1, 2 / 4, 1, 3 / 4, 0, 3 / 4],
      [2, 0, 3 / 4, 1, 3 / 4, 1, 1, 0, 1],
      [0, 0, 0, 0.5, 0.5, 0, 1]
    ],
    symbol: [0.2, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -0.33,
        vmax: 0.33
      }
    ]
  },
  // Révo, Nat+
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 3, 0, 1 / 3],
      [2, 0, 1 / 3, 1, 1 / 3, 1, 2 / 3, 0, 2 / 3],
      [1, 0, 2 / 3, 1, 2 / 3, 1, 1, 0, 1],
      [0, 0, 0, 0.5, 0.5, 0, 1]
    ],
    symbol: [0.2, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: 0.33,
        vmax: 0.66
      }
    ]
  },
  // Révo, Nat++
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 2, 0, 1 / 2],
      [2, 0, 1 / 2, 1, 1 / 2, 1, 1, 0, 1],
      [0, 0, 0, 0.5, 0.5, 0, 1]
    ],
    symbol: [0.2, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: 0.66,
        vmax: 1.0
      }
    ]
  },
  /*
  ****************************************************************************
  3C, REFO, JPUN
  ****************************************************************************
  */
  // Réfo, Int++
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 8, 0, 1 / 8],
      [2, 0, 1 / 8, 1, 1 / 8, 1, 2 / 8, 0, 2 / 8],
      [1, 0, 2 / 8, 1, 2 / 8, 1, 3 / 8, 0, 3 / 8],
      [2, 0, 3 / 8, 1, 3 / 8, 1, 4 / 8, 0, 4 / 8],
      [1, 0, 4 / 8, 1, 4 / 8, 1, 5 / 8, 0, 5 / 8],
      [2, 0, 5 / 8, 1, 5 / 8, 1, 6 / 8, 0, 6 / 8],
      [1, 0, 6 / 8, 1, 6 / 8, 1, 7 / 8, 0, 7 / 8],
      [2, 0, 7 / 8, 1, 7 / 8, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1 / 2, 0, 1 / 2]
    ],
    symbol: [1 / 6, 1 / 4, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -1.0,
        vmax: -0.5
      }
    ]
  },
  // Réfo, Int+
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 6, 0, 1 / 6],
      [2, 0, 1 / 6, 1, 1 / 6, 1, 2 / 6, 0, 2 / 6],
      [1, 0, 2 / 6, 1, 2 / 6, 1, 3 / 6, 0, 3 / 6],
      [2, 0, 3 / 6, 1, 3 / 6, 1, 4 / 6, 0, 4 / 6],
      [1, 0, 4 / 6, 1, 4 / 6, 1, 5 / 6, 0, 5 / 6],
      [2, 0, 5 / 6, 1, 5 / 6, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1 / 2, 0, 1 / 2]
    ],
    symbol: [1 / 6, 1 / 4, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -0.5,
        vmax: 0.0
      }
    ]
  },
  // Réfo, Nat+
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 4, 0, 1 / 4],
      [2, 0, 1 / 4, 1, 1 / 4, 1, 2 / 4, 0, 2 / 4],
      [1, 0, 2 / 4, 1, 2 / 4, 1, 3 / 4, 0, 3 / 4],
      [2, 0, 3 / 4, 1, 3 / 4, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1 / 2, 0, 1 / 2]
    ],
    symbol: [1 / 6, 1 / 4, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: 0.0,
        vmax: 0.5
      }
    ]
  },
  // Réfo, Nat++
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 2, 0, 1 / 2],
      [2, 0, 1 / 2, 1, 1 / 2, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1 / 2, 0, 1 / 2]
    ],
    symbol: [1 / 6, 1 / 4, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: 0.5,
        vmax: 1.0
      }
    ]
  },
  /*
  ****************************************************************************
  3C, REVO, JPUN
  ****************************************************************************
  */
  // JPun, Int++
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 8, 0, 1 / 8],
      [2, 0, 1 / 8, 1, 1 / 8, 1, 2 / 8, 0, 2 / 8],
      [1, 0, 2 / 8, 1, 2 / 8, 1, 3 / 8, 0, 3 / 8],
      [2, 0, 3 / 8, 1, 3 / 8, 1, 4 / 8, 0, 4 / 8],
      [1, 0, 4 / 8, 1, 4 / 8, 1, 5 / 8, 0, 5 / 8],
      [2, 0, 5 / 8, 1, 5 / 8, 1, 6 / 8, 0, 6 / 8],
      [1, 0, 6 / 8, 1, 6 / 8, 1, 7 / 8, 0, 7 / 8],
      [2, 0, 7 / 8, 1, 7 / 8, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1, 0, 1]
    ],
    symbol: [1 / 6, 1 / 2, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -1.0,
        vmax: -0.6
      }
    ]
  },
  // JPun, Int+
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 6, 0, 1 / 6],
      [2, 0, 1 / 6, 1, 1 / 6, 1, 2 / 6, 0, 2 / 6],
      [1, 0, 2 / 6, 1, 2 / 6, 1, 3 / 6, 0, 3 / 6],
      [2, 0, 3 / 6, 1, 3 / 6, 1, 4 / 6, 0, 4 / 6],
      [1, 0, 4 / 6, 1, 4 / 6, 1, 5 / 6, 0, 5 / 6],
      [2, 0, 5 / 6, 1, 5 / 6, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1, 0, 1]
    ],
    symbol: [1 / 6, 1 / 2, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -0.6,
        vmax: -0.2
      }
    ]
  },
  // JPun
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 4, 0, 1 / 4],
      [2, 0, 1 / 4, 1, 1 / 4, 1, 2 / 4, 0, 2 / 4],
      [1, 0, 2 / 4, 1, 2 / 4, 1, 3 / 4, 0, 3 / 4],
      [2, 0, 3 / 4, 1, 3 / 4, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1, 0, 1]
    ],
    symbol: [1 / 6, 1 / 2, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -0.2,
        vmax: 0.2
      }
    ]
  },
  // JPun, Nat+
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 2, 0, 1 / 2],
      [2, 0, 1 / 2, 1, 1 / 2, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1, 0, 1]
    ],
    symbol: [1 / 6, 1 / 2, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: 0.2,
        vmax: 0.6
      }
    ]
  },
  // JPun, Nat++
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1 / 3, 0, 1 / 3, 1, 0, 1],
      [2, 2 / 3, 0, 1, 0, 1, 1, 2 / 3, 1],
      [0, 1 / 3, 0, 2 / 3, 0, 2 / 3, 1, 1 / 3, 1]
    ],
    symbol: [1 / 2, 1 / 2, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: 0.6,
        vmax: 1.0
      }
    ]
  },
  /*
  ****************************************************************************
  3C, REFO, JREH
  ****************************************************************************
  */
  // JReh, Int++
  {
    numColors: 3,
    shapes: [
      [0, 0, 0, 1, 0, 1, 1, 0, 1],
      [1, 4 / 16, 0, 6 / 16, 0, 6 / 16, 1, 4 / 16, 1],
      [1, 0, 3 / 8, 0, 5 / 8, 1, 5 / 8, 1, 3 / 8],
      [2, 4.4 / 16, 0, 5.6 / 16, 0, 5.6 / 16, 1, 4.4 / 16, 1],
      [2, 0, 3.4 / 8, 0, 4.6 / 8, 1, 4.6 / 8, 1, 3.4 / 8]
    ],
    symbol: [2 / 16, 1.5 / 8, 0.8],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -1.0,
        vmax: -0.6
      }
    ]
  },
  // JReh, Int+
  {
    numColors: 3,
    shapes: [
      [0, 0, 0, 1, 0, 1, 1, 0, 1],
      [1, 7 / 16, 0, 9 / 16, 0, 9 / 16, 1, 7 / 16, 1],
      [1, 0, 3 / 8, 0, 5 / 8, 1, 5 / 8, 1, 3 / 8],
      [2, 7.4 / 16, 0, 8.6 / 16, 0, 8.6 / 16, 1, 7.4 / 16, 1],
      [2, 0, 3.4 / 8, 0, 4.6 / 8, 1, 4.6 / 8, 1, 3.4 / 8]
    ],
    symbol: [3.5 / 16, 1.5 / 8, 0.8],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -0.6,
        vmax: -0.2
      }
    ]
  },
  // JReh
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 3 / 12, 0, 3 / 12],
      [2, 0, 3 / 12, 1, 3 / 12, 1, 4 / 12, 0, 4 / 12],
      [0, 0, 4 / 12, 1, 4 / 12, 1, 8 / 12, 0, 8 / 12],
      [2, 0, 8 / 12, 1, 8 / 12, 1, 9 / 12, 0, 9 / 12],
      [1, 0, 9 / 12, 1, 9 / 12, 1, 1, 0, 1]
    ],
    symbol: [1 / 2, 1 / 2, 0.9],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -0.2,
        vmax: 0.2
      }
    ]
  },
  // JReh, Nat+
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 6, 0, 1 / 6],
      [2, 0, 1 / 6, 1, 1 / 6, 1, 2 / 6, 0, 2 / 6],
      [0, 0, 2 / 6, 1, 2 / 6, 1, 3 / 6, 0, 3 / 6],
      [0, 0, 3 / 6, 1, 3 / 6, 1, 4 / 6, 0, 4 / 6],
      [2, 0, 4 / 6, 1, 4 / 6, 1, 5 / 6, 0, 5 / 6],
      [1, 0, 5 / 6, 1, 5 / 6, 1, 1, 0, 1]
    ],
    symbol: [1 / 2, 1 / 2, 0.9],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: 0.2,
        vmax: 0.6
      }
    ]
  },
  // JReh, Nat++
  {
    numColors: 3,
    shapes: [
      [1, 0, 0, 0, 1 / 3, 1, 1 / 3, 1, 0],
      [2, 0, 2 / 3, 0, 1, 1, 1, 1, 2 / 3],
      [0, 0, 1 / 3, 0, 2 / 3, 1, 2 / 3, 1, 1 / 3]
    ],
    symbol: [1 / 2, 1 / 2, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: 0.6,
        vmax: 1.0
      }
    ]
  },
  /*
  ****************************************************************************
  2C, REFO, JREH
  ****************************************************************************
  */
  // 2C, Réfo, JReh, Int++
  {
    numColors: 2,
    shapes: [
      [0, 0, 0, 1, 0, 1, 1, 0, 1],
      [1, 0, 0, 1, 0, 1, 1 / 9, 0, 1 / 9],
      [1, 0, 2 / 9, 1, 2 / 9, 1, 3 / 9, 0, 3 / 9],
      [1, 0, 4 / 9, 1, 4 / 9, 1, 5 / 9, 0, 5 / 9],
      [1, 0, 6 / 9, 1, 6 / 9, 1, 7 / 9, 0, 7 / 9],
      [1, 0, 8 / 9, 1, 8 / 9, 1, 9 / 9, 0, 9 / 9],
      [0, "circleSymbol", 0.5, 0.5, 0.25]
    ],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -1.0,
        vmax: -0.666
      }
    ]
  },
  // 2C, Réfo, JReh, Int+
  {
    numColors: 2,
    shapes: [
      [0, 0, 0, 1, 0, 1, 1, 0, 1],
      [1, 0, 0, 1, 0, 1, 1 / 7, 0, 1 / 7],
      [1, 0, 2 / 7, 1, 2 / 7, 1, 3 / 7, 0, 3 / 7],
      [1, 0, 4 / 7, 1, 4 / 7, 1, 5 / 7, 0, 5 / 7],
      [1, 0, 6 / 7, 1, 6 / 7, 1, 1, 0, 1],
      [0, "circleSymbol", 0.5, 0.5, 0.25]
    ],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -0.666,
        vmax: -0.333
      }
    ]
  },
  // 2C, Réfo, JReh, Int
  {
    numColors: 2,
    shapes: [
      [0, 0, 0, 1, 0, 1, 1, 0, 1],
      [1, 0, 0.75, 1, 0.75, 1, 0.8, 0, 0.8],
      [1, 0, 0.25, 1, 0.25, 1, 0.2, 0, 0.2]
    ],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -0.333,
        vmax: 0.0
      }
    ]
  },
  // 2C, Réfo, JReh, Nat
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1, 0, 1],
      [0, 0, 4 / 5, 1, 4 / 5, 1, 1 / 5, 0, 1 / 5]
    ],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: 0.0,
        vmax: 0.333
      }
    ]
  },
  // 2C, Réfo, JReh, Nat+
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 3, 0, 1 / 3],
      [0, 0, 1 / 3, 1, 1 / 3, 1, 2 / 3, 0, 2 / 3],
      [1, 0, 2 / 3, 1, 2 / 3, 1, 1, 0, 1]
    ],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: 0.333,
        vmax: 0.666
      }
    ]
  },
  // 2C, Réfo, JReh, Nat++
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 2, 0, 1 / 2],
      [0, 0, 1 / 2, 1, 1 / 2, 1, 1, 0, 1]
    ],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: 0.666,
        vmax: 1.0
      }
    ]
  },
  /*
  ****************************************************************************
  2C, REVO, JREH
  ****************************************************************************
  */
  // 2C, Révo, JReh, Int++
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 9, 0, 1 / 9],
      [0, 0, 1 / 9, 1, 1 / 9, 1, 2 / 9, 0, 2 / 9],
      [1, 0, 2 / 9, 1, 2 / 9, 1, 3 / 9, 0, 3 / 9],
      [0, 0, 3 / 9, 1, 3 / 9, 1, 4 / 9, 0, 4 / 9],
      [1, 0, 4 / 9, 1, 4 / 9, 1, 5 / 9, 0, 5 / 9],
      [0, 0, 5 / 9, 1, 5 / 9, 1, 6 / 9, 0, 6 / 9],
      [1, 0, 6 / 9, 1, 6 / 9, 1, 7 / 9, 0, 7 / 9],
      [0, 0, 7 / 9, 1, 7 / 9, 1, 8 / 9, 0, 8 / 9],
      [1, 0, 8 / 9, 1, 8 / 9, 1, 1, 0, 1],
      [0, 0, 0, 0.5, 0.5, 0, 1]
    ],
    symbol: [0.2, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -1.0,
        vmax: -0.66
      }
    ]
  },
  // 2C, Révo, JReh, Int+
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 7, 0, 1 / 7],
      [0, 0, 1 / 7, 1, 1 / 7, 1, 2 / 7, 0, 2 / 7],
      [1, 0, 2 / 7, 1, 2 / 7, 1, 3 / 7, 0, 3 / 7],
      [0, 0, 3 / 7, 1, 3 / 7, 1, 4 / 7, 0, 4 / 7],
      [1, 0, 4 / 7, 1, 4 / 7, 1, 5 / 7, 0, 5 / 7],
      [0, 0, 5 / 7, 1, 5 / 7, 1, 6 / 7, 0, 6 / 7],
      [1, 0, 6 / 7, 1, 6 / 7, 1, 1, 0, 1],
      [0, 0, 0, 0.5, 0.5, 0, 1]
    ],
    symbol: [0.2, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -0.66,
        vmax: -0.33
      }
    ]
  },
  // 2C, Révo, JReh, Int
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 5, 0, 1 / 5],
      [0, 0, 1 / 5, 1, 1 / 5, 1, 2 / 5, 0, 2 / 5],
      [1, 0, 2 / 5, 1, 2 / 5, 1, 3 / 5, 0, 3 / 5],
      [0, 0, 3 / 5, 1, 3 / 5, 1, 4 / 5, 0, 4 / 5],
      [1, 0, 4 / 5, 1, 4 / 5, 1, 1, 0, 1],
      [0, 0, 0, 0.5, 0.5, 0, 1]
    ],
    symbol: [0.2, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: -0.33,
        vmax: 0.0
      }
    ]
  },
  // 2C, Révo, JReh, Nat
  {
    numColors: 2,
    shapes: [[1, 0, 0, 1, 0, 1, 1, 0, 1], [0, 0, 1, 0, 0.5, 1, 0, 1, 0.5]],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: 0.0,
        vmax: 0.333
      }
    ]
  },
  // 2C, Révo, JReh, Nat+
  {
    numColors: 2,
    shapes: [[1, 0, 0, 1, 0, 1, 1, 0, 1], [0, 0, 0, 1, 0.5, 0, 1]],
    symbol: [0.33, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: 0.333,
        vmax: 0.666
      }
    ]
  },
  // 2C, Révo, JReh, Nat++
  {
    numColors: 2,
    shapes: [[1, 0, 0, 1, 0, 1, 1, 0, 1], [0, 0, 1, 1, 1, 1, 0]],
    symbol: [0.125, 0.25, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "b",
        vmin: 0.666,
        vmax: 1.0
      }
    ]
  },
  /*
  ****************************************************************************
  2C, REVO, JPUN
  ****************************************************************************
  */
  // 2C, Révo, JPun, Int++
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 8, 0, 1 / 8],
      [0, 0, 1 / 8, 1, 1 / 8, 1, 2 / 8, 0, 2 / 8],
      [1, 0, 2 / 8, 1, 2 / 8, 1, 3 / 8, 0, 3 / 8],
      [0, 0, 3 / 8, 1, 3 / 8, 1, 4 / 8, 0, 4 / 8],
      [1, 0, 4 / 8, 1, 4 / 8, 1, 5 / 8, 0, 5 / 8],
      [0, 0, 5 / 8, 1, 5 / 8, 1, 6 / 8, 0, 6 / 8],
      [1, 0, 6 / 8, 1, 6 / 8, 1, 7 / 8, 0, 7 / 8],
      [0, 0, 7 / 8, 1, 7 / 8, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1 / 2, 0, 1 / 2]
    ],
    symbol: [1 / 6, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -1.0,
        vmax: -0.666
      }
    ]
  },
  // 2C, Révo, JPun, Int+
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1, 0, 1],
      [0, 0, 0 / 6, 1, 0 / 6, 1, 1 / 6, 0, 1 / 6],
      [0, 0, 2 / 6, 1, 2 / 6, 1, 3 / 6, 0, 3 / 6],
      [0, 0, 4 / 6, 1, 4 / 6, 1, 5 / 6, 0, 5 / 6]
    ],
    symbol: [1 / 6, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -0.666,
        vmax: -0.333
      }
    ]
  },
  // 2C, Révo, JPun, Int
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1, 0, 1],
      [0, 0, 0 / 5, 1, 0 / 5, 1, 1 / 5, 0, 1 / 5],
      [0, 0, 2 / 5, 1, 2 / 5, 1, 3 / 5, 0, 3 / 5],
      [0, 0, 4 / 5, 1, 4 / 5, 1, 5 / 5, 0, 5 / 5]
    ],
    symbol: [1 / 6, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -0.333,
        vmax: 0.0
      }
    ]
  },
  // 2C, Révo, JPun, Nat
  {
    numColors: 2,
    shapes: [
      [0, 0, 0, 1, 0, 1, 1, 0, 1],
      [1, 0, 0, 1 / 3, 0, 1 / 3, 1, 0, 1],
      [1, 2 / 3, 0, 1, 0, 1, 1, 2 / 3, 1]
    ],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: 0.0,
        vmax: 0.333
      }
    ]
  },
  // 2C, Révo, JPun, Nat+
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1, 0, 1],
      [0, 0, 0.2, 0, 0, 0.1, 0, 1, 0.8, 1, 1, 0.9, 1],
      [0, 0, 0.8, 0, 1, 0.1, 1, 1, 0.2, 1, 0, 0.9, 0]
    ],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: 0.333,
        vmax: 0.666
      }
    ]
  },
  // 2C, Révo, JPun, Nat++
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1, 0, 1],
      [
        0,
        0,
        0,
        0.37,
        0,
        0.43,
        1 / 16,
        0.37,
        2 / 16,
        0.43,
        3 / 16,
        0.37,
        4 / 16,
        0.43,
        5 / 16,
        0.37,
        6 / 16,
        0.43,
        7 / 16,
        0.37,
        8 / 16,
        0.43,
        9 / 16,
        0.37,
        10 / 16,
        0.43,
        11 / 16,
        0.37,
        12 / 16,
        0.43,
        13 / 16,
        0.37,
        14 / 16,
        0.43,
        15 / 16,
        0.37,
        1,
        0.43,
        1,
        0,
        1
      ]
    ],
    symbol: [0.2, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: 0.666,
        vmax: 1.0
      }
    ]
  },
  /*
  ****************************************************************************
  2C, REFO, JPUN
  ****************************************************************************
  */
  // 2C, Réfo, JPun, Int++
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1 / 8, 0, 1 / 8],
      [0, 0, 1 / 8, 1, 1 / 8, 1, 2 / 8, 0, 2 / 8],
      [1, 0, 2 / 8, 1, 2 / 8, 1, 3 / 8, 0, 3 / 8],
      [0, 0, 3 / 8, 1, 3 / 8, 1, 4 / 8, 0, 4 / 8],
      [1, 0, 4 / 8, 1, 4 / 8, 1, 5 / 8, 0, 5 / 8],
      [0, 0, 5 / 8, 1, 5 / 8, 1, 6 / 8, 0, 6 / 8],
      [1, 0, 6 / 8, 1, 6 / 8, 1, 7 / 8, 0, 7 / 8],
      [0, 0, 7 / 8, 1, 7 / 8, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1 / 2, 0, 1 / 2]
    ],
    symbol: [1 / 6, 1 / 4, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -1.0,
        vmax: -0.666
      }
    ]
  },
  // 2C, Réfo, JPun, Int+
  {
    numColors: 2,
    shapes: [
      [0, 0, 0, 1, 0, 1, 1 / 6, 0, 1 / 6],
      [1, 0, 1 / 6, 1, 1 / 6, 1, 2 / 6, 0, 2 / 6],
      [0, 0, 2 / 6, 1, 2 / 6, 1, 3 / 6, 0, 3 / 6],
      [1, 0, 3 / 6, 1, 3 / 6, 1, 4 / 6, 0, 4 / 6],
      [0, 0, 4 / 6, 1, 4 / 6, 1, 5 / 6, 0, 5 / 6],
      [1, 0, 5 / 6, 1, 5 / 6, 1, 1, 0, 1],
      [0, 0, 0, 1 / 3, 0, 1 / 3, 1 / 2, 0, 1 / 2]
    ],
    symbol: [1 / 6, 1 / 4, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -0.666,
        vmax: -0.333
      }
    ]
  },
  // 2C, Réfo, JPun, Int
  {
    numColors: 2,
    shapes: [
      [0, 0, 0, 1, 0, 1, 1, 0, 1],
      [1, 0.45, 0, 0.45, 1, 0.55, 1, 0.55, 0],
      [1, 0, 0.4, 1, 0.4, 1, 0.6, 0, 0.6]
    ],
    symbol: [0.215, 0.2, 0.8],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: -0.333,
        vmax: 0.0
      }
    ]
  },
  // 2C, Réfo, JPun, Nat
  {
    numColors: 2,
    shapes: [
      [0, 0, 0, 1, 0, 1, 1, 0, 1],
      [1, 0, 2 / 5, 1, 2 / 5, 1, 3 / 5, 0, 3 / 5],
      [1, 0.25, 0, 0.35, 0, 0.35, 1, 0.25, 1],
      [1, "circle", 0.3, 0.5, 0.25]
    ],
    symbol: [0.3, 0.5, 0.9],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: 0.0,
        vmax: 0.333
      }
    ]
  },
  // 2C, Réfo, JPun, Nat+
  {
    numColors: 2,
    shapes: [
      [1, 0, 0, 1, 0, 1, 1, 0, 1],
      [0, 0, 1 / 5, 1, 1 / 5, 1, 4 / 5, 0, 4 / 5],
      [1, "circle", 0.5, 0.5, 0.25]
    ],
    symbol: [0.5, 0.5, 0.9],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: 0.333,
        vmax: 0.666
      }
    ]
  },
  // 2C, Réfo, JPun, Nat++
  {
    numColors: 2,
    shapes: [[1, 0, 0, 1, 0, 1, 1, 0, 1], [0, "circle", 0.5, 0.5, 0.35]],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "j",
        vmin: 0.0,
        vmax: 1.0
      },
      {
        name: "b",
        vmin: 0.666,
        vmax: 1.0
      }
    ]
  },
  /*
  ****************************************************************************
  1C, REVO
  ****************************************************************************
  */
  {
    numColors: 1,
    shapes: [[0, 0, 0, 1, 0, 1, 1, 0, 1]],
    symbol: [0.125, 0.25, 1.0],
    cond: [
      {
        name: "t",
        vmin: -1.0,
        vmax: 0.0
      }
    ]
  },
  /*
  ****************************************************************************
  1C, REFO
  ****************************************************************************
  */
  {
    numColors: 1,
    shapes: [[0, 0, 0, 1, 0, 1, 1, 0, 1]],
    symbol: [0.5, 0.5, 1.0],
    cond: [
      {
        name: "t",
        vmin: 0.0,
        vmax: 1.0
      }
    ]
  },
  /*
  ****************************************************************************
  0C
  ****************************************************************************
  */
  {
    numColors: 0,
    shapes: [[0, 0, 0, 1, 0, 1, 1, 0, 1]],
    symbol: [0.5, 0.5, 1.0],
    cond: []
  }
];

flagColors = [
  //Anarchisme
  {
    bgColor: "#000000",
    fgColor: "#ffffff",
    cond: [
      {
        name: "anar",
        vmin: 0.4,
        vmax: 1.0
      }
    ]
  },
  //Monarichisme
  {
    bgColor: "#ffffff",
    fgColor: "#fa9e08",
    cond: [
      {
        name: "mona",
        vmin: 0.4,
        vmax: 1.0
      }
    ]
  },
  /*
  //Nationalisme
  {
    bgColor: "#a45e22",
    fgColor: "#ffffff",
    cond:
    [
      {
        name: "b1",
        vmin: 0.4,
        vmax: 1.0,
      }
    ]
  },
  */
  //Conservatism
  {
    bgColor: "#062b85",
    fgColor: "#ffffff",
    cond: [
      {
        name: "s1",
        vmin: 0.4,
        vmax: 1.0
      }
    ]
  },
  //Communiste
  {
    bgColor: "#d71224",
    fgColor: "#ffffff",
    cond: [
      {
        name: "p0",
        vmin: 0.6,
        vmax: 1.0
      }
    ]
  },
  //Socialiste
  {
    bgColor: "#c92375",
    fgColor: "#ffffff",
    cond: [
      {
        name: "m0",
        vmin: 0.4,
        vmax: 1.0
      },
      {
        name: "p0",
        vmin: 0.0,
        vmax: 0.59999
      }
    ]
  },
  {
    bgColor: "#c92375",
    fgColor: "#ffffff",
    cond: [
      {
        name: "m0",
        vmin: 0.4,
        vmax: 1.0
      },
      {
        name: "p1",
        vmin: 0.0,
        vmax: 1.0
      }
    ]
  },
  //Liberal
  {
    bgColor: "#fcce0a",
    fgColor: "#1b67ac",
    cond: [
      {
        name: "m1",
        vmin: 0.4,
        vmax: 1.0
      },
      {
        name: "p1",
        vmin: 0.1,
        vmax: 1.0
      }
    ]
  },
  //Démocratie
  {
    bgColor: "#1d8a99",
    fgColor: "#ffffff",
    cond: [
      {
        name: "d1",
        vmin: 0.5,
        vmax: 1.0
      }
    ]
  },
  //Pouvoir concentré
  {
    bgColor: "#3b3b3b",
    fgColor: "#ffffff",
    cond: [
      {
        name: "d0",
        vmin: 0.5,
        vmax: 1.0
      }
    ]
  },
  //Libertés civiles
  {
    bgColor: "#f1e3c3",
    fgColor: "#1a1a1a",
    cond: [
      {
        name: "l1",
        vmin: 0.5,
        vmax: 1.0
      }
    ]
  },
  //Sécurité
  {
    bgColor: "#4e5d6c",
    fgColor: "#ffffff",
    cond: [
      {
        name: "l0",
        vmin: 0.5,
        vmax: 1.0
      }
    ]
  },
  //Fédération
  {
    bgColor: "#2a4fd6",
    fgColor: "#ffffff",
    cond: [
      {
        name: "u1",
        vmin: 0.5,
        vmax: 1.0
      }
    ]
  },
  //Ecologie
  {
    bgColor: "#069839",
    fgColor: "#ffffff",
    cond: [
      {
        name: "e0",
        vmin: 0.4,
        vmax: 1.0
      }
    ]
  },
  //Egalité (constructivisme)
  {
    bgColor: "#6a1094",
    fgColor: "#ffffff",
    cond: [
      {
        name: "c0",
        vmin: 0.4,
        vmax: 1.0
      }
    ]
  },
  //Progressisme
  {
    bgColor: "#f86d07",
    fgColor: "#ffffff",
    cond: [
      {
        name: "s0",
        vmin: 0.4,
        vmax: 1.0
      }
    ]
  },
  //Productivisme
  {
    bgColor: "#2fa2d3",
    fgColor: "#ffffff",
    cond: [
      {
        name: "e1",
        vmin: 0.4,
        vmax: 1.0
      }
    ]
  }
];

flagSymbols = [
  //Féminisme
  {
    data: {
      parent_type: "curve",
      transforms: [
        {
          child_type: "none",
          x: 2,
          y: 1,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 2,
          y: 0,
          main: true,
          parent_tx: 10,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: -2,
          child_ty: 0,
          child_sx: -1,
          child_sy: 1,
          child_r: 1
        },
        {
          child_type: "dot",
          x: 2,
          y: 0,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 3,
          child_ty: 17,
          child_sx: 0.55,
          child_sy: 0.55,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "femi",
      vmin: 0.95,
      vmax: 1.0
    }
  },
  //Communisme
  {
    data: {
      parent_type: "curve",
      transforms: [
        {
          child_type: "none",
          x: 0,
          y: 0,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 0,
          y: 0,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: -17,
          child_ty: -14,
          child_sx: -1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "dot",
          x: 0,
          y: 0,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 6,
          child_sx: 0.55,
          child_sy: 0.55,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "p0",
      vmin: 0.7,
      vmax: 1.0
    }
  },
  //Internationalisme
  {
    data: {
      parent_type: "curve",
      transforms: [
        {
          child_type: "none",
          x: 3,
          y: 1,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 3,
          y: 0,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: -13,
          child_ty: -20,
          child_sx: -1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "dot",
          x: 3,
          y: 0,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 2,
          child_ty: 0,
          child_sx: 0.55,
          child_sy: 0.55,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "b0",
      vmin: 0.7,
      vmax: 1.0
    }
  },
  //Productivisme
  {
    data: {
      parent_type: "curve",
      transforms: [
        {
          child_type: "none",
          x: 1,
          y: 0,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 1,
          y: 0,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: -17,
          child_ty: -20,
          child_sx: -1,
          child_sy: 1,
          child_r: 1
        },
        {
          child_type: "dot",
          x: 1,
          y: 0,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 4,
          child_ty: 2,
          child_sx: 0.55,
          child_sy: 0.55,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "e1",
      vmin: 0.7,
      vmax: 1.0
    }
  },
  //Régulationnisme
  {
    data: {
      parent_type: "line",
      transforms: [
        {
          child_type: "none",
          x: 0,
          y: 2,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 45,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "curve",
          x: 0,
          y: 2,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 0,
          y: 2,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: -1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "dot",
          x: 0,
          y: 2,
          main: true,
          parent_tx: 0,
          parent_ty: -18,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: -45,
          child_tx: 0,
          child_ty: 18,
          child_sx: 0.6,
          child_sy: 0.6,
          child_r: 0
        },
        {
          child_type: "tri",
          x: 0,
          y: 2,
          main: false,
          parent_tx: 0,
          parent_ty: 5,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "m0",
      vmin: 0.7,
      vmax: 1.0
    }
  },
  //Conservatisme
  {
    data: {
      parent_type: "line",
      transforms: [
        {
          child_type: "none",
          x: 0,
          y: 1,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: -45,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "curve",
          x: 0,
          y: 1,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 0,
          y: 1,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: -1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "dot",
          x: 0,
          y: 1,
          main: true,
          parent_tx: 0,
          parent_ty: -18,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: -45,
          child_tx: 0,
          child_ty: 18,
          child_sx: 0.6,
          child_sy: 0.6,
          child_r: 0
        },
        {
          child_type: "tri",
          x: 0,
          y: 1,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "s1",
      vmin: 0.7,
      vmax: 1.0
    }
  },
  //Punitif
  {
    data: {
      parent_type: "line",
      transforms: [
        {
          child_type: "none",
          x: 1,
          y: 2,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: -45,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "curve",
          x: 1,
          y: 2,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 1,
          y: 2,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: -1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "dot",
          x: 1,
          y: 2,
          main: true,
          parent_tx: 0,
          parent_ty: -18,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: -45,
          child_tx: 0,
          child_ty: 18,
          child_sx: 0.6,
          child_sy: 0.6,
          child_r: 0
        },
        {
          child_type: "tri",
          x: 1,
          y: 2,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "j1",
      vmin: 0.7,
      vmax: 1.0
    }
  },
  //Ecologie
  {
    data: {
      parent_type: "line",
      transforms: [
        {
          child_type: "none",
          x: 3,
          y: 2,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "curve",
          x: 2,
          y: 2,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 2,
          y: 2,
          main: false,
          parent_tx: -6,
          parent_ty: 0,
          parent_sx: 0.95,
          parent_sy: 0.95,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: -1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "dot",
          x: 2,
          y: 2,
          main: true,
          parent_tx: 5,
          parent_ty: -15,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 90,
          child_tx: -10,
          child_ty: 15,
          child_sx: 0.6,
          child_sy: 0.6,
          child_r: 0
        },
        {
          child_type: "tri",
          x: 3,
          y: 2,
          main: false,
          parent_tx: -20,
          parent_ty: -20,
          parent_sx: 0.6,
          parent_sy: 0.6,
          parent_r: 45,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "e0",
      vmin: 0.7,
      vmax: 1.0
    }
  },
  //Essentialisme
  {
    data: {
      parent_type: "dot",
      transforms: [
        {
          child_type: "none",
          x: 0,
          y: 3,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "curve",
          x: 0,
          y: 3,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 0,
          y: 3,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "tri",
          x: 0,
          y: 3,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "c1",
      vmin: 0.7,
      vmax: 1.0
    }
  },
  //Révolution
  {
    data: {
      parent_type: "dot",
      transforms: [
        {
          child_type: "none",
          x: 1,
          y: 3,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "curve",
          x: 1,
          y: 3,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 1,
          y: 3,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "tri",
          x: 1,
          y: 3,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "t0",
      vmin: 0.7,
      vmax: 1.0
    }
  },
  //Monarchie
  {
    data: {
      parent_type: "dot",
      transforms: [
        {
          child_type: "none",
          x: 2,
          y: 3,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "curve",
          x: 2,
          y: 3,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 2,
          y: 3,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "tri",
          x: 2,
          y: 3,
          main: false,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "mona",
      vmin: 0.9,
      vmax: 1.0
    }
  },
  //Constructivisme
  {
    data: {
      parent_type: "tri",
      transforms: [
        {
          child_type: "none",
          x: 1,
          y: 1,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 0,
          child_sx: 1,
          child_sy: 1,
          child_r: 0
        },
        {
          child_type: "line",
          x: 1,
          y: 1,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: 5,
          child_sx: 1,
          child_sy: 1,
          child_r: -45
        },
        {
          child_type: "dot",
          x: 1,
          y: 1,
          main: true,
          parent_tx: 0,
          parent_ty: 0,
          parent_sx: 1,
          parent_sy: 1,
          parent_r: 0,
          child_tx: 0,
          child_ty: -18,
          child_sx: 0.65,
          child_sy: 0.65,
          child_r: 0
        }
      ]
    },
    cond: {
      name: "c0",
      vmin: 0.7,
      vmax: 1.0
    }
  }
];

const spriteImage = new Image();
spriteImage.src = "data:image/png;base64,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";
// The same deterministic PolitiScales motto is available to every report panel.
function flagCharacteristics(scores,bonus){
  const characteristics=[];
  // Which colours appear follows PolitiScales (the share of each pole). Their order follows the net lean,
  // weighted so that widely held positions (reform, humanitarian outlook) rank below those that set a profile apart: the main colour shows what defines the result.
  const FLAG_POLE_WEIGHT={p0:1.2,p1:1.2,m0:1.1,m1:1.1,e0:1.15,e1:.85,s0:.85,s1:1,c0:.85,c1:.85,b0:.7,b1:1,j0:.7,j1:.85,t0:1,t1:.45};
  for(const k of ["c","b","p","m","s","j","e","t"]){const a=scores[k]||[0,0],name=k+(a[0]>a[1]?"0":"1");characteristics.push({name,value:Math.max(...a),rank:Math.min(1,Math.abs(a[1]-a[0])*(FLAG_POLE_WEIGHT[name]??1))});}
  // Values the original PolitiScales flag never saw: democracy, civil liberties and integration (regional and worldwide together).
  // Widely shared poles (democracy, liberties) rank low so they add colour without taking over the main colour.
  const EXTRA_WEIGHT={d1:.55,d0:1,l1:.6,l0:.9,u1:.75,u0:.6},avgPair=ps=>{ps=ps.filter(Boolean);return ps.length?[ps.reduce((x,p)=>x+p[0],0)/ps.length,ps.reduce((x,p)=>x+p[1],0)/ps.length]:null};
  for(const [k,a] of [["d",scores.d],["l",scores.l],["u",avgPair([scores.u,scores.a])]]){if(!a)continue;const name=k+(a[0]>a[1]?"0":"1");characteristics.push({name,value:Math.max(...a),rank:Math.min(1,Math.abs(a[1]-a[0])*(EXTRA_WEIGHT[name]??1))});}
  for(const [name,value] of Object.entries(bonus||{})){const threshold={anar:.9,prag:.5,femi:.95,vega:.85,reli:.5,mona:.5}[name];if(value>threshold)characteristics.push({name,value,rank:value});}
  return characteristics.sort((a,b)=>b.rank-a.rank);
}
function flagMotto(scores,bonus){
  const wordMap={d1:"Democracy",d0:"Authority",l1:"Freedom",l0:"Security",u1:"Union",b0:"Humanity",b1:"Fatherland",c0:"Equality",e0:"Ecology",j0:"Justice",j1:"Order",m1:"Liberty",p0:"Socialism",p1:"Work",s1:"Family",t0:"Revolution"};
  // "Work" stands for private ownership in the original motto set. Accepting private firms does not make a person right of centre,
  // so the word is used only when taxes, regulation and ownership together lean clearly to the market.
  const net=k=>scores[k]?scores[k][1]-scores[k][0]:undefined,econ=typeof economicScore==="function"?economicScore({x:net("x"),m:net("m"),p:net("p")}):null;
  if(!(econ>=.25))delete wordMap.p1;
  const entries=flagCharacteristics(scores,bonus).filter(a=>a.value>0&&wordMap[a.name]).slice(0,3).map(a=>({...a,word:wordMap[a.name]}));
  for(const word of ["Balance","Reflection","Pluralism"])if(entries.length<3&&!entries.some(a=>a.word===word))entries.push({name:null,value:null,word});
  return {entries,slogan:entries.map(a=>a.word).join(" · ")};
}
function makeFlag(canvas, scores, bonus, customColors, customShape){
  const characteristics=flagCharacteristics(scores,bonus),axesValues={};
  for(const k of ["c","b","p","m","s","j","e","t"]){const a=scores[k]||[0,0];axesValues[k]=a[1]-a[0];}

// As in PolitiScales, the economy always gives a colour, but here one blended shade sums up ownership, regulation and redistribution:
// red for collective ownership, magenta for a regulated economy, orange for a market with redistribution, amber and then yellow towards laissez-faire.
function economicColor() {
  var parts = [["p", .4], ["m", .35], ["x", .25]].filter(function(e) { return scores[e[0]]; });
  if (!parts.length) return null;
  var w = 0, sum = 0, strength = 0;
  parts.forEach(function(e) { var a = scores[e[0]], n = a[1] - a[0]; sum += n * e[1]; w += e[1]; if (e[0] !== "x") strength = Math.max(strength, Math.abs(n)); });
  var E = sum / w;
  var stops = [[-1, [215, 18, 36]], [-.55, [201, 35, 117]], [0, [245, 130, 31]], [.5, [251, 174, 23]], [1, [252, 206, 10]]];
  var i = 0; while (i < stops.length - 2 && E > stops[i + 1][0]) i++;
  var a = stops[i], b = stops[i + 1], t = Math.max(0, Math.min(1, (E - a[0]) / (b[0] - a[0])));
  var rgb = a[1].map(function(c, k) { return Math.round(c + (b[1][k] - c) * t); });
  return { bgColor: "#" + rgb.map(function(c) { return c.toString(16).padStart(2, "0"); }).join(""), fgColor: E > .3 ? "#1b67ac" : "#ffffff", value: Math.max(.3, Math.min(1, strength * 1.15)) };
}

function findFlagColors(relax) {
  relax = relax || 1;
  var colors = [];
  var econ = economicColor();
  if (econ) colors.push(econ);

  for (var i = 0; i < flagColors.length; i++) {
    var accepted = 1;
    // The single blended economic colour replaces the separate PolitiScales colours for ownership and regulation.
    if (econ && flagColors[i].cond.some(function(c) { return /^(p|m)[01]$/.test(c.name); })) continue;

    var mainValue = 0;
    var mainValueFound = 0;

    for (var j = 0; j < flagColors[i].cond.length; j++) {
      var charFound = 0;
      for (var k = 0; k < characteristics.length; k++) {
        if (characteristics[k].name == flagColors[i].cond[j].name) {
          charFound = 1;
          if (
            Math.min(1, characteristics[k].value * relax) < flagColors[i].cond[j].vmin ||
            characteristics[k].value > flagColors[i].cond[j].vmax
          )
            accepted = 0;
          else if (!mainValueFound) {
            mainValueFound = 1;
            mainValue = characteristics[k].rank ?? characteristics[k].value;
          }

          break;
        }
      }

      if (!charFound) accepted = 0;

      if (!accepted) break;
    }

    if (accepted) {
      colors.push({
        bgColor: flagColors[i].bgColor,
        fgColor: flagColors[i].fgColor,
        value: mainValue
      });
    }
  }

  colors.sort(function(a, b) {
    return b.value - a.value;
  });

  // A flag needs at least two colours: if only one value is strong, let the next clearest values in at a lower threshold.
  if (colors.length < 2 && relax === 1) return findFlagColors(1.25);
  return colors;
}

function findFlagShape(numColors) {
  var flagFound = -1;
  var flagValue = [0, 0, 0];
  var flagColor = 0;

  for (var i = 0; i < flagShapes.length; i++) {
    if (flagShapes[i].numColors > numColors) continue;

    var condValue = [0, 0];
    var accepted = 1;
    if (flagShapes[i].cond.length > 0) {
      for (var j = 0; j < flagShapes[i].cond.length; j++) {
        var value = axesValues[flagShapes[i].cond[j].name];
        if (
          value < flagShapes[i].cond[j].vmin ||
          value > flagShapes[i].cond[j].vmax
        ) {
          accepted = 0;
        }
        if (j < 3) condValue[j] = Math.abs(value);

        if (!accepted) break;
      }
    } else {
      var condValue = [0, 0];
    }

    if (accepted && flagColor <= flagShapes[i].numColors) {
      if (flagShapes[i].numColors > flagColor) {
        flagColor = flagShapes[i].numColors;
        flagValue[0] = condValue[0];
        flagValue[1] = condValue[1];
        flagValue[2] = condValue[2];
        flagFound = i;
      } else if (condValue[0] > flagValue[0]) {
        flagColor = flagShapes[i].numColors;
        flagValue[0] = condValue[0];
        flagValue[1] = condValue[1];
        flagValue[2] = condValue[2];
        flagFound = i;
      } else if (condValue[0] == flagValue[0]) {
        if (condValue[1] > flagValue[1]) {
          flagColor = flagShapes[i].numColors;
          flagValue[0] = condValue[0];
          flagValue[1] = condValue[1];
          flagValue[2] = condValue[2];
          flagFound = i;
        } else if (condValue[1] == flagValue[1]) {
          if (condValue[2] > flagValue[2]) {
            flagColor = flagShapes[i].numColors;
            flagValue[0] = condValue[0];
            flagValue[1] = condValue[1];
            flagValue[2] = condValue[2];
            flagFound = i;
          }
        }
      }
    }
  }

  return flagFound;
}

function getCharacteristic(name, vmin, vmax) {
  for (var k = 0; k < characteristics.length; k++) {
    if (characteristics[k].name != name) continue;

    if (characteristics[k].value >= vmin && characteristics[k].value <= vmax)
      return characteristics[k].value;
    else return -1.0;
  }

  return -1.0;
}

function findFlagSymbol(numColors) {
  var symbol0 = {
    parent_type: "none",
    transform: {}
  };
  var symbol1 = {
    parent_type: "none",
    transform: {}
  };
  var valueMax = 0;

  if (numColors == 0) {
    symbol0.parent_type = "dot";
    symbol0.transform = {
      child_type: "none",
      x: 3,
      y: 3,
      main: true,
      parent_tx: 0,
      parent_ty: 0,
      parent_sx: 1,
      parent_sy: 1,
      parent_r: 0,
      child_tx: 0,
      child_ty: 0,
      child_sx: 1,
      child_sy: 1,
      child_r: 0
    };
  }

  for (var s0 = 0; s0 < flagSymbols.length; s0++) {
    var charVal0 = getCharacteristic(
      flagSymbols[s0].cond.name,
      flagSymbols[s0].cond.vmin,
      flagSymbols[s0].cond.vmax
    );
    if (charVal0 > 0) {
      var value = charVal0 * 1.5;
      var transform0 = -1;
      if (value > valueMax) {
        for (k0 = 0; k0 < flagSymbols[s0].data.transforms.length; k0++) {
          if (flagSymbols[s0].data.transforms[k0].child_type == "none") {
            transform0 = k0;
          }
        }

        if (transform0 >= 0) {
          symbol0.parent_type = flagSymbols[s0].data.parent_type;
          symbol0.transform = flagSymbols[s0].data.transforms[transform0];
          symbol1.parent_type = "none";
          valueMax = value;
        }
      }

      for (var s1 = s0 + 1; s1 < flagSymbols.length; s1++) {
        transform0 = -1;
        var transform1 = -1;
        var k0 = -1;
        for (k0 = 0; k0 < flagSymbols[s0].data.transforms.length; k0++) {
          for (var k1 = 0; k1 < flagSymbols[s1].data.transforms.length; k1++) {
            if (
              flagSymbols[s0].data.parent_type ==
                flagSymbols[s1].data.transforms[k1].child_type &&
              flagSymbols[s1].data.parent_type ==
                flagSymbols[s0].data.transforms[k0].child_type
            ) {
              transform0 = k0;
              transform1 = k1;
            }
          }
        }

        if (transform1 < 0 || transform0 < 0) continue;

        var charVal1 = getCharacteristic(
          flagSymbols[s1].cond.name,
          flagSymbols[s1].cond.vmin,
          flagSymbols[s1].cond.vmax
        );
        if (charVal1 > 0) {
          value = charVal0 + charVal1;
          if (value > valueMax) {
            symbol0.parent_type = flagSymbols[s0].data.parent_type;
            symbol0.transform = flagSymbols[s0].data.transforms[transform0];
            symbol1.parent_type = flagSymbols[s1].data.parent_type;
            symbol1.transform = flagSymbols[s1].data.transforms[transform1];
            valueMax = value;
          }
        }
      }
    }
  }

  if (
    symbol0.parent_type != "none" &&
    symbol1.parent_type != "none" &&
    symbol1.transform.main &&
    !symbol0.transform.main
  )
    return [symbol1, symbol0];
  else return [symbol0, symbol1];
}


  const slogan=flagMotto(scores,bonus).slogan;
  const ctx=canvas.getContext("2d"); const images={sprites:spriteImage.complete&&spriteImage.naturalWidth?spriteImage:null}; ctx.clearRect(0,0,512,256);
  var spriteX = 256;
    var spriteY = 128;
    var spriteS = 1.0;

    var colors = customColors || findFlagColors();
    var symbolData = findFlagSymbol(colors.length);

    var flagId = customShape === undefined || customShape === null ? findFlagShape(colors.length) : customShape;

    if (colors.length <= 0)
      colors.push({ bgColor: "#ffffff", fgColor: "#000000" });

    if (flagId < 0) {
      ctx.beginPath();
      ctx.rect(0, 0, 512, 256);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    } else {
      for (var i = 0; i < flagShapes[flagId].shapes.length; i++) {
        var path = flagShapes[flagId].shapes[i];
        var numPoints = path.length / 2;

        ctx.beginPath();
        ctx.moveTo(path[1] * 512, path[2] * 256);

        if (path[1] == "circle") {
          ctx.arc(
            path[2] * 512,
            path[3] * 256,
            path[4] * 256,
            0,
            2 * Math.PI,
            false
          );
        } else if (
          path[1] == "circleSymbol" &&
          symbolData[0].parent_type != "none"
        ) {
          ctx.arc(
            path[2] * 512,
            path[3] * 256,
            path[4] * 256,
            0,
            2 * Math.PI,
            false
          );
        } else {
          for (var j = 1; j < numPoints; j++) {
            ctx.lineTo(path[1 + j * 2 + 0] * 512, path[1 + j * 2 + 1] * 256);
          }
        }
        ctx.fillStyle = (colors[path[0]] || colors[0]).bgColor;
        ctx.fill();
      }

      spriteX = flagShapes[flagId].symbol[0] * 512;
      spriteY = flagShapes[flagId].symbol[1] * 256;
      spriteS = flagShapes[flagId].symbol[2];
    }

    if (symbolData[0].parent_type != "none" && images.sprites) {
      var tmpC = document.createElement("canvas");
      tmpC.width = images["sprites"].width;
      tmpC.height = images["sprites"].height;
      var tmpCtx = tmpC.getContext("2d");
      var coloredSprites = tmpCtx.getImageData(0, 0, tmpC.width, tmpC.height);

      tmpCtx.beginPath();
      tmpCtx.rect(0, 0, tmpC.width, tmpC.height);
      tmpCtx.fillStyle = colors[0].fgColor;
      tmpCtx.fill();

      tmpCtx.globalCompositeOperation = "destination-in";
      tmpCtx.drawImage(images["sprites"], 0, 0);

      ctx.save();
      ctx.translate(spriteX, spriteY);
      ctx.scale(spriteS, spriteS);

      var sx = symbolData[0].transform.x;
      var sy = symbolData[0].transform.y;

      ctx.save();
      ctx.translate(
        symbolData[0].transform.parent_tx,
        -symbolData[0].transform.parent_ty
      );
      ctx.rotate((symbolData[0].transform.parent_r * Math.PI) / 180);
      ctx.scale(
        symbolData[0].transform.parent_sx,
        symbolData[0].transform.parent_sy
      );
      ctx.drawImage(tmpC, sx * 128, sy * 128, 128, 128, -64, -64, 128, 128);
      ctx.restore();

      if (symbolData[1].parent_type != "none") {
        var sx = symbolData[1].transform.x;
        var sy = symbolData[1].transform.y;

        ctx.translate(
          symbolData[0].transform.child_tx,
          -symbolData[0].transform.child_ty
        );
        ctx.rotate((symbolData[0].transform.child_r * Math.PI) / 180);
        ctx.scale(
          symbolData[0].transform.child_sx,
          symbolData[0].transform.child_sy
        );

        ctx.translate(
          symbolData[1].transform.parent_tx,
          -symbolData[1].transform.parent_ty
        );
        ctx.rotate((symbolData[1].transform.parent_r * Math.PI) / 180);
        ctx.scale(
          symbolData[1].transform.parent_sx,
          symbolData[1].transform.parent_sy
        );

        ctx.drawImage(tmpC, sx * 128, sy * 128, 128, 128, -64, -64, 128, 128);
        ctx.restore();
      }

      ctx.restore();
    }
  
  return {slogan,colors:colors.map(x=>x.bgColor),shape:flagId};
}

