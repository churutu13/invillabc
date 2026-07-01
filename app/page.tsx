"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookMarked,
  BookPlus,
  CalendarDays,
  Library,
  MessageSquareOff,
  Plus,
  Quote,
  RotateCcw,
  Sparkles,
  Trophy,
  UserPlus,
  X
} from "lucide-react";
import { AnimatedButton } from "@/components/AnimatedButton";
import { BookCard } from "@/components/BookCard";
import { BottomNav, type Tab } from "@/components/BottomNav";
import { GlassPanel } from "@/components/GlassPanel";
import { MemberProgressCard } from "@/components/MemberProgressCard";
import { PredictionCard } from "@/components/PredictionCard";
import { ProgressRing } from "@/components/ProgressRing";
import { QuoteCard } from "@/components/QuoteCard";
import { RatingCard } from "@/components/RatingCard";
import { SpoilerCommentCard } from "@/components/SpoilerCommentCard";
import { demoState, ratingKeys } from "@/lib/demo-data";
import { loadClubState, saveClubState } from "@/lib/storage";
import type { ClubState, RatingKey } from "@/lib/types";

const ratingLabels: Record<RatingKey, string> = {
  storia: "Storia",
  personaggi: "Personaggi",
  scrittura: "Scrittura",
  finale: "Finale",
  colpoDiScena: "Colpo di scena"
};

const pageTransition = {
  initial: { opacity: 0.98, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
};

const floatingParticles = [
  { left: "8%", top: "14%", size: 3, delay: 0 },
  { left: "82%", top: "18%", size: 4, delay: 0.7 },
  { left: "68%", top: "42%", size: 2, delay: 1.4 },
  { left: "18%", top: "62%", size: 4, delay: 2 },
  { left: "88%", top: "72%", size: 3, delay: 2.8 },
  { left: "40%", top: "88%", size: 2, delay: 3.4 }
];

const memberColors = ["#f8b66a", "#e6c7a9", "#ff8a5c", "#d9b06f", "#fff0a6", "#c8a27a"];

export default function Home() {
  const [club, setClub] = useState<ClubState>(demoState);
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [hydrated, setHydrated] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [newCommentPage, setNewCommentPage] = useState(180);
  const [newPrediction, setNewPrediction] = useState("");
  const [newQuote, setNewQuote] = useState("");
  const [newQuotePage, setNewQuotePage] = useState(120);

  useEffect(() => {
    const loaded = loadClubState();
    setClub(loaded);
    setNewCommentPage(loaded.currentUserPage);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveClubState(club);
  }, [club, hydrated]);

  const currentUser = club.members.find((member) => member.id === club.currentUserId) ?? club.members[0];
  const memberById = useMemo(() => new Map(club.members.map((member) => [member.id, member])), [club.members]);

  const averagePage = Math.round(
    club.members.reduce((total, member) => total + member.page, 0) / club.members.length
  );
  const averageProgress = Math.round((averagePage / club.book.pages) * 100);
  const clubAt180 = Math.round((club.members.filter((member) => member.page >= 180).length / club.members.length) * 100);

  const averageRatings = useMemo(() => {
    return ratingKeys.reduce(
      (acc, key) => {
        const values = Object.values(club.ratings).map((rating) => rating[key]);
        acc[key] = values.reduce((sum, value) => sum + value, 0) / values.length;
        return acc;
      },
      {} as Record<RatingKey, number>
    );
  }, [club.ratings]);

  const overallRating =
    Object.values(averageRatings).reduce((sum, value) => sum + value, 0) / ratingKeys.length;

  function updateMemberPage(memberId: string, page: number) {
    setClub((state) => ({
      ...state,
      currentUserPage: memberId === state.currentUserId ? page : state.currentUserPage,
      members: state.members.map((member) => (member.id === memberId ? { ...member, page } : member))
    }));
  }

  function unlockComment(commentId: string) {
    setClub((state) => ({
      ...state,
      comments: state.comments.map((comment) =>
        comment.id === commentId ? { ...comment, unlocked: true } : comment
      )
    }));
  }

  function addComment() {
    if (!newComment.trim()) return;
    setClub((state) => ({
      ...state,
      comments: [
        {
          id: crypto.randomUUID(),
          authorId: state.currentUserId,
          page: newCommentPage,
          text: newComment.trim()
        },
        ...state.comments
      ]
    }));
    setNewComment("");
  }

  function addPrediction() {
    if (!newPrediction.trim()) return;
    setClub((state) => ({
      ...state,
      predictions: [
        {
          id: crypto.randomUUID(),
          authorId: state.currentUserId,
          text: newPrediction.trim(),
          revealed: false
        },
        ...state.predictions
      ]
    }));
    setNewPrediction("");
  }

  function addQuote() {
    if (!newQuote.trim()) return;
    setClub((state) => ({
      ...state,
      quotes: [
        {
          id: crypto.randomUUID(),
          authorId: state.currentUserId,
          page: newQuotePage,
          text: newQuote.trim()
        },
        ...state.quotes
      ]
    }));
    setNewQuote("");
  }

  function updateRating(key: RatingKey, value: number) {
    setClub((state) => ({
      ...state,
      ratings: {
        ...state.ratings,
        [state.currentUserId]: {
          ...state.ratings[state.currentUserId],
          [key]: value
        }
      }
    }));
  }

  function updateClubName(clubName: string) {
    setClub((state) => ({ ...state, clubName }));
  }

  function updateBook(field: keyof ClubState["book"], value: string | number) {
    setClub((state) => ({
      ...state,
      book: {
        ...state.book,
        [field]: field === "pages" ? Math.max(1, Number(value) || 1) : value
      }
    }));
  }

  function addMember(name: string) {
    const cleanName = name.trim();
    if (!cleanName) return;

    setClub((state) => {
      const idBase = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "membro";
      const id = state.members.some((member) => member.id === idBase)
        ? `${idBase}-${state.members.length + 1}`
        : idBase;
      const avatar = cleanName
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("")
        .slice(0, 2);

      return {
        ...state,
        members: [
          ...state.members,
          {
            id,
            name: cleanName,
            avatar: avatar || "BC",
            page: 0,
            color: memberColors[state.members.length % memberColors.length]
          }
        ],
        ratings: {
          ...state.ratings,
          [id]: { storia: 3, personaggi: 3, scrittura: 3, finale: 3, colpoDiScena: 3 }
        }
      };
    });
  }

  function removeMember(memberId: string) {
    setClub((state) => {
      if (memberId === state.currentUserId || state.members.length <= 1) return state;
      const { [memberId]: _removedRating, ...ratings } = state.ratings;
      return {
        ...state,
        members: state.members.filter((member) => member.id !== memberId),
        comments: state.comments.filter((comment) => comment.authorId !== memberId),
        predictions: state.predictions.filter((prediction) => prediction.authorId !== memberId),
        quotes: state.quotes.filter((quote) => quote.authorId !== memberId),
        ratings
      };
    });
  }

  function addReadBook(title: string) {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    setClub((state) => ({
      ...state,
      readBooks: state.readBooks.includes(cleanTitle) ? state.readBooks : [cleanTitle, ...state.readBooks]
    }));
  }

  function removeReadBook(title: string) {
    setClub((state) => ({
      ...state,
      readBooks: state.readBooks.filter((book) => book !== title)
    }));
  }

  function revealPrediction(id: string) {
    setClub((state) => ({
      ...state,
      predictions: state.predictions.map((prediction) =>
        prediction.id === id ? { ...prediction, revealed: true } : prediction
      )
    }));
  }

  function resetDemo() {
    setClub(demoState);
    setNewComment("");
    setNewPrediction("");
    setNewQuote("");
    setNewCommentPage(demoState.currentUserPage);
  }

  return (
    <main className="relative min-h-screen w-full max-w-[390px] overflow-x-hidden px-4 pb-28 pt-[calc(env(safe-area-inset-top)+18px)] sm:mx-auto">
      <FloatingBackdrop />
      <header className="relative z-10 mb-5 flex items-center justify-between">
        <div>
          <motion.p className="text-[11px] uppercase tracking-[0.34em] text-lilac/68">
            Libri, chiacchiere
          </motion.p>
          <motion.h1 className="mt-1 text-3xl font-black leading-none text-pearl">
            InVilla<span className="text-vermilion">BC</span>
          </motion.h1>
        </div>
        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.9, rotate: -12 }}
          onClick={resetDemo}
          className="grid h-11 w-11 place-items-center rounded-2xl border border-pearl/12 bg-pearl/[0.075] text-pearl/72 shadow-[inset_0_1px_0_rgba(255,247,232,0.08)]"
          aria-label="Ripristina demo"
        >
          <RotateCcw size={18} />
        </motion.button>
      </header>

      <section className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} {...pageTransition}>
            {activeTab === "home" && (
              <HomeView
                club={club}
                averageProgress={averageProgress}
                averagePage={averagePage}
                overallRating={overallRating}
                onProgress={() => setActiveTab("progress")}
                onDiscuss={() => setActiveTab("discussions")}
                onPredict={() => setActiveTab("predictions")}
              />
            )}
            {activeTab === "progress" && (
              <ProgressView
                club={club}
                averageProgress={averageProgress}
                clubAt180={clubAt180}
                onMemberPage={updateMemberPage}
              />
            )}
            {activeTab === "discussions" && (
              <DiscussionsView
                club={club}
                currentUserPage={club.currentUserPage}
                memberById={memberById}
                newComment={newComment}
                newCommentPage={newCommentPage}
                onCurrentPage={(page) => {
                  updateMemberPage(currentUser.id, page);
                  setNewCommentPage(page);
                }}
                onCommentText={setNewComment}
                onCommentPage={setNewCommentPage}
                onAddComment={addComment}
                onUnlock={unlockComment}
              />
            )}
            {activeTab === "predictions" && (
              <PredictionsView
                club={club}
                memberById={memberById}
                newPrediction={newPrediction}
                onPrediction={setNewPrediction}
                onAddPrediction={addPrediction}
                onReveal={revealPrediction}
                onFinished={(isBookFinished) => setClub((state) => ({ ...state, isBookFinished }))}
              />
            )}
            {activeTab === "club" && (
              <ClubView
                club={club}
                memberById={memberById}
                averageRatings={averageRatings}
                overallRating={overallRating}
                newQuote={newQuote}
                newQuotePage={newQuotePage}
                onQuote={setNewQuote}
                onQuotePage={setNewQuotePage}
                onAddQuote={addQuote}
                onRating={updateRating}
                onClubName={updateClubName}
                onBook={updateBook}
                onAddMember={addMember}
                onRemoveMember={removeMember}
                onAddReadBook={addReadBook}
                onRemoveReadBook={removeReadBook}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      <BottomNav active={activeTab} onChange={setActiveTab} />
    </main>
  );
}

function FloatingBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="villa-grain absolute inset-0 opacity-70" />
      <motion.div
        animate={{ x: [0, 18, -10, 0], y: [0, -18, 10, 0], scale: [1, 1.08, 0.98, 1] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[-90px] top-16 h-56 w-56 rounded-full bg-vermilion/16 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -14, 12, 0], y: [0, 16, -12, 0], scale: [1, 0.96, 1.1, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-40 left-[-120px] h-64 w-64 rounded-full bg-cyanSoft/12 blur-3xl"
      />
      <motion.div
        animate={{ opacity: [0.2, 0.42, 0.18], rotate: [0, 1.5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-8 top-28 h-40 w-40 rounded-full border border-pearl/8"
      />
      {floatingParticles.map((particle) => (
        <motion.span
          key={`${particle.left}-${particle.top}`}
          animate={{ y: [0, -18, 0], opacity: [0.16, 0.55, 0.16] }}
          transition={{ duration: 4.8, delay: particle.delay, repeat: Infinity, ease: "easeInOut" }}
          className="absolute rounded-full bg-pearl/70 shadow-[0_0_18px_rgba(255,247,232,0.42)]"
          style={{ left: particle.left, top: particle.top, width: particle.size, height: particle.size }}
        />
      ))}
    </div>
  );
}

function HomeView({
  club,
  averageProgress,
  averagePage,
  overallRating,
  onProgress,
  onDiscuss,
  onPredict
}: {
  club: ClubState;
  averageProgress: number;
  averagePage: number;
  overallRating: number;
  onProgress: () => void;
  onDiscuss: () => void;
  onPredict: () => void;
}) {
  return (
    <div className="space-y-4">
      <BookCard
        title={club.book.title}
        author={club.book.author}
        pages={club.book.pages}
        cover={club.book.cover}
        meeting={club.book.nextMeeting}
        averageProgress={averageProgress}
        onProgress={onProgress}
        onDiscuss={onDiscuss}
        onPredict={onPredict}
      />
      <div className="grid grid-cols-2 gap-3">
        <MetricCard icon={<BookMarked size={18} />} label="Pagina media" value={`${averagePage}`} />
        <MetricCard icon={<Trophy size={18} />} label="Rating club" value={overallRating.toFixed(1)} />
      </div>
      <GlassPanel className="p-5">
        <div className="flex items-center gap-3">
          <CalendarDays size={20} className="text-cyanSoft" />
          <div>
            <p className="font-semibold text-pearl">Prossimo incontro</p>
            <p className="mt-1 text-sm text-pearl/56">{club.book.nextMeeting}</p>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}

function ProgressView({
  club,
  averageProgress,
  clubAt180,
  onMemberPage
}: {
  club: ClubState;
  averageProgress: number;
  clubAt180: number;
  onMemberPage: (memberId: string, page: number) => void;
}) {
  return (
    <div className="space-y-4">
      <GlassPanel className="p-5">
        <div className="flex items-center gap-5">
          <ProgressRing value={averageProgress} label="media" />
          <div>
            <h2 className="text-2xl font-black text-pearl">Progresso lettura</h2>
            <p className="mt-2 text-sm leading-relaxed text-pearl/58">
              Il {clubAt180}% del club è arrivato almeno a pagina 180.
            </p>
          </div>
        </div>
      </GlassPanel>
      {club.members.map((member) => (
        <MemberProgressCard
          key={member.id}
          member={member}
          pages={club.book.pages}
          editable
          onChange={(page) => onMemberPage(member.id, page)}
        />
      ))}
    </div>
  );
}

function DiscussionsView({
  club,
  currentUserPage,
  memberById,
  newComment,
  newCommentPage,
  onCurrentPage,
  onCommentText,
  onCommentPage,
  onAddComment,
  onUnlock
}: {
  club: ClubState;
  currentUserPage: number;
  memberById: Map<string, ClubState["members"][number]>;
  newComment: string;
  newCommentPage: number;
  onCurrentPage: (page: number) => void;
  onCommentText: (value: string) => void;
  onCommentPage: (value: number) => void;
  onAddComment: () => void;
  onUnlock: (id: string) => void;
}) {
  return (
    <div className="space-y-4">
      <GlassPanel className="p-5">
        <h2 className="text-2xl font-black text-pearl">Discussioni anti-spoiler</h2>
        <p className="mt-2 text-sm text-pearl/56">La tua pagina attuale: {currentUserPage}</p>
        <input
          type="range"
          min={0}
          max={club.book.pages}
          value={currentUserPage}
          onChange={(event) => onCurrentPage(Number(event.target.value))}
          className="mt-4 w-full"
        />
      </GlassPanel>

      <GlassPanel className="p-4">
        <div className="grid grid-cols-[1fr_92px] gap-3">
          <textarea
            value={newComment}
            onChange={(event) => onCommentText(event.target.value)}
            placeholder="Aggiungi un pensiero senza rovinare la magia..."
            className="field min-h-24 resize-none rounded-2xl p-3 text-sm text-pearl placeholder:text-pearl/32"
          />
          <div className="space-y-3">
            <input
              type="number"
              min={0}
              max={club.book.pages}
              value={newCommentPage}
              onChange={(event) => onCommentPage(Number(event.target.value))}
              className="field h-11 w-full rounded-2xl px-3 text-sm text-pearl"
            />
            <AnimatedButton onClick={onAddComment} className="h-11 w-full px-2 py-2">
              <Plus size={16} />
            </AnimatedButton>
          </div>
        </div>
      </GlassPanel>

      {club.comments.length > 0 ? (
        club.comments.map((comment) => (
          <SpoilerCommentCard
            key={comment.id}
            comment={comment}
            author={memberById.get(comment.authorId)}
            currentPage={currentUserPage}
            onUnlock={() => onUnlock(comment.id)}
          />
        ))
      ) : (
        <EmptyState icon={<MessageSquareOff size={20} />} title="Nessuna discussione" body="Il tavolo è pronto: manca solo la prima teoria sussurrata." />
      )}
    </div>
  );
}

function PredictionsView({
  club,
  memberById,
  newPrediction,
  onPrediction,
  onAddPrediction,
  onReveal,
  onFinished
}: {
  club: ClubState;
  memberById: Map<string, ClubState["members"][number]>;
  newPrediction: string;
  onPrediction: (value: string) => void;
  onAddPrediction: () => void;
  onReveal: (id: string) => void;
  onFinished: (value: boolean) => void;
}) {
  return (
    <div className="space-y-4">
      <GlassPanel className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-pearl">Predizioni</h2>
            <p className="mt-2 text-sm leading-relaxed text-pearl/56">
              Le teorie restano sigillate finché il club non chiude il libro.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onFinished(!club.isBookFinished)}
            className={`rounded-2xl px-3 py-2 text-xs font-semibold ${
              club.isBookFinished ? "bg-vermilion text-pearl shadow-glow" : "bg-pearl/[0.08] text-pearl/64"
            }`}
          >
            Finito
          </button>
        </div>
      </GlassPanel>

      <GlassPanel className="p-4">
        <textarea
          value={newPrediction}
          onChange={(event) => onPrediction(event.target.value)}
          placeholder="Scrivi una teoria e sigillala..."
          className="field min-h-24 w-full resize-none rounded-2xl p-3 text-sm text-pearl placeholder:text-pearl/32"
        />
        <AnimatedButton onClick={onAddPrediction} className="mt-3 w-full">
          <Plus size={16} />
          Sigilla predizione
        </AnimatedButton>
      </GlassPanel>

      {club.predictions.length > 0 ? (
        club.predictions.map((prediction) => (
          <PredictionCard
            key={prediction.id}
            prediction={prediction}
            author={memberById.get(prediction.authorId)}
            canReveal={club.isBookFinished}
            onReveal={() => onReveal(prediction.id)}
          />
        ))
      ) : (
        <EmptyState icon={<Sparkles size={20} />} title="Capsule vuote" body="Scrivi una predizione e falla arrivare intatta al finale." />
      )}
    </div>
  );
}

function ClubView({
  club,
  memberById,
  averageRatings,
  overallRating,
  newQuote,
  newQuotePage,
  onQuote,
  onQuotePage,
  onAddQuote,
  onRating,
  onClubName,
  onBook,
  onAddMember,
  onRemoveMember,
  onAddReadBook,
  onRemoveReadBook
}: {
  club: ClubState;
  memberById: Map<string, ClubState["members"][number]>;
  averageRatings: Record<RatingKey, number>;
  overallRating: number;
  newQuote: string;
  newQuotePage: number;
  onQuote: (value: string) => void;
  onQuotePage: (value: number) => void;
  onAddQuote: () => void;
  onRating: (key: RatingKey, value: number) => void;
  onClubName: (value: string) => void;
  onBook: (field: keyof ClubState["book"], value: string | number) => void;
  onAddMember: (name: string) => void;
  onRemoveMember: (memberId: string) => void;
  onAddReadBook: (title: string) => void;
  onRemoveReadBook: (title: string) => void;
}) {
  const currentRating = club.ratings[club.currentUserId];
  const [newMemberName, setNewMemberName] = useState("");
  const [newReadBook, setNewReadBook] = useState("");

  function submitMember() {
    onAddMember(newMemberName);
    setNewMemberName("");
  }

  function submitReadBook() {
    onAddReadBook(newReadBook);
    setNewReadBook("");
  }

  return (
    <div className="space-y-4">
      <GlassPanel className="p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-pearl text-ink shadow-glow">
            <Library size={21} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-pearl">{club.clubName}</h2>
            <p className="mt-1 text-sm text-pearl/56">{club.members.length} membri attivi</p>
          </div>
        </div>
        <div className="mt-5 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {club.members.map((member) => (
            <motion.div
              key={member.id}
              whileTap={{ scale: 0.96 }}
              className="min-w-[76px] rounded-2xl border border-pearl/12 bg-pearl/[0.06] p-3 text-center"
            >
              <div
                className="mx-auto grid h-10 w-10 place-items-center rounded-xl text-xs font-black text-ink"
                style={{ background: member.color }}
              >
                {member.avatar}
              </div>
              <p className="mt-2 truncate text-xs font-semibold text-pearl">{member.name}</p>
            </motion.div>
          ))}
        </div>
      </GlassPanel>

      <GlassPanel className="p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-black text-pearl">Gestione club</h3>
            <p className="mt-1 text-sm text-pearl/50">Modifica quello che vede il gruppo.</p>
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-pearl/[0.08] text-cyanSoft">
            <UserPlus size={19} />
          </div>
        </div>

        <div className="space-y-3">
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-lilac/62">
              Nome club
            </span>
            <input
              value={club.clubName}
              onChange={(event) => onClubName(event.target.value)}
              className="field h-11 w-full rounded-2xl px-3 text-sm text-pearl"
            />
          </label>

          <div className="grid grid-cols-1 gap-3">
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-lilac/62">
                Libro attuale
              </span>
              <input
                value={club.book.title}
                onChange={(event) => onBook("title", event.target.value)}
                className="field h-11 w-full rounded-2xl px-3 text-sm text-pearl"
              />
            </label>
            <div className="grid grid-cols-[1fr_92px] gap-3">
              <input
                aria-label="Autore libro"
                value={club.book.author}
                onChange={(event) => onBook("author", event.target.value)}
                className="field h-11 w-full rounded-2xl px-3 text-sm text-pearl"
                placeholder="Autore"
              />
              <input
                aria-label="Numero pagine"
                type="number"
                min={1}
                value={club.book.pages}
                onChange={(event) => onBook("pages", Number(event.target.value))}
                className="field h-11 w-full rounded-2xl px-3 text-sm text-pearl"
              />
            </div>
            <input
              aria-label="Prossimo incontro"
              value={club.book.nextMeeting}
              onChange={(event) => onBook("nextMeeting", event.target.value)}
              className="field h-11 w-full rounded-2xl px-3 text-sm text-pearl"
              placeholder="Prossimo incontro"
            />
          </div>

          <div className="rounded-[24px] border border-pearl/10 bg-black/15 p-3">
            <div className="grid grid-cols-[1fr_48px] gap-2">
              <input
                value={newMemberName}
                onChange={(event) => setNewMemberName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") submitMember();
                }}
                className="field h-11 w-full rounded-2xl px-3 text-sm text-pearl"
                placeholder="Nuovo partecipante"
              />
              <AnimatedButton onClick={submitMember} className="h-11 px-2 py-2" aria-label="Aggiungi partecipante">
                <Plus size={16} />
              </AnimatedButton>
            </div>

            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {club.members.map((member) => {
                const removable = member.id !== club.currentUserId && club.members.length > 1;
                return (
                  <div
                    key={`manage-${member.id}`}
                    className="flex min-w-fit items-center gap-2 rounded-2xl border border-pearl/10 bg-pearl/[0.055] py-1.5 pl-2 pr-1.5"
                  >
                    <span
                      className="grid h-7 w-7 place-items-center rounded-xl text-[10px] font-black text-ink"
                      style={{ background: member.color }}
                    >
                      {member.avatar}
                    </span>
                    <span className="text-xs font-semibold text-pearl/78">{member.name}</span>
                    <button
                      type="button"
                      disabled={!removable}
                      onClick={() => onRemoveMember(member.id)}
                      className="grid h-7 w-7 place-items-center rounded-xl text-pearl/50 transition disabled:opacity-20"
                      aria-label={`Rimuovi ${member.name}`}
                    >
                      <X size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[24px] border border-pearl/10 bg-black/15 p-3">
            <div className="mb-3 flex items-center gap-2 text-sm font-black text-pearl">
              <BookPlus size={17} className="text-cyanSoft" />
              Aggiungi libro letto
            </div>
            <div className="grid grid-cols-[1fr_48px] gap-2">
              <input
                value={newReadBook}
                onChange={(event) => setNewReadBook(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") submitReadBook();
                }}
                className="field h-11 w-full rounded-2xl px-3 text-sm text-pearl"
                placeholder="Titolo libro"
              />
              <AnimatedButton onClick={submitReadBook} className="h-11 px-2 py-2" aria-label="Aggiungi libro letto">
                <Plus size={16} />
              </AnimatedButton>
            </div>
          </div>
        </div>
      </GlassPanel>

      <div className="grid grid-cols-2 gap-3">
        <MetricCard label="Pagine totali" value="6.248" />
        <MetricCard label="Media rating" value={overallRating.toFixed(1)} />
        <MetricCard label="Libro più amato" value="Hail Mary" />
        <MetricCard label="Più costante" value="Giulia" />
      </div>

      <GlassPanel className="p-5">
        <h3 className="text-xl font-black text-pearl">Votazione finale</h3>
        <div className="mt-4 space-y-3">
          {ratingKeys.map((key) => (
            <RatingCard
              key={key}
              label={ratingLabels[key]}
              ratingKey={key}
              value={currentRating[key]}
              average={averageRatings[key]}
              onChange={onRating}
            />
          ))}
        </div>
      </GlassPanel>

      <GlassPanel className="p-5">
        <h3 className="text-xl font-black text-pearl">Citazioni</h3>
        <div className="mt-4 grid grid-cols-[1fr_86px] gap-3">
          <textarea
            value={newQuote}
            onChange={(event) => onQuote(event.target.value)}
            placeholder="Salva una frase da ricordare..."
            className="field min-h-24 resize-none rounded-2xl p-3 text-sm text-pearl placeholder:text-pearl/32"
          />
          <div className="space-y-3">
            <input
              type="number"
              min={0}
              max={club.book.pages}
              value={newQuotePage}
              onChange={(event) => onQuotePage(Number(event.target.value))}
              className="field h-11 w-full rounded-2xl px-3 text-sm text-pearl"
            />
            <AnimatedButton onClick={onAddQuote} className="h-11 w-full px-2 py-2">
              <Plus size={16} />
            </AnimatedButton>
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {club.quotes.length > 0 ? (
            club.quotes.map((quote) => (
              <QuoteCard key={quote.id} quote={quote} author={memberById.get(quote.authorId)} />
            ))
          ) : (
            <EmptyState icon={<Quote size={20} />} title="Nessuna citazione" body="Salva la prima frase che merita di tornare al tavolo." />
          )}
        </div>
      </GlassPanel>

      <GlassPanel className="p-5">
        <h3 className="text-xl font-black text-pearl">Libri letti</h3>
        <div className="mt-3 space-y-2">
          {club.readBooks.length > 0 ? (
            club.readBooks.map((book) => (
              <motion.div
                key={book}
                whileHover={{ x: 2 }}
                className="flex items-center justify-between gap-3 rounded-2xl border border-pearl/10 bg-pearl/[0.045] px-4 py-3 text-sm text-pearl/70"
              >
                <span>{book}</span>
                <button
                  type="button"
                  onClick={() => onRemoveReadBook(book)}
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-xl bg-pearl/[0.06] text-pearl/48"
                  aria-label={`Rimuovi ${book}`}
                >
                  <X size={14} />
                </button>
              </motion.div>
            ))
          ) : (
            <EmptyState icon={<Library size={20} />} title="Archivio in attesa" body="I libri letti finiranno qui, come piccole reliquie." />
          )}
        </div>
      </GlassPanel>
    </div>
  );
}

function MetricCard({ label, value, icon }: { label: string; value: string; icon?: ReactNode }) {
  return (
    <GlassPanel className="p-4">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-2xl bg-pearl/[0.08] text-cyanSoft">
        {icon ?? <Trophy size={18} />}
      </div>
      <p className="text-2xl font-black leading-tight text-pearl">{value}</p>
      <p className="mt-1 text-xs text-pearl/48">{label}</p>
    </GlassPanel>
  );
}

function EmptyState({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[28px] border border-dashed border-pearl/16 bg-pearl/[0.045] p-6 text-center"
    >
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-pearl/[0.08] text-cyanSoft">
        {icon}
      </div>
      <p className="mt-4 font-black text-pearl">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-pearl/50">{body}</p>
    </motion.div>
  );
}
