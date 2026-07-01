export type Member = {
  id: string;
  name: string;
  avatar: string;
  page: number;
  color: string;
};

export type Comment = {
  id: string;
  authorId: string;
  page: number;
  text: string;
  unlocked?: boolean;
};

export type Prediction = {
  id: string;
  authorId: string;
  text: string;
  revealed: boolean;
};

export type Quote = {
  id: string;
  authorId: string;
  page: number;
  text: string;
};

export type RatingKey = "storia" | "personaggi" | "scrittura" | "finale" | "colpoDiScena";

export type Ratings = Record<RatingKey, number>;

export type ClubState = {
  clubName: string;
  currentUserId: string;
  currentUserPage: number;
  isBookFinished: boolean;
  book: {
    title: string;
    author: string;
    pages: number;
    nextMeeting: string;
    cover: string;
  };
  members: Member[];
  comments: Comment[];
  predictions: Prediction[];
  quotes: Quote[];
  ratings: Record<string, Ratings>;
  readBooks: string[];
};
