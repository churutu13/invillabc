import type { ClubState } from "./types";

export const ratingKeys = ["storia", "personaggi", "scrittura", "finale", "colpoDiScena"] as const;

export const demoState: ClubState = {
  clubName: "InVillaBC",
  currentUserId: "jose",
  currentUserPage: 180,
  isBookFinished: false,
  book: {
    title: "Project Hail Mary",
    author: "Andy Weir",
    pages: 496,
    nextMeeting: "Domenica alle 18:30",
    cover: "/project-hail-mary-cover.png"
  },
  members: [
    { id: "jose", name: "Jose", avatar: "JO", page: 180, color: "#8ee8ff" },
    { id: "ale", name: "Ale", avatar: "AL", page: 224, color: "#d8c7ff" },
    { id: "marco", name: "Marco", avatar: "MA", page: 156, color: "#9dffcf" },
    { id: "giulia", name: "Giulia", avatar: "GI", page: 302, color: "#ffb8e8" },
    { id: "fede", name: "Fede", avatar: "FE", page: 190, color: "#fff0a6" }
  ],
  comments: [
    {
      id: "c1",
      authorId: "ale",
      page: 94,
      text: "Mi piace quanto sembri scientifico ma super umano. Il tono è stranamente confortante."
    },
    {
      id: "c2",
      authorId: "giulia",
      page: 214,
      text: "Questa svolta cambia tutto. Ho riletto il capitolo due volte."
    },
    {
      id: "c3",
      authorId: "marco",
      page: 320,
      text: "La dinamica qui è diventata la parte più bella del libro, zero dubbi."
    }
  ],
  predictions: [
    {
      id: "p1",
      authorId: "jose",
      text: "La soluzione finale non sarà solo scientifica: servirà un sacrificio emotivo.",
      revealed: false
    },
    {
      id: "p2",
      authorId: "fede",
      text: "Secondo me il protagonista tornerà cambiato, ma non nel modo che ci aspettiamo.",
      revealed: false
    },
    {
      id: "p3",
      authorId: "giulia",
      text: "Il vero colpo di scena sarà una scelta di fiducia, non una scoperta tecnica.",
      revealed: true
    }
  ],
  quotes: [
    {
      id: "q1",
      authorId: "ale",
      page: 77,
      text: "Una frase che sembra quasi una missione personale travestita da calcolo."
    },
    {
      id: "q2",
      authorId: "giulia",
      page: 141,
      text: "Qui il libro mi ha ricordato perché le storie di sopravvivenza funzionano così bene."
    }
  ],
  ratings: {
    jose: { storia: 5, personaggi: 4, scrittura: 5, finale: 4, colpoDiScena: 5 },
    ale: { storia: 4, personaggi: 5, scrittura: 4, finale: 5, colpoDiScena: 4 },
    marco: { storia: 4, personaggi: 4, scrittura: 4, finale: 4, colpoDiScena: 3 },
    giulia: { storia: 5, personaggi: 5, scrittura: 5, finale: 5, colpoDiScena: 5 },
    fede: { storia: 4, personaggi: 4, scrittura: 5, finale: 4, colpoDiScena: 4 }
  },
  readBooks: ["Klara and the Sun", "The Midnight Library", "Tomorrow, and Tomorrow, and Tomorrow"]
};
