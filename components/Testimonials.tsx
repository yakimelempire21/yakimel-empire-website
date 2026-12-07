import { publishedReviews } from "@/lib/reviews";
import { SITE } from "@/lib/site";
import TestimonialsView from "./TestimonialsView";

/** Client reviews approved in YAKIMEL OS, or real studio guarantees + Google Reviews link when none are stored yet. */
export default async function Testimonials({ className = "" }: { className?: string }) {
  const reviews = await publishedReviews(6);
  return <TestimonialsView reviews={reviews} googleReviewUrl={SITE.googleReviewUrl} className={className} />;
}
