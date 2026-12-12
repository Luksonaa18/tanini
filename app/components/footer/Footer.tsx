import { Italiana } from "next/font/google";
import {
  IoLogoInstagram,
  IoLocationOutline,
  IoArrowUpOutline,
  IoArrowForwardOutline,
} from "react-icons/io5";

const italiana = Italiana({
  subsets: ["latin"],
  weight: "400",
});

const LINKS = [
  { label: "მთავარი", href: "#home" },
  { label: "ჩვენ შესახებ", href: "#about" },
  { label: "მენიუ", href: "#menu" },
  { label: "გალერეა", href: "#gallery" },
  { label: "კონტაქტი", href: "#contact" },
];

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Tanini+Batumi&query_place_id=ChIJFTVNJwCHZ0ARvsYqZjsIMvA";

const REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJFTVNJwCHZ0ARvsYqZjsIMvA";

const Footer = () => {
  return (
    <footer id="footer" className="w-full bg-[#48100F] text-[#FFF9F4]">
      <div className="mx-auto max-w-7xl px-6 pt-16 md:px-12 md:pt-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-16">
          <div>
            <a
              href="#home"
              className={`${italiana.className} text-6xl tracking-widest md:text-7xl`}
            >
              TANINI
            </a>

            <p className="mt-5 max-w-xs text-sm leading-loose text-[#FFF9F4]/60">
              ქართული გემო, ტრადიციები და გულითადი სტუმართმოყვარეობა ბათუმში.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/tanini_batumi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-11 items-center justify-center rounded-full border border-[#FFF9F4]/20 transition-colors duration-300 hover:bg-[#FFF9F4] hover:text-[#48100F]"
              >
                <IoLogoInstagram size={21} />
              </a>

              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="flex size-11 items-center justify-center rounded-full border border-[#FFF9F4]/20 transition-colors duration-300 hover:bg-[#FFF9F4] hover:text-[#48100F]"
              >
                <IoLocationOutline size={21} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-xs font-medium tracking-[0.2em] text-[#D4AF77]">
              ნავიგაცია
            </h3>

            <ul className="flex flex-col gap-4">
              {LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-block text-sm text-[#FFF9F4]/70 transition-all duration-300 hover:translate-x-1 hover:text-[#FFF9F4]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-xs font-medium tracking-[0.2em] text-[#D4AF77]">
              გვესტუმრეთ
            </h3>

            <p className="text-sm leading-relaxed text-[#FFF9F4]/70">
              ბათუმი, საქართველო
            </p>

            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex items-center gap-2 text-sm"
            >
              მისამართის ნახვა
              <IoArrowForwardOutline className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 flex w-fit items-center gap-4 border border-[#FFF9F4]/30 px-5 py-3 text-sm transition-colors duration-300 hover:bg-[#FFF9F4] hover:text-[#48100F]"
            >
              დაგვიტოვეთ შეფასება
              <IoArrowForwardOutline className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`${italiana.className} mt-16 select-none overflow-hidden text-center text-[20vw] leading-none tracking-tight text-[#FFF9F4]/5 md:mt-20 md:text-[16vw] xl:text-[220px]`}
        >
          TANINI
        </div>

        <div className="flex flex-col items-center justify-between gap-5 border-t border-[#FFF9F4]/15 py-6 text-center md:flex-row md:text-left">
          <p className="text-xs text-[#FFF9F4]/50">
            © 2026 Tanini. ყველა უფლება დაცულია.
          </p>
          <a
            href="#home"
            aria-label="გვერდის დასაწყისში დაბრუნება"
            className="flex size-10 items-center justify-center rounded-full border border-[#FFF9F4]/20 transition-colors duration-300 hover:bg-[#FFF9F4] hover:text-[#48100F]"
          >
            <IoArrowUpOutline size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
