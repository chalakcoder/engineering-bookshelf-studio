import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {LogoMark} from '../brand';

/**
 * Hook-first opening card + Instagram cover for each reel.
 * Instagram decides in ~1 s: frame 0 must already say the claim in huge type (no build-in).
 * Wrap a word in *stars* to colour it. Keep each line ≤ 18 characters.
 */
export type Hook = {kicker: string; lines: string[]; sub: string; accent: string};

const RED = '#FF8A80', AMBER = '#FFB938', GREEN = '#5FD39A', BLUE = '#7F9BFF';

export const HOOKS: Record<number, Hook> = {
  1: {kicker: 'OLTP vs OLAP', lines: ['Same database.', '*One query*', 'slows it all.'], sub: 'Why companies split the two', accent: AMBER},
  2: {kicker: 'p50 vs p99', lines: ['Your average', 'latency is', '*lying*.'], sub: 'The tail your users feel', accent: RED},
  3: {kicker: 'DATA MODELS', lines: ['Tables,', 'documents', 'or *graphs*?'], sub: 'Pick the right shape', accent: GREEN},
  4: {kicker: 'LSM-TREE vs B-TREE', lines: ['How your DB', 'actually', '*writes to disk*'], sub: 'Two designs run everything', accent: AMBER},
  5: {kicker: 'SCHEMA EVOLUTION', lines: ['Added one field.', '*Prod crashed.*'], sub: 'Backward vs forward compatibility', accent: RED},
  6: {kicker: 'REPLICATION LAG', lines: ['Posted a comment.', 'Refreshed.', '*Gone.*'], sub: 'Where did it go?', accent: RED},
  7: {kicker: 'SHARDING', lines: ['Add 1 server.', '*9 of 12* keys', 'move.'], sub: 'Why hash mod N is a trap', accent: RED},
  8: {kicker: 'WRITE SKEW', lines: ['2 doctors', 'on call.', 'Then *zero*.'], sub: 'Both checks passed', accent: RED},
  9: {kicker: 'DISTRIBUTED LOCKS', lines: ['Froze 15 s.', 'Woke up', '*still the boss*.'], sub: 'The zombie leader bug', accent: RED},
  10: {kicker: 'LINEARIZABILITY', lines: ['India won.', 'His app says', '*still live*.'], sub: 'Why replicas disagree', accent: AMBER},
  11: {kicker: 'MAPREDUCE', lines: ['100 machines.', '*One total*', 'per city?'], sub: 'How the shuffle works', accent: GREEN},
  12: {kicker: 'STREAM PROCESSING', lines: ['Diwali night.', 'Orders hit', '*zero*.'], sub: "But nobody stopped buying", accent: RED},
  13: {kicker: 'IDEMPOTENCY', lines: ['Pressed Pay', '*twice*.', 'Charged twice?'], sub: 'Who stops the 2nd charge', accent: AMBER},
  14: {kicker: 'FAIR ML', lines: ['Deleted the', 'column.', 'Still *biased*.'], sub: 'How proxies leak bias', accent: RED},
};
export const HOOK_COLORS = {RED, AMBER, GREEN, BLUE};

/** Curiosity-first reels (everyday question first, concept as the answer). Keyed by reel name. */
export const CQ_HOOKS: Record<string, Hook & {chapter: number}> = {
  tatkal: {chapter: 2, kicker: 'IRCTC TATKAL', lines: ['Why does Tatkal', 'struggle at', '*10 am sharp*?'], sub: "It's not just weak servers", accent: AMBER},
  upi: {chapter: 13, kicker: 'UPI PAYMENTS', lines: ['Money debited.', 'Shop says', '*"failed"*.'], sub: 'So where did it go?', accent: RED},
  seat: {chapter: 8, kicker: 'FLIGHT BOOKING', lines: ['1 seat left.', '2 people tap', '*Book*.'], sub: 'Who gets it?', accent: AMBER},
  reply: {chapter: 9, kicker: 'NO REPLY', lines: ['Ignoring you,', 'phone dead,', 'or *bad network*?'], sub: "Servers can't tell either", accent: BLUE},
  gdoc: {chapter: 6, kicker: 'GOOGLE DOCS', lines: ['Two people.', 'Same sentence.', '*Same second*.'], sub: "Why doesn't the doc break?", accent: GREEN},
  gmail: {chapter: 4, kicker: 'EMAIL SEARCH', lines: ['50,000 emails.', 'Found in', '*half a second*.'], sub: 'Does it read every one?', accent: BLUE},
  update: {chapter: 5, kicker: 'FORCED UPDATE', lines: ['"Update now"', 'or the app', "*won't open*."], sub: 'Why not just keep working?', accent: AMBER},
  celeb: {chapter: 7, kicker: 'CELEBRITY POST', lines: ['10 lakh likes', 'in *1 minute*.'], sub: "Why engineers dread this", accent: RED},
  stream: {chapter: 2, kicker: 'LIVE CRICKET', lines: ['Crores press', 'play at once.', '*No crash?*'], sub: 'How live streams survive', accent: AMBER},
  nearby: {chapter: 4, kicker: 'MAPS', lines: ['"Restaurants', 'near me"', '*in 1 second?*'], sub: 'Out of lakhs of places', accent: AMBER},
  sale: {chapter: 0, kicker: 'MIDNIGHT SALE', lines: ['Lakhs press', 'Buy at 12:00.', '*No crash?*'], sub: 'AWS Auto Scaling', accent: AMBER},
  vpc: {chapter: 0, kicker: 'AWS NETWORKING', lines: ['Where do my', 'servers', '*actually live?*'], sub: 'AWS Networking #1', accent: AMBER},
  nat: {chapter: 0, kicker: 'AWS NETWORKING', lines: ['Door locked.', 'Updates still', '*come in?*'], sub: 'AWS Networking #2', accent: AMBER},
  sg: {chapter: 0, kicker: 'AWS NETWORKING', lines: ['Society gate', 'or flat door:', '*who checks?*'], sub: 'AWS Networking #3', accent: AMBER},
  alb: {chapter: 0, kicker: 'AWS NETWORKING', lines: ['Enquiry counter', 'or metro gate?', '*Pick one*'], sub: 'AWS Networking #4', accent: AMBER},
  peer: {chapter: 0, kicker: 'AWS NETWORKING', lines: ['10 VPCs.', '45 roads?', '*Or 1 bus stand*'], sub: 'AWS Networking #5', accent: AMBER},
  endpoint: {chapter: 0, kicker: 'AWS NETWORKING', lines: ['Same building.', 'Why go out', '*on the road?*'], sub: 'AWS Networking #6', accent: AMBER},
  vpn: {chapter: 0, kicker: 'AWS NETWORKING', lines: ['Public highway', 'or your own', '*railway line?*'], sub: 'AWS Networking #7', accent: AMBER},
  dns: {chapter: 0, kicker: 'AWS NETWORKING', lines: ['1 number.', 'Nearest outlet', '*answers. How?*'], sub: 'AWS Networking #8', accent: AMBER},
  fgac: {chapter: 0, kicker: 'AWS GLUE', lines: ['1 Iceberg table.', '3 teams,', '*3 views. How?*'], sub: 'Fine-grained access control', accent: AMBER},
  dinner: {chapter: 10, kicker: 'GROUP CHAT', lines: ['5 friends.', 'No boss.', '*Where\'s dinner?*'], sub: 'Servers solve this every day', accent: AMBER},
  fraud: {chapter: 12, kicker: 'CARD FRAUD', lines: ['2 am. ₹50,000.', 'Bank SMS in', '*2 seconds*.'], sub: 'How did it know?', accent: RED},
  wrapped: {chapter: 11, kicker: 'YEAR IN MUSIC', lines: ['Your whole year', 'of songs, for', '*crores of users*.'], sub: 'How is Wrapped built?', accent: GREEN},
};

const Line: React.FC<{text: string; accent: string; size: number}> = ({text, accent, size}) => (
  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.02, letterSpacing: -2, color: '#fff'}}>
    {text.split(/(\*[^*]+\*)/).map((p, i) =>
      p.startsWith('*') ? (
        <span key={i} style={{color: accent}}>
          {p.slice(1, -1)}
        </span>
      ) : (
        <span key={i}>{p}</span>
      ),
    )}
  </div>
);

/** The card itself (static). Used by the reel opening and by the cover still. */
export const HookCardBody: React.FC<{hook: Hook; chapter: number; cover?: boolean}> = ({hook, chapter, cover}) => {
  const longest = Math.max(...hook.lines.map((l) => l.replace(/\*/g, '').length));
  const size = Math.min(175, Math.floor(870 / (longest * 0.6)));
  return (
    <AbsoluteFill style={{backgroundColor: '#0F121A'}}>
      <AbsoluteFill style={{backgroundImage: `radial-gradient(circle at 50% 42%, ${hook.accent}38 0%, transparent 60%)`}} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 2px, transparent 2px)', backgroundSize: '54px 54px'}} />
      {/* Content stays inside the 3:4 grid crop (y 240–1680) and away from the right-side buttons. */}
      <div style={{position: 'absolute', left: 90, right: 110, top: 280, height: 1150, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 34}}>
        <div style={{alignSelf: 'flex-start', fontFamily: MONO, fontWeight: 600, fontSize: 38, letterSpacing: 3, color: '#0F121A', backgroundColor: hook.accent, borderRadius: 14, padding: '10px 22px'}}>{hook.kicker}</div>
        <div>
          {hook.lines.map((l, i) => (
            <Line key={i} text={l} accent={hook.accent} size={size} />
          ))}
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: 52, color: '#C9CEDB', marginTop: 6}}>{hook.sub}</div>
      </div>
      <div style={{position: 'absolute', left: 90, top: cover ? 1530 : 1470, display: 'flex', alignItems: 'center', gap: 22}}>
        <LogoMark size={70} />
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, letterSpacing: 2, color: '#8C93A8'}}>{chapter ? `DDIA · CHAPTER ${chapter}` : 'THE ENGINEERING BOOKSHELF'}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Opening overlay: fully visible on frame 0, holds ~1.8 s, then zooms away into the reel. */
export const HookIntro: React.FC<{hook: Hook; chapter: number; hold?: number}> = ({hook, chapter, hold = 54}) => {
  const frame = useCurrentFrame();
  if (frame > hold + 12) return null;
  const o = interpolate(frame, [hold, hold + 12], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const s = interpolate(frame, [0, hold, hold + 12], [1, 1.03, 1.12], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity: o, transform: `scale(${s})`}}>
      <HookCardBody hook={hook} chapter={chapter} />
    </AbsoluteFill>
  );
};

/** 1080×1920 cover still: `Reel-Cover-ChN`. */
export const ReelCover: React.FC<{chapter: number; cq?: string}> = ({chapter, cq}) =>
  cq ? <HookCardBody hook={CQ_HOOKS[cq]} chapter={CQ_HOOKS[cq].chapter} cover /> : <HookCardBody hook={HOOKS[chapter]} chapter={chapter} cover />;
