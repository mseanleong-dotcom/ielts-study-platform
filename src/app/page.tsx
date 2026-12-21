import Link from "next/link";
import { BRAND } from "@/content/brand";

export default function Welcome() {
  return (
    <section className="welcome" style={{ backgroundImage: `url(${BRAND.hero})` }}>
      <div className="welcome-inner">
        {/* A plain img: the brand files are swapped in public/brand/ without code changes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BRAND.logo} alt={`${BRAND.name} logo`} className="welcome-logo" width={140} height={140} />
        <h1>{BRAND.welcome}</h1>
        <p>{BRAND.tagline}</p>
        <div className="welcome-choices">
          <Link href="/ielts" className="choice">
            <b>IELTS</b>
            <span>International English test for university</span>
          </Link>
          <Link href="/jae" className="choice">
            <b>JAE</b>
            <span>Macau Joint Admission Exam: English paper</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
