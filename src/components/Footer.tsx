import { privacyHref } from '../lib/routing'

export function Footer() {
  return (
    <footer className="site-footer">
      <p>As an Amazon Associate I earn from qualifying purchases.</p>
      <p>
        <a className="text-link" href={privacyHref()}>
          Privacy policy
        </a>
        <span aria-hidden="true"> · </span>
        <a
          className="text-link"
          href="https://x.com/DustinMeyerTX"
          target="_blank"
          rel="noopener noreferrer"
        >
          @DustinMeyerTX
        </a>
      </p>
    </footer>
  )
}
