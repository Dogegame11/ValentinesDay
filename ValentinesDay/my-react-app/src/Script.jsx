const valentineScript = {
  start: {
    text: "О! Сипило!! Привіт, моя найменша і найкраща у світі!",
    next: "line2",
  },

  line2: {
    text: "Як моє миленьке кошеня спало? Думаю, дуже міцно і \nз приємними снами)",
    next: "line3",
  },

  line3: {
    text: "Вирішив зробити валентинку в трохи іншому форматі, але зберегти традицію з інтернету)",
    next: "line4",
  },

  line4: {
    text: "Може це і банально, але як мінімум я не бачив щоб хтось робив в стилі візуальної новели. Що ж давай перейдемо до справи)",
    next: "question",
  },

  question: {
    text: "Ти будеш моєю валентинкою?",
    choices: [
      { text: "Так", next: "yesEnding" },
      { text: "Ні", next: "no1" },
    ],
  },

  no1: {
    text: "Йой) мабуть промах",
    next: "questionGrow1",
  },

  questionGrow1: {
    text: "Давай ще раз. Ти будеш моєю валентинкою?",
    grow: true,
    choices: [
      { text: "Так", next: "yesEnding" },
      { text: "Ні", next: "no2" },
    ],
  },

  no2: {
    text: "Що ж таке, мабуть ручки у малюка ще не прокинулись)",
    next: "questionGrow2",
  },

  questionGrow2: {
    text: "а давай ка ще раз!",
    grow: true,
    choices: [
      { text: "Так", next: "yesEnding" },
      { text: "Ні", next: "no3" },
    ],
  },

  no3: {
    text: "Ну ладно, давай допоможу)",
    next: "questionGrow3",
  },

  questionGrow3: {
    text: "Тикай Кисю)",
    grow: true,
    choices: [{ text: "Так", next: "yesEnding" }],
  },

  yesEnding: {
    text: "Моя розумашечка! Я Тебе так сильно кохаю! Ти моя сама найдорожча і сама найкраща людина у всьому світі, я безмежно радий що маю таку прекрасну людину як ти! Зі святом нас та лови відкритку) ",
  },
};

export default valentineScript;
