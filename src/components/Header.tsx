import { LonghornMark } from './LonghornMark'

export function Header() {
  return (
    <header className="site-header">
      <div className="brand-bar">
        <a className="brand-lockup" href="#/" aria-label="Ranch Favorites home">
          <LonghornMark className="brand-mark" />
          <span>Ranch Favorites</span>
        </a>
        <p className="brand-meta">7th-Gen Texan</p>
      </div>

      <div className="hero">
        <h1>Rancher Dustin</h1>
        <p className="handle">
          <a
            href="https://x.com/DustinMeyerTX"
            target="_blank"
            rel="noopener noreferrer"
          >
            @DustinMeyerTX
          </a>
        </p>
        <p className="tagline">
          Texas Longhorn Rancher • Real Gear I Actually Use on the Ranch
        </p>
        <a
          className="follow-button"
          href="https://x.com/DustinMeyerTX"
          target="_blank"
          rel="noopener noreferrer"
        >
          Follow on X
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}
