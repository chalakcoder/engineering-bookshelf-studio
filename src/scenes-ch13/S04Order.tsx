import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog, spot} from '../common';
import {pulse, B, Box, Chip, M, Overlay, Phone, S13, SBox, T, Txt, cues} from './kit';

/** Position along a polyline at fraction k (0..1). */
const onPath = (pts: number[][], k: number) => {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = lens.reduce((s, l) => s + l, 0);
  let d = Math.max(0, Math.min(1, k)) * tot;
  let i = 0;
  while (i < lens.length - 1 && d > lens[i]) {
    d -= lens[i];
    i++;
  }
  const t = lens[i] ? d / lens[i] : 0;
  return {x: pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, y: pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t};
};

export const S04Order: React.FC = () => {
  const c = cues(4);
  const f = useCurrentFrame();
  const limits = [
    {t: 'Sharded log', s: 'between shards: ?'},
    {t: 'Multi-region', s: 'per-region leaders'},
    {t: 'Microservices', s: 'state per service'},
    {t: 'Offline phones', s: 'act while offline'},
  ];
  // unfriend story timings
  const uStart = c.unfriend + 40;
  const rStart = c.unfriend + 110;
  const upper = [
    [320, 690],
    [815, 600],
  ];
  const lower = [
    [320, 730],
    [815, 860],
    [1160, 860],
    [1255, 760],
  ];
  const toPhone = [
    [1520, 730],
    [1600, 730],
  ];
  // unfriend: crawls, stalls around c.late, arrives after the notification went out
  const uK = f < c.late ? ((f - uStart) / (c.late - uStart)) * 0.45 : 0.45 + Math.max(0, (f - (c.oops + 20)) / 50) * 0.55;
  const uPos = onPath(upper, uK);
  const rK = (f - rStart) / (c.late + 40 - rStart);
  const rPos = onPath(lower, rK);
  const nK = (f - (c.oops - 30)) / 30;
  const nPos = onPath(toPhone, nK);
  const notified = f >= c.oops;
  const s = spot(f, c.oops, 0.3);
  return (
    <S13 n={4} kicker="Limits of total order" title="When one order isn't enough">
      {limits.map((x, i) => (
        <Box key={x.t} x={120 + i * 425} y={290} w={405} h={170} at={c.limit + i * 60} hot={c.limit + i * 60} next={c.unfriend} color={C.amber} seed={i}>
          <T color={C.amber}>{x.t}</T>
          <M style={{marginTop: 10}}>{x.s}</M>
        </Box>
      ))}
      <Overlay>
        <g opacity={prog(f, c.unfriend - 10)}>
          <line x1={upper[0][0]} y1={upper[0][1]} x2={upper[1][0]} y2={upper[1][1]} stroke={C.blue} strokeWidth={5} strokeDasharray="12 10" />
          <polyline points={lower.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.amber} strokeWidth={5} strokeDasharray="12 10" />
          <line x1={1160} y1={600} x2={1255} y2={700} stroke={C.blue} strokeWidth={5} strokeDasharray="12 10" />
          <line x1={1520} y1={730} x2={1600} y2={730} stroke={C.bad} strokeWidth={5} strokeDasharray="12 10" />
          <SBox x={120} y={640} w={200} h={140} label="YOU" size={36} color={C.ink} hot={c.unfriend} />
          <Txt x={350} y={605} color={C.blue}>
            1 · unfriend ex
          </Txt>
          <Txt x={350} y={845} color={C.amber}>
            2 · post a rant
          </Txt>
          <SBox x={815} y={540} w={345} h={120} label="Friends svc" size={34} color={C.blue} hot={c.oops + 70} />
          <SBox x={815} y={800} w={345} h={120} label="Message svc" size={34} color={C.amber} hot={c.late} />
          <SBox x={1255} y={660} w={265} h={140} label="Notifier" size={34} color={notified ? C.bad : C.ink} hot={c.oops - 40} />
          <Txt x={1710} y={545} anchor="middle" color={C.muted}>
            EX&apos;S PHONE
          </Txt>
          <g transform={`scale(${1}) translate(0 0)`}>
            <Phone x={1600} y={565} w={220} h={380} stroke={notified ? C.bad : C.ink}>
              {notified && (
                <g opacity={prog(f, c.oops, 10)} transform={`translate(110 190) scale(${1 + s * 0.12}) translate(-110 -190)`}>
                  <rect x={22} y={130} width={176} height={130} rx={14} fill={C.badSoft} stroke={C.bad} strokeWidth={4} />
                  <text x={110} y={182} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill={C.bad}>
                    New post
                  </text>
                  <text x={110} y={232} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill={C.bad}>
                    the rant!
                  </text>
                </g>
              )}
            </Phone>
          </g>
          {f >= uStart && uK < 1 && <Chip x={uPos.x} y={uPos.y} label="1" color={C.blue} r={26} />}
          {f >= c.late && f < c.oops + 20 && (
            <Txt x={uPos.x} y={uPos.y - 44} anchor="middle" color={C.blue} op={0.6 + 0.4 * pulse(f, 8)}>
              delayed…
            </Txt>
          )}
          {f >= c.oops + 70 && (
            <Txt x={987} y={710} anchor="middle" color={C.bad} op={prog(f, c.oops + 70)}>
              too late
            </Txt>
          )}
          {f >= rStart && rK < 1 && <Chip x={rPos.x} y={rPos.y} label="2" color={C.amber} r={26} />}
          {nK > 0 && nK < 1 && <Chip x={nPos.x} y={nPos.y} label="!" color={C.bad} r={22} />}
        </g>
      </Overlay>
      <Box x={120} y={860} w={600} h={130} at={c.open} hot={c.open} color={C.amber} bg={C.amberSoft} seed={5}>
        <T color={C.amber}>Causality</T>
        <B style={{marginTop: 4}}>still an open problem</B>
      </Box>
    </S13>
  );
};
