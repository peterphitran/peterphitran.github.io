import type { ImageMetadata } from "astro";

import dsc00042 from "../assets/gallery/dsc00042.jpg";
import dsc00044 from "../assets/gallery/dsc00044.jpg";
import dsc00051 from "../assets/gallery/dsc00051.jpg";
import dsc00082 from "../assets/gallery/dsc00082.jpg";
import dsc00086 from "../assets/gallery/dsc00086.jpg";
import dsc00096 from "../assets/gallery/dsc00096.jpg";
import dsc00120 from "../assets/gallery/dsc00120.jpg";
import dsc00302 from "../assets/gallery/dsc00302.jpg";
import dsc01336 from "../assets/gallery/dsc01336.jpg";
import dscf0102 from "../assets/gallery/dscf0102.jpg";
import dscf0131 from "../assets/gallery/dscf0131.jpg";
import dscf0161 from "../assets/gallery/dscf0161.jpg";
import dscf0163 from "../assets/gallery/dscf0163.jpg";
import dscf0211 from "../assets/gallery/dscf0211.jpg";
import dscf0242 from "../assets/gallery/dscf0242.jpg";
import dscf0255 from "../assets/gallery/dscf0255.jpg";
import dscf0281 from "../assets/gallery/dscf0281.jpg";
import dscf0334 from "../assets/gallery/dscf0334.jpg";
import dscf0348 from "../assets/gallery/dscf0348.jpg";
import dscf0373 from "../assets/gallery/dscf0373.jpg";
import dscf0506 from "../assets/gallery/dscf0506.jpg";
import dscf0659 from "../assets/gallery/dscf0659.jpg";
import dscf0737 from "../assets/gallery/dscf0737.jpg";
import dscf0754 from "../assets/gallery/dscf0754.jpg";
import dscf0782 from "../assets/gallery/dscf0782.jpg";
import dscf0846 from "../assets/gallery/dscf0846.jpg";
import dscf0875 from "../assets/gallery/dscf0875.jpg";
import dscf0915 from "../assets/gallery/dscf0915.jpg";
import dscf0937 from "../assets/gallery/dscf0937.jpg";
import dscf0973 from "../assets/gallery/dscf0973.jpg";
import dscf0979 from "../assets/gallery/dscf0979.jpg";
import dscf1000 from "../assets/gallery/dscf1000.jpg";
import dscf1011 from "../assets/gallery/dscf1011.jpg";
import dscf1042 from "../assets/gallery/dscf1042.jpg";
import dscf1066 from "../assets/gallery/dscf1066.jpg";
import dscf1130 from "../assets/gallery/dscf1130.jpg";
import dscf1167 from "../assets/gallery/dscf1167.jpg";
import dscf1204 from "../assets/gallery/dscf1204.jpg";
import dscf1223 from "../assets/gallery/dscf1223.jpg";
import dscf1227 from "../assets/gallery/dscf1227.jpg";
import dscf1259 from "../assets/gallery/dscf1259.jpg";
import dscf1346 from "../assets/gallery/dscf1346.jpg";
import dscf1365 from "../assets/gallery/dscf1365.jpg";
import dscf1427 from "../assets/gallery/dscf1427.jpg";
import img0229 from "../assets/gallery/img-0229.jpg";
import img4593 from "../assets/gallery/img-4593.jpg";
import img5173 from "../assets/gallery/img-5173.jpg";
import img5822 from "../assets/gallery/img-5822.jpg";
import img5872 from "../assets/gallery/img-5872.jpg";
import img7328 from "../assets/gallery/img-7328.jpg";
import img7556 from "../assets/gallery/img-7556.jpg";
import img8366 from "../assets/gallery/img-8366.jpg";
import img8962 from "../assets/gallery/img-8962.jpg";

export interface HeroPair {
  id: string;
  caption: string;
  main: ImageMetadata;
  mainAlt: string;
  sub: ImageMetadata;
  subAlt: string;
}

export interface GalleryPhoto {
  id: string;
  src: ImageMetadata;
  alt: string;
  location: string;
  trip: string;
}

export interface GalleryChapter {
  id: string;
  title: string;
  period: string;
  photos: GalleryPhoto[];
}

export const heroPairs: HeroPair[] = [
  {
    id: "california-light",
    caption: "Marin Headlands & San Francisco",
    main: dscf0915,
    mainAlt: "Sunlit Pacific ocean horizon over rocky headland",
    sub: dscf0973,
    subAlt: "Sunlight flaring through foliage beside stone columns",
  },
  {
    id: "point-reyes",
    caption: "Point Reyes & Bay Area",
    main: dscf0875,
    mainAlt: "Sweeping California coastline beneath streaked clouds",
    sub: dscf0937,
    subAlt: "White blossoms against a clear blue sky",
  },
  {
    id: "alps",
    caption: "Europe, Spring 2026",
    main: dscf1227,
    mainAlt: "Steep alpine cliff rising above a green valley meadow",
    sub: dscf1167,
    subAlt: "Riverside town spire reflected beneath soft clouds",
  },
  {
    id: "prague-boston",
    caption: "Prague & Boston",
    main: img8962,
    mainAlt: "Wooden pier on the Vltava at golden hour in Prague",
    sub: img7556,
    subAlt: "Weeping willows over the lagoon at Boston Public Garden",
  },
  {
    id: "colorado",
    caption: "Vail & Rocky Mountains, Colorado",
    main: img5822,
    mainAlt: "Mountain trail winding up a sunlit green valley in Vail, Colorado",
    sub: dsc01336,
    subAlt: "Two anglers on boulders along a shaded mountain stream",
  },
  {
    id: "japan",
    caption: "Japan, Winter 2025",
    main: dscf0242,
    mainAlt: "Autumn leaves carpeting a quiet rain-damp park path in Tokyo",
    sub: dscf0754,
    subAlt: "Pale pink lotus rising above dark lily pads",
  },
];

export const galleryChapters: GalleryChapter[] = [
  {
    id: "california",
    title: "California",
    period: "Spring 2026 & Winter 2023",
    photos: [
      { id: "dscf0915", src: dscf0915, alt: "Pacific ocean horizon from a grassy headland", location: "Marin Headlands, California", trip: "California" },
      { id: "dscf0973", src: dscf0973, alt: "Sunburst through green leaves beside stone columns", location: "San Francisco, California", trip: "California" },
      { id: "dscf0875", src: dscf0875, alt: "Waves sweeping along a wide sandy coast", location: "Point Reyes, California", trip: "California" },
      { id: "dscf0846", src: dscf0846, alt: "Coastal ridge overlooking a sunlit bay", location: "Marin Headlands, California", trip: "California" },
      { id: "dscf0979", src: dscf0979, alt: "Tall stone archway silhouetted against blue sky", location: "San Francisco, California", trip: "California" },
      { id: "dscf0937", src: dscf0937, alt: "White blossoms clustered against clear sky", location: "San Francisco, California", trip: "California" },
      { id: "dscf1000", src: dscf1000, alt: "Sunlit lawn and curved path beneath spreading trees", location: "San Francisco, California", trip: "California" },
      { id: "img-0229", src: img0229, alt: "Late afternoon haze stretching across the Los Angeles basin", location: "Los Angeles, California", trip: "California" },
    ],
  },
  {
    id: "europe",
    title: "Europe",
    period: "Spring 2026",
    photos: [
      { id: "img-8962", src: img8962, alt: "Golden-hour clouds mirrored across a quiet river pier", location: "Prague, Czechia", trip: "Europe" },
      { id: "dscf1227", src: dscf1227, alt: "Limestone peak looming above a quiet alpine meadow", location: "Austrian Alps", trip: "Europe" },
      { id: "dscf1167", src: dscf1167, alt: "Spire and timber houses lining a calm alpine river", location: "Austrian Alps", trip: "Europe" },
      { id: "dscf1259", src: dscf1259, alt: "Standing beside a clear mountain stream framed by pines", location: "Austrian Alps", trip: "Europe" },
      { id: "dscf1223", src: dscf1223, alt: "Country lane leading toward alpine cottages and peaks", location: "Austrian Alps", trip: "Europe" },
      { id: "dscf1130", src: dscf1130, alt: "Stone staircase climbing through sunlit forest canopy", location: "Austrian Alps", trip: "Europe" },
      { id: "dscf1204", src: dscf1204, alt: "Stone bastion and path beneath overcast alpine clouds", location: "Austrian Alps", trip: "Europe" },
      { id: "dscf1011", src: dscf1011, alt: "Two visitors looking closely at a framed winter painting", location: "Amsterdam, Netherlands", trip: "Europe" },
      { id: "dscf1042", src: dscf1042, alt: "Brick canal house and parked bicycle at dusk", location: "Amsterdam, Netherlands", trip: "Europe" },
      { id: "dscf1066", src: dscf1066, alt: "Warm pistachio and strawberry stroopwafels held outdoors", location: "Amsterdam, Netherlands", trip: "Europe" },
      { id: "img-8366", src: img8366, alt: "Camera wall inside a quiet Leica gallery", location: "Munich, Germany", trip: "Europe" },
      { id: "dscf1346", src: dscf1346, alt: "Sunlight grazing ornate mosaic domes and carved stone columns", location: "Istanbul, Turkey", trip: "Europe" },
      { id: "dscf1365", src: dscf1365, alt: "Terraced hillside trees and sunlit garden steps", location: "Europe, Spring 2026", trip: "Europe" },
      { id: "dscf1427", src: dscf1427, alt: "Low golden sun pouring down a narrow old-town alley", location: "Europe, Spring 2026", trip: "Europe" },
    ],
  },
  {
    id: "japan",
    title: "Japan",
    period: "Winter 2025",
    photos: [
      { id: "dscf0659", src: dscf0659, alt: "Vermilion torii gates glowing along a narrow corridor", location: "Kyoto, Japan", trip: "Japan" },
      { id: "dscf0242", src: dscf0242, alt: "Fallen ginkgo and maple leaves covering a wet park walk", location: "Tokyo, Japan", trip: "Japan" },
      { id: "dscf0373", src: dscf0373, alt: "Blue-hour lantern-lit alley lined with flower shops", location: "Tokyo, Japan", trip: "Japan" },
      { id: "dscf0506", src: dscf0506, alt: "Black and white cat resting beside a stone drain", location: "Japan, Winter 2025", trip: "Japan" },
      { id: "dscf0163", src: dscf0163, alt: "Incense smoke rising before a five-story temple pagoda", location: "Tokyo, Japan", trip: "Japan" },
      { id: "dscf0161", src: dscf0161, alt: "Family drawing fortunes at a neighborhood shrine", location: "Tokyo, Japan", trip: "Japan" },
      { id: "dscf0334", src: dscf0334, alt: "Wall of hand-painted sake barrels stacked in rows", location: "Tokyo, Japan", trip: "Japan" },
      { id: "dscf0348", src: dscf0348, alt: "Wooden prayer plaques hung beneath shrine shade", location: "Tokyo, Japan", trip: "Japan" },
      { id: "dscf0211", src: dscf0211, alt: "Elevated walkway bordered by late-autumn trees", location: "Tokyo, Japan", trip: "Japan" },
      { id: "dscf0255", src: dscf0255, alt: "White camellia blossoms emerging from dark green leaves", location: "Tokyo, Japan", trip: "Japan" },
      { id: "dscf0102", src: dscf0102, alt: "Market stall tray filled with handmade paper cranes and tins", location: "Tokyo, Japan", trip: "Japan" },
      { id: "dscf0131", src: dscf0131, alt: "Grilled oysters served on a wooden counter tray", location: "Tokyo, Japan", trip: "Japan" },
      { id: "dscf0281", src: dscf0281, alt: "Crisp tonkatsu dinner plated with rice and miso soup", location: "Tokyo, Japan", trip: "Japan" },
      { id: "img-4593", src: img4593, alt: "Stepped indoor courtyard draped in hanging greenery", location: "Japan", trip: "Japan" },
      { id: "dscf0754", src: dscf0754, alt: "Single pale lotus open above still pond water", location: "Winter 2025", trip: "Winter 2025" },
      { id: "dscf0737", src: dscf0737, alt: "Coral blossoms resting against deep foliage", location: "Winter 2025", trip: "Winter 2025" },
      { id: "dscf0782", src: dscf0782, alt: "Warm garden lamps glowing along a hillside path at night", location: "Winter 2025", trip: "Winter 2025" },
    ],
  },
  {
    id: "colorado",
    title: "Colorado",
    period: "Summer 2024",
    photos: [
      { id: "img-5822", src: img5822, alt: "Mountain trail winding up a green valley beneath clear skies", location: "Vail, Colorado", trip: "Colorado" },
      { id: "dsc01336", src: dsc01336, alt: "Two anglers perched on boulders in a forested stream", location: "Colorado", trip: "Colorado" },
      { id: "img-5872", src: img5872, alt: "Cluster of pale alpine daisies in dappled forest light", location: "Colorado", trip: "Colorado" },
    ],
  },
  {
    id: "boston-chicago",
    title: "Boston & Chicago",
    period: "2024",
    photos: [
      { id: "img-7556", src: img7556, alt: "Two people seated under weeping willows by the lagoon", location: "Boston, Massachusetts", trip: "Boston" },
      { id: "img-7328", src: img7328, alt: "Symphony orchestra performing beneath a coffered hall ceiling", location: "Chicago, Illinois", trip: "Chicago" },
      { id: "img-5173", src: img5173, alt: "Newly hatched chicks huddled under warm amber light", location: "Chicago, Illinois", trip: "Chicago" },
    ],
  },
  {
    id: "coast-2023",
    title: "Coast",
    period: "Summer 2023",
    photos: [
      { id: "dsc00044", src: dsc00044, alt: "Low silver clouds reflecting over wet shoreline sand", location: "Coast, Summer 2023", trip: "Coast" },
      { id: "dsc00051", src: dsc00051, alt: "Solitary figure walking the surf at twilight", location: "Coast, Summer 2023", trip: "Coast" },
      { id: "dsc00120", src: dsc00120, alt: "Red sun meeting the ocean horizon at dusk", location: "Coast, Summer 2023", trip: "Coast" },
      { id: "dsc00096", src: dsc00096, alt: "Paddleboarder drifting quietly on pale overcast water", location: "Coast, Summer 2023", trip: "Coast" },
      { id: "dsc00302", src: dsc00302, alt: "Dolphin surfacing through emerald coastal water", location: "Coast, Summer 2023", trip: "Coast" },
      { id: "dsc00042", src: dsc00042, alt: "Two friends wading into rolling surf", location: "Coast, Summer 2023", trip: "Coast" },
      { id: "dsc00086", src: dsc00086, alt: "Outdoor market stand piled with dragonfruit and produce", location: "Coast, Summer 2023", trip: "Coast" },
      { id: "dsc00082", src: dsc00082, alt: "Child smiling inside a beach wagon in bright sun", location: "Coast, Summer 2023", trip: "Coast" },
    ],
  },
];
