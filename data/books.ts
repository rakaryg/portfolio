export interface Book {
  title: string;
  author: string;
  category: string;
  rating: number;
  status: "Reading" | "Completed" | "Plan to Read";
  cover: string;
  spineColor: string;
}

export const books: Book[] = [
  {
    title: "Cries in the Drizzle",
    author: "Yu Hua",
    category: "Fiction",
    rating: 4,
    status: "Completed",
    cover: "/books/cries-in-the-drizzle.jpg",
    spineColor: "#3b5d6c",
  },
  {
    title: "Animal Farm",
    author: "George Orwell",
    category: "Satire",
    rating: 5,
    status: "Completed",
    cover: "/books/animal-farm.jpg",
    spineColor: "#7d2e28",
  },
  {
    title: "Percy Jackson and the Olympians: The Lightning Thief",
    author: "Rick Riordan",
    category: "Fantasy",
    rating: 5,
    status: "Completed",
    cover: "/books/the-lightning-thief.jpg",
    spineColor: "#1f4f7a",
  },
  {
    title: "1984",
    author: "George Orwell",
    category: "Dystopian",
    rating: 5,
    status: "Completed",
    cover: "/books/1984.jpg",
    spineColor: "#5a2626",
  },
  {
    title: "No Longer Human",
    author: "Osamu Dazai",
    category: "Fiction",
    rating: 3,
    status: "Completed",
    cover: "/books/no-longer-human.jpg",
    spineColor: "#3a3f4b",
  },
  {
    title: "Hyouka",
    author: "Honobu Yonezawa",
    category: "Mystery",
    rating: 5,
    status: "Completed",
    cover: "/books/hyouka.jpg",
    spineColor: "#2d5a7b",
  },
  {
    title: "Credit of the Fool (Hyouka Vol. 2)",
    author: "Honobu Yonezawa",
    category: "Mystery",
    rating: 0,
    status: "Reading",
    cover: "/books/credit-of-the-fool.jpg",
    spineColor: "#46634a",
  },
];
