import Image from "next/image";
import styles from "./phone-frame.module.css";

/** top / bottom: height of the app header and tab bar inside the screenshot; they stay put while the rest scrolls. */
type MobileScreen = { src: string; title: string; width: number; height: number; top?: number; bottom?: number };

function Pinned({ screen, size, className }: { screen: MobileScreen; size: number; className: string }) {
  return <Image className={`${styles.pinned} ${className}`} style={{ aspectRatio: `${screen.width} / ${size}` }} src={screen.src} alt="" aria-hidden="true" width={screen.width} height={screen.height} unoptimized />;
}

export default function PhoneFrame({ screen, interactive = true }: { screen: MobileScreen; interactive?: boolean }) {
  return <div className={styles.device} data-phone-frame>
    <div className={styles.display}>
      {/* a pinned header already covers the status bar */}
      {!screen.top && <div className={styles.safeArea} aria-hidden="true" />}
      <div className={styles.body}>
      <div className={`${styles.viewport} ${interactive ? "" : styles.preview}`} data-phone-scroll={interactive ? "true" : undefined} role={interactive ? "region" : undefined} aria-label={interactive ? `${screen.title} — scroll inside the phone` : undefined} tabIndex={interactive ? 0 : undefined}>
        <Image src={screen.src} alt={screen.title} width={screen.width} height={screen.height} unoptimized sizes="(min-width: 1024px) 300px, 75vw" />
      </div>
      {screen.top && <Pinned screen={screen} size={screen.top} className={styles.pinnedTop} />}
      {screen.bottom && <Pinned screen={screen} size={screen.bottom} className={styles.pinnedBottom} />}
      </div>
    </div>
    <Image className={styles.frame} src="/assets/devices/iphone-frame.webp" alt="" aria-hidden="true" width={1065} height={2000} unoptimized sizes="(min-width: 1024px) 375px, 90vw" />
  </div>;
}
