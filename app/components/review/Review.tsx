import { FcGoogle } from "react-icons/fc";
import { IoStar, IoArrowForwardOutline } from "react-icons/io5";

const REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJFTVNJwCHZ0ARvsYqZjsIMvA";

const Review = () => {
  return (
    <section
      id="review"
      className="flex min-h-[500px] w-full flex-col items-center justify-center bg-[#48100F] px-6 py-20 text-center text-[#FFF9F4]"
    >
      <span className="mb-6 text-xs uppercase tracking-[0.4em] opacity-60">
        TANINI — BATUMI
      </span>

      <div className="mb-6 flex gap-2 text-2xl text-[#D4AF77]">
        {Array.from({ length: 5 }).map((_, index) => (
          <IoStar key={index} />
        ))}
      </div>

      <h2 className="max-w-2xl text-3xl font-medium md:text-5xl">
        თქვენი აზრი ჩვენთვის მნიშვნელოვანია
      </h2>

      <p className="mt-5 max-w-md text-sm leading-relaxed opacity-70 md:text-base">
        გაგვიზიარეთ თქვენი გამოცდილება და დაგვეხმარეთ, გავხდეთ კიდევ უფრო
        უკეთესები.
      </p>

      <a
        href={REVIEW_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-10 flex items-center gap-4 rounded-full bg-[#FFF9F4] px-7 py-4 text-sm font-medium text-[#48100F] transition-all duration-300 hover:scale-105"
      >
        <FcGoogle className="text-2xl" />
        დაგვიტოვეთ შეფასება
        <IoArrowForwardOutline className="transition-transform duration-300 group-hover:translate-x-1" />
      </a>

      <span className="mt-5 text-xs opacity-50">
        შეფასების დატოვება Google-ზე
      </span>
    </section>
  );
};

export default Review;
