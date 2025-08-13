var levelMatrix = {
    "1": {
      "name": "Level 1",
      "start": {
        "x": 0,
        "y": 0
      },
      "rows": [
        ";w;;w;;;;;;;;;w;;;;;;;;;;;;;;;;;;;;;;;;;;;b",
        ";w;;w;;w;w;w;w;w;w;w;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;",
        ";w;;w;;;;;;;;;;;;;;;;;;;;;;;;;;;;w;;;;;;;w;",
        ";;;;;w;w;w;w;w;;w;w;w;w;w;w;w;w;w;w;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;;w;",
        "w;;w;w;;;;;;;;w;;;;;;;;;;;b;;;;;;;;;w;;;;w;w;;w;",
        "w;;w;;;w;w;w;w;w;w;w;w;w;w;;w;w;w;;w;w;w;w;w;w;w;w;w;w;;w;;w;;;w;;w;",
        "w;;;;;w;;;;w;;;;;;;;;w;;w;;w;;w;;;;;;;w;;w;w;;w;;w;",
        ";;;w;;w;;w;;w;;w;;w;w;w;w;;w;;w;;w;;;;w;w;w;w;;;;;w;;w;;w;",
        ";w;;w;;w;;w;;w;;w;;w;;;;;w;;w;;w;;w;;w;;;;;;w;;w;;w;;w;",
        ";w;;w;;w;;w;;w;;w;;w;;w;w;w;w;;w;;w;w;w;;w;w;w;w;w;;w;;w;;w;;w;",
        ";w;;w;;w;;w;;w;;w;;w;;w;;;;;w;;;;w;;;w;;;;;w;;w;;w;;w;",
        ";w;;w;;w;;w;;w;;w;;w;;w;;w;w;w;w;w;w;;w;w;;w;;w;w;;w;;w;;w;;w;",
        ";w;;w;;w;;w;;w;;w;;w;;w;;w;;;;;;;;;b;;;w;;;w;;;;;;;",
        ";w;;w;;;;w;;w;;w;;w;;w;;w;;w;w;w;w;w;w;w;w;w;;w;w;w;w;w;w;;w;w;w;w",
        ";w;;w;;w;;w;;;;w;;;;w;;;;w;;;;;;;;;;w;;;;;;;;;;",
        ";w;;;;;;w;;w;w;w;w;w;w;w;w;w;;w;;w;w;w;w;w;w;w;;w;w;w;;w;;w;;w;w;w",
        ";w;w;w;;w;w;w;w;w;;;;;;;;w;;w;;w;;;;;;;;w;;;;w;;w;;;;",
        ";w;s;w;w;w;;;;w;w;w;w;w;w;w;;w;;w;;w;;w;w;w;w;w;w;w;;w;w;w;;w;w;w;w;w",
        ";;;;w;;;w;;;;;;;;;;w;;;;w;;;;;;;;;;;;w;;;;;;",
        "w;w;w;;w;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;x",
      ],
      "field": { }
    },
    "2": {
      "name": "Level 2",
      "start": {
        "x": 0,
        "y": 0
      },
      "rows": [
        ";w;;w;;;;;;;;;w;;;;;;;;;;;;;;;;;;;;;;;;;;;",
        ";w;;w;;w;w;w;w;w;w;w;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;",
        ";w;;w;;;;;;;;w;;;;;;;;;;;;;;;;;;;s;w;;;;;;;w;",
        ";;;;;w;w;w;w;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;;w;",
        "w;;w;w;;;;;;;;w;;;;;;;;;;;;;;;;;;;;w;;;;w;w;;w;",
        "w;;w;;;w;w;w;w;w;w;w;w;w;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;;w;;;w;;w;",
        "w;;;;;w;;;;w;;;;;;;;;w;t(19,6);w;;w;;w;;;;;;;w;;w;w;;w;;w;",
        ";;;w;;w;;w;;w;;w;;w;w;w;w;;w;;w;;w;;;;w;w;w;w;;;;;w;;w;;w;",
        ";w;;w;;w;;w;;w;;w;;w;;;;;w;;w;;w;;w;;w;;;;;;w;;w;;w;;w;",
        ";w;;w;;w;;w;;w;;w;;w;;w;w;w;w;;w;;w;w;w;;w;w;w;w;w;;w;;w;;w;;w;",
        ";w;;w;;w;;w;;w;;w;;w;;w;;;;;w;;;;w;;;w;;;;;w;;w;;w;;w;t(3,19)",
        ";w;;w;;w;;w;;w;;w;;w;;w;;w;w;w;w;w;w;;w;w;;w;;w;w;;w;;w;;w;;w;w",
        ";w;;w;;w;;w;;w;;w;;w;;w;;w;;;;;;;;;;;;w;;;w;;;;;;;",
        ";w;;w;;;;w;;w;;w;;w;;w;;w;;w;w;w;w;w;w;w;w;w;;w;w;w;w;w;w;;w;w;w;w",
        ";w;;w;;w;;w;;;;w;;;;w;;;;w;;;;;;;;;;w;;;;;;;;;;",
        ";w;;;;;;w;;w;;w;w;w;w;w;w;w;;w;;w;w;w;w;w;w;w;;w;w;w;;w;b;w;;w;w;w",
        ";w;w;w;;w;w;w;w;w;;;;;;;;w;;w;;w;;;;;;;;w;;;;w;;w;;;;",
        ";w;;w;w;w;;;;w;w;w;w;w;w;w;;w;;w;;w;;w;w;w;w;w;w;w;;w;w;w;;w;w;w;w;w",
        ";;;;w;;;w;;;;;;;;;;w;;;;w;;;;;;;;;;;;w;;;;;;",
        "w;w;w;t(39,10);w;w;t(19,6);w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;x"
      ],
      "field": { }
    },
    "3": {
      "name": "Level 3",
      "start": {
        "x": 6,
        "y": 19
      },
      "rows": [
        ";;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;",
        ";w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w",
        ";w;;;;;;;;;;;w;t(0,2);;;;;;;;;;;;s;;;;;;;;;;;w;t(35,2);w",
        "w;w;;w;w;w;w;w;w;w;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;;w",
        ";;;w;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;w;;w",
        ";w;;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;;w;;w",
        ";w;;w;;w;;;;;;;;;;;;;;;;;;;;w;;;;;;;;;w;;w;;w",
        ";w;;w;;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;;w;w;w;x;w;w;w;w;;w;w;w;;w;;w;;w",
        ";w;;w;;w;;w;;;;;;;;;;b;;w;w;w;;w;w;w;;;w;;;;w;;w;;w;;w",
        ";w;;w;;w;;w;;w;w;w;w;w;w;w;;w;;;;;;;;;;;;;;;w;;w;;w;;w",
        ";w;;w;;w;;b;;w;;;;;;;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;;w;;w;;w;;w",
        ";w;;w;;w;;w;;w;;;w;w;w;w;w;w;s;;;;;;;;;;;;;;w;;w;;w;;w",
        ";w;;w;;w;;w;w;w;w;b;;w;;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;;w;;w;;w",
        ";w;;w;;w;;b;;;;;;;;;;w;;;;;;;;;;;;;;;;;w;;w;;w",
        ";w;;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;;w;;w",
        ";w;;w;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;w;;w",
        ";w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;;w",
        ";w;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;w",
        ";w;w;w;w;w;w;w;w;w;w;w;;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w;w",
        ";;;;;;;w;t(26,6);;;;;;;;;w;t(0,19);;;;;;;;;;;;;;;;;;;;"
      ]
    }
  };
  