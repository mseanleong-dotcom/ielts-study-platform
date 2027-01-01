import Link from "next/link";
import { AuthStatus } from "@/components/AuthStatus";
import { BRAND } from "@/content/brand";

export default function Welcome() {
  return (
    <section className="welcome">
      {/* The top bar is hidden on this page, so sign-in and My profile sit in the corner instead. */}
      <div className="welcome-auth">
        <AuthStatus />
      </div>
      <div className="welcome-inner">
        <div className="welcome-text">
          {/* Plain img tags: the brand files can be swapped in public/brand/ without code changes. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BRAND.logo} alt={BRAND.siteName} className="welcome-logo" width={440} height={217} />
          <p className="slogan">
            {BRAND.slogan}
            <span lang="zh-Hant">{BRAND.sloganZh}</span>
          </p>
          <h1>{BRAND.welcome}</h1>
          <p>{BRAND.tagline}</p>
          <div className="welcome-choices">
            <Link href="/pre-ielts" className="choice pre">
              <b>Pre-IELTS</b>
              <span>Build your English first, before IELTS</span>
            </Link>
            <Link href="/ielts" className="choice ielts">
              <b>IELTS</b>
              <span>International English test for university</span>
            </Link>
            <Link href="/jae" className="choice jae">
              <b>JAE</b>
              <span>Macau Joint Admission Exam: English paper</span>
            </Link>
          </div>
        </div>
        <div className="welcome-mascot" aria-hidden="true">
          <span className="bubble">What&apos;s up?</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BRAND.mascot} alt="" width={280} height={394} />
        </div>
      </div>
    </section>
  );
}
