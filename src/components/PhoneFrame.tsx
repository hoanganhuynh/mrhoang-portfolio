import Image from "next/image";
import styles from "./phone-frame.module.css";

type MobileScreen = { src: string; title: string; width: number; height: number };

export default function PhoneFrame({ screen, interactive = true }: { screen: MobileScreen; interactive?: boolean }) {
  return <div className={styles.device} data-phone-frame>
    <div className={styles.display}>
      <div className={styles.safeArea} aria-hidden="true" />
      <div className={`${styles.viewport} ${interactive ? "" : styles.preview}`} data-phone-scroll={interactive ? "true" : undefined} role={interactive ? "region" : undefined} aria-label={interactive ? `${screen.title} — scroll inside the phone` : undefined} tabIndex={interactive ? 0 : undefined}>
        <Image src={screen.src} alt={screen.title} width={screen.width} height={screen.height} unoptimized sizes="(min-width: 1024px) 300px, 75vw" />
      </div>
    </div>
    <Image className={styles.frame} src="/assets/devices/iphone-frame.webp" alt="" aria-hidden="true" width={1065} height={2000} unoptimized sizes="(min-width: 1024px) 375px, 90vw" />
  </div>;
}
