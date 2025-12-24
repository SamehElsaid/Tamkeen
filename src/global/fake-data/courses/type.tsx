export interface Course {
  id: number;
  title: string;
  institution: string;
  image: string;
  imageAlt: string;
  badges: { text: string; color: string }[];
  rating: number;
  reviews: number;
  duration: string;
}
