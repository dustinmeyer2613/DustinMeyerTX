import { privacyHref } from '../lib/routing'

type DisclosureProps = {
  showPrivacyLink?: boolean
}

export function Disclosure({ showPrivacyLink = true }: DisclosureProps) {
  return (
    <aside className="disclosure" aria-label="Affiliate disclosure">
      <p className="disclosure-kicker">Affiliate disclosure</p>
      <p className="disclosure-copy">
        As an Amazon Associate I earn from qualifying purchases.
      </p>
      {showPrivacyLink ? (
        <a className="text-link" href={privacyHref()}>
          Privacy policy
        </a>
      ) : null}
    </aside>
  )
}
