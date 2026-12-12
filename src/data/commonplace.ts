export interface CommonplaceEntry {
  title: string;
  creator?: string;
  year?: string;
  note?: string;
  href?: string;
}

export interface CommonplaceTab {
  id: "photos" | "books" | "films" | "shows" | "albums" | "talks";
  label: string;
  placeholder: string;
  entries?: CommonplaceEntry[];
}

export const commonplaceTabs: CommonplaceTab[] = [
  {
    id: "photos",
    label: "photos",
    placeholder: "",
  },
  {
    id: "books",
    label: "books",
    placeholder: "Shelf in progress. Books worth rereading will live here.",
    entries: [],
  },
  {
    id: "films",
    label: "films",
    placeholder: "Shelf in progress. Favorite films and frames will live here.",
    entries: [],
  },
  {
    id: "shows",
    label: "shows",
    placeholder: "Shelf in progress. Series and episodes worth revisiting will live here.",
    entries: [],
  },
  {
    id: "albums",
    label: "albums",
    placeholder: "Shelf in progress. Albums on heavy rotation will live here.",
    entries: [],
  },
  {
    id: "talks",
    label: "talks & podcasts",
    placeholder: "Shelf in progress. Lectures, interviews, and podcasts will live here.",
    entries: [],
  },
];
