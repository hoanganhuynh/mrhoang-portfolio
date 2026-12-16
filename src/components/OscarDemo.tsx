"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  ArrowRight, Check, ChevronRight, CircleAlert, FileText, Layers3, MousePointer2, PackageCheck,
} from "lucide-react";
import styles from "./oscar-demo.module.css";

const offers = [
  { id: "northwind", name: "Northwind", initials: "NP", region: "Japan", base: 4.14, shipping: 0, lead: 10, revisedLead: 10 },
  { id: "alpine", name: "Alpine", initials: "AE", region: "Switzerland", base: 3.99, shipping: 0.22, lead: 14, revisedLead: 12 },
  { id: "kestrel", name: "Kestrel", initials: "KC", region: "South Korea", base: 4.30, shipping: 0, lead: 9, revisedLead: 9 },
] as const;

const beatDelays = [950, 2250, 4050, 6000, 7200];
const winningOffer = offers[0];
const amount = (n: number) => `$${n.toFixed(2)}M`;

function Cue({ type }: { type: "inspect" | "level" | "award" }) {
  return <span className={styles.cue} data-cue={type} aria-hidden="true"><MousePointer2 size={23} fill="currentColor" /><i /></span>;
}

export function useOscarShot(delays: readonly number[]) {
  const [beat, setBeat] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBeat(delays.length);
      return;
    }

    let timers: number[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .26) return;
      observer.disconnect();
      timers = delays.map((delay, index) => window.setTimeout(() => setBeat(index + 1), delay));
    }, { threshold: .26 });
    observer.observe(frame);
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [delays]);

  return { frameRef, beat };
}

export function OscarShotFrame({
  frameRef, beat, label, summary, device = false, workflow = false, children,
}: {
  frameRef: RefObject<HTMLDivElement | null>;
  beat: number;
  label: string;
  summary: string;
  device?: boolean;
  workflow?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={styles.reel} ref={frameRef} data-beat={beat} data-device={device || undefined} data-workflow={workflow || undefined} role="group" aria-label={label}>
      <p className={styles.srOnly}>{summary}</p>
      <div className={styles.stage}>
        <div className={styles.stageHeader}>
          <span><Layers3 size={17} aria-hidden="true" /> Oscar <span className={styles.stageDivider} /> Sourcing</span>
          <span className={styles.sample}>Sample event · RFQ-0148</span>
        </div>
        {children}
      </div>
    </div>
  );
}

export function OscarBidShot({ device = false }: { device?: boolean }) {
  const { frameRef, beat } = useOscarShot(beatDelays);
  const leveled = beat >= 2;
  const reviewing = beat === 3;
  const awarded = beat >= 4;

  return (
    <OscarShotFrame
      frameRef={frameRef} beat={beat} device={device}
      label={device ? "Animated bid analysis" : "Oscar sourcing demo"}
      summary="Alpine quotes $3.99 million with a 14-week delivery. Expedited freight brings it within the 12-week target, at $4.21 million. Northwind wins at $4.14 million and 10 weeks. The awarded offer and its comparison are attached to the contract package."
    >
      <div className={styles.camera}>
        <div className={styles.board}>
          <div className={styles.boardHeader}>
            <div>
              <p className={styles.breadcrumb}>Sourcing <ChevronRight size={12} aria-hidden="true" /> RFQ-0148</p>
              <h2>Grading capacitors</h2>
            </div>
            <div className={styles.target}><span>Delivery target</span><b>12 weeks</b></div>
          </div>

          <div className={styles.boardBody}>
            <div className={styles.compareHeader}>
              <div><h3>Compare bids</h3><span>{leveled ? "Same scope · delivery aligned" : "3 suppliers · quoted terms"}</span></div>
              <span className={styles.boardBadge}><i /> {awarded ? "Awarded" : leveled ? "Bids leveled" : "Bids received"}</span>
            </div>
            <div className={styles.matrix}>
              <div className={styles.labels} aria-hidden="true">
                <span>Supplier</span><span>Quoted total</span><span>Delivery</span><span>Freight adjustment</span><strong>Comparable total</strong>
              </div>
              {offers.map((offer) => {
                const active = leveled && offer.id === winningOffer.id;
                const late = offer.lead > 12 && !leveled;
                return (
                  <div className={styles.offer} data-selected={active || undefined} key={offer.id}>
                    <span className={styles.vendor}>
                      <span className={styles.mark} data-supplier={offer.id}>{offer.initials}</span>
                      <span><b>{offer.name}</b><small>{offer.region}</small></span>
                      {active && <Check size={15} className={styles.chosen} aria-label="Selected supplier" />}
                    </span>
                    <span className={styles.metric}><small>Quoted total</small><b>{amount(offer.base)}</b></span>
                    <span className={styles.metric} data-late={late || undefined}>
                      <small>Delivery</small><b>{leveled ? offer.revisedLead : offer.lead} <span>wks</span>{late && <CircleAlert size={13} aria-label="Over target" />}</b>
                      {late && beat === 1 && <Cue type="inspect" />}
                    </span>
                    <span className={styles.metric} data-adjusted={leveled && offer.shipping > 0 || undefined}>
                      <small>Freight adjustment</small><b>{leveled && offer.shipping ? "+$220k" : leveled ? "$0" : "—"}</b>
                    </span>
                    <span className={styles.metric} data-total>
                      <small>Comparable total</small><b key={String(leveled)}>{leveled ? amount(offer.base + offer.shipping) : "—"}</b>
                    </span>
                  </div>
                );
              })}
            </div>

            <div className={styles.boardFoot}>
              <div className={styles.boardInsight} key={leveled ? "aligned" : "quoted"}>
                {leveled ? <Check size={16} aria-hidden="true" /> : <CircleAlert size={16} aria-hidden="true" />}
                {leveled ? <span>Alpine now trails by <b>$70k</b></span> : <span>Lowest quote <b>{amount(offers[1].base)}</b></span>}
              </div>
              {!reviewing && !awarded && (
                <div className={styles.actionAnchor} aria-hidden="true">
                  <span className={styles.boardAction}>{leveled ? "Review award" : "Level bids"} <ArrowRight size={14} /></span>
                  {beat === 1 && <Cue type="level" />}
                </div>
              )}
            </div>
          </div>

          {reviewing && (
            <div className={styles.drawer}>
              <div className={styles.drawerTop}><span><FileText size={17} aria-hidden="true" /> Award review</span><span>RFQ-0148</span></div>
              <div className={styles.drawerBody}>
                <p>SELECTED SUPPLIER</p>
                <h3>Northwind Power</h3>
                <dl>
                  <div><dt>Comparable total</dt><dd>{amount(winningOffer.base)}</dd></div>
                  <div><dt>Delivery</dt><dd>{winningOffer.revisedLead} weeks <Check size={14} aria-label="Meets target" /></dd></div>
                </dl>
                <div className={styles.drawerFoot}>
                  <div className={styles.actionAnchor} aria-hidden="true">
                    <span className={styles.boardAction}>Confirm award <ArrowRight size={14} /></span>
                    <Cue type="award" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {awarded && (
        <div className={styles.receipt}>
          <div className={styles.receiptHead}>
            <span className={styles.seal}><Check size={25} strokeWidth={2.5} aria-hidden="true" /></span>
            <div><span>RFQ-0148</span><h3>Award confirmed</h3></div>
          </div>
          <p><b>Northwind Power</b> <span /> {amount(winningOffer.base)} <span /> {winningOffer.revisedLead} weeks</p>
          <div className={styles.package}>
            <PackageCheck size={19} aria-hidden="true" />
            <span><b>Contract package ready</b><small>Selected bid and comparison attached</small></span>
            <Check size={16} aria-hidden="true" />
          </div>
        </div>
      )}
    </OscarShotFrame>
  );
}

export default function OscarDemo() {
  return (
    <section className={styles.demo} id="oscar-demo" aria-labelledby="oscar-title">
      <header className={styles.hero}>
        <div>
          <p className={styles.kicker}><i /> Product design case study</p>
          <h1 id="oscar-title">Oscar<span>.</span></h1>
        </div>
        <div className={styles.intro}>
          <p>Who has the best bid?</p>
          <span>Follow one sourcing decision from the lowest quote to the contract handoff.</span>
        </div>
      </header>
      <OscarBidShot />
    </section>
  );
}
