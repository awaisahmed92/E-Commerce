import { redirect } from "next/navigation";

// "Our Story" became the About Us page. Old links and bookmarks still land there.
export default function HousePage() {
  redirect("/about");
}
