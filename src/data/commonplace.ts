export interface CommonplaceEntry {
  title: string;
  creator?: string;
  year?: string;
  note?: string;
  href?: string;
}

export interface CommonplaceTab {
  id: "photos" | "books" | "films" | "shows" | "albums" | "talks" | "podcasts";
  label: string;
  placeholder: string;
  entries?: CommonplaceEntry[];
}

export const commonplaceTabs: CommonplaceTab[] = [
  {
    id: "photos",
    label: "Photos",
    placeholder: "",
  },
  {
    id: "books",
    label: "Books",
    placeholder: "Shelf in progress. Books worth rereading will live here.",
    entries: [],
  },
  {
    id: "films",
    label: "Films",
    placeholder: "Shelf in progress. Favorite films and frames will live here.",
    entries: [],
  },
  {
    id: "shows",
    label: "Shows",
    placeholder: "Shelf in progress. Series and episodes worth revisiting will live here.",
    entries: [],
  },
  {
    id: "albums",
    label: "Albums",
    placeholder: "Shelf in progress. Albums on heavy rotation will live here.",
    entries: [],
  },
  {
    id: "talks",
    label: "Talks",
    placeholder: "Shelf in progress. Lectures and interviews will live here.",
    entries: [],
  },
  {
    id: "podcasts",
    label: "Podcasts",
    placeholder: "Shelf in progress. Podcast episodes will live here.",
    entries: [],
  },
];
