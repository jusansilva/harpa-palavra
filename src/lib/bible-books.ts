import type { BibleBook } from "./firestore";

/** Nomes apresentados no app: sempre completos e em português. */
export const portugueseBibleBooks = [
  "Gênesis", "Êxodo", "Levítico", "Números", "Deuteronômio", "Josué", "Juízes", "Rute", "1 Samuel", "2 Samuel", "1 Reis", "2 Reis", "1 Crônicas", "2 Crônicas", "Esdras", "Neemias", "Ester", "Jó", "Salmos", "Provérbios", "Eclesiastes", "Cântico dos Cânticos", "Isaías", "Jeremias", "Lamentações", "Ezequiel", "Daniel", "Oseias", "Joel", "Amós", "Obadias", "Jonas", "Miqueias", "Naum", "Habacuque", "Sofonias", "Ageu", "Zacarias", "Malaquias", "Mateus", "Marcos", "Lucas", "João", "Atos", "Romanos", "1 Coríntios", "2 Coríntios", "Gálatas", "Efésios", "Filipenses", "Colossenses", "1 Tessalonicenses", "2 Tessalonicenses", "1 Timóteo", "2 Timóteo", "Tito", "Filemom", "Hebreus", "Tiago", "1 Pedro", "2 Pedro", "1 João", "2 João", "3 João", "Judas", "Apocalipse",
] as const;

const aliases: Record<number, string[]> = {
  19: ["salmo"], 22: ["canticos", "cantares"], 43: ["joao", "john", "jhon"],
  46: ["1 corintios", "1 corinthians", "1cor", "1corinthians"],
  47: ["2 corintios", "2 corinthians", "2cor", "2corinthians"],
  52: ["1 tessalonicenses", "1 thessalonians", "1tes"],
  53: ["2 tessalonicenses", "2 thessalonians", "2tes"],
  54: ["1 timoteo", "1 timothy", "1tim"], 55: ["2 timoteo", "2 timothy", "2tim"],
  60: ["1 pedro", "1 peter", "1pet"], 61: ["2 pedro", "2 peter", "2pet"],
  62: ["1 joao", "1 john", "1jhon"], 63: ["2 joao", "2 john", "2jhon"], 64: ["3 joao", "3 john", "3jhon"],
};

export function normalizeBibleSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function bibleBookName(book: Pick<BibleBook, "name" | "position">) {
  return portugueseBibleBooks[book.position - 1] || book.name;
}

function searchableNames(book: BibleBook) {
  return [bibleBookName(book), book.name, ...(aliases[book.position] || [])].map(normalizeBibleSearch);
}

export function searchBibleBooks(books: BibleBook[], query: string) {
  const term = normalizeBibleSearch(query);
  if (!term) return books;
  return books.filter((book) => searchableNames(book).some((name) => name.includes(term) || term.includes(name)));
}

export function findBibleBook(books: BibleBook[], query: string) {
  const term = normalizeBibleSearch(query);
  return books.find((book) => searchableNames(book).includes(term));
}
