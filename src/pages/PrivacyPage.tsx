import { LonghornMark } from '../components/LonghornMark'
import { homeHref } from '../lib/routing'

export function PrivacyPage() {
  return (
    <article className="privacy-page">
      <a className="brand-lockup privacy-brand" href={homeHref()}>
        <LonghornMark className="brand-mark" />
        <span>Ranch Favorites</span>
      </a>
      <p className="privacy-kicker">Privacy policy</p>
      <h1>How this page handles your information</h1>
      <p className="privacy-updated">Last updated December 19, 2026</p>

      <section>
        <h2>Who this site is for</h2>
        <p>
          This Ranch Favorites page is published by Dustin Meyer (
          <a
            href="https://x.com/DustinMeyerTX"
            target="_blank"
            rel="noopener noreferrer"
          >
            @DustinMeyerTX
          </a>
          ) so visitors from his X bio can see gear he actually uses on the
          ranch.
        </p>
      </section>

      <section>
        <h2>Outbound affiliate links</h2>
        <p>
          Product buttons on this site are Amazon Associates paid links. If you
          click one and make a qualifying purchase, Dustin may earn a
          commission. As an Amazon Associate I earn from qualifying purchases.
        </p>
        <p>
          Those buttons open Amazon in a new tab. Amazon, not this site,
          processes any purchase, account login, payment, or shipping details
          you provide there. Amazon’s own privacy notice and terms apply once
          you leave this page.
        </p>
      </section>

      <section>
        <h2>Information this site collects</h2>
        <p>
          Ranch Favorites is a static page. It does not ask you to create an
          account, and it does not collect names, email addresses, payment
          details, or precise location from you.
        </p>
        <p>
          This site uses GoatCounter for cookieless, privacy-friendly aggregate
          visit and link-click counts. GoatCounter does not use cookies or store
          personal data. The site does not use advertising cookies. Your browser
          may still store ordinary technical data needed to load the page, such
          as cached files.
        </p>
      </section>

      <section>
        <h2>Hosting and standard server logs</h2>
        <p>
          Like most websites, the host that serves this page may automatically
          record standard technical logs, such as IP address, browser type,
          requested URL, and time of visit. Those logs are used to keep the
          site available and secure.
        </p>
      </section>

      <section>
        <h2>Links to X</h2>
        <p>
          Follow buttons and the @DustinMeyerTX handle open X in a new tab. X’s
          privacy policy applies to anything you do on that service.
        </p>
      </section>

      <section>
        <h2>Children</h2>
        <p>
          This page is a general audience gear list. It is not directed at
          children under 13, and it does not knowingly collect personal
          information from children.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          If this policy changes, the updated version will be posted on this
          page with a new date.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about this page can be sent to Dustin on X at{' '}
          <a
            href="https://x.com/DustinMeyerTX"
            target="_blank"
            rel="noopener noreferrer"
          >
            @DustinMeyerTX
          </a>
          .
        </p>
      </section>

      <p className="privacy-back">
        <a className="follow-button" href={homeHref()}>
          Back to ranch favorites
        </a>
      </p>
    </article>
  )
}
