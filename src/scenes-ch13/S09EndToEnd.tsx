import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Box, Chip, M, Overlay, Phone, S13, T, Txt, cues} from './kit';

const GATE = 1290;

/** Two copies of the same payment travelling through one layer. `blocks` = this layer catches the duplicate. */
const Band: React.FC<{y: number; h: number; at: number; blocks: boolean}> = ({y, h, at, blocks}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const cyc = 170;
  const t = (f - at) % cyc;
  const first = f - at < cyc;
  const cy = y + h / 2;
  const pos = (start: number) => 1040 + Math.max(0, Math.min(1, (t - start) / 60)) * (1420 - 1040);
  const x1 = pos(0);
  let x2 = pos(30);
  const blocked = blocks && x2 >= GATE - 30;
  if (blocked) x2 = GATE - 30;
  const done = t > 95;
  const showResult = !first || done;
  return (
    <g>
      {t < 100 && <Chip x={x1} y={cy} label="#1" color={C.blue} r={28} />}
      {t < 120 && <Chip x={x2} y={cy} label="#2" color={blocked ? C.bad : C.amber} r={28} />}
      {blocked && t >= 60 && t < 120 && (
        <Txt x={GATE - 30} y={cy - 40} anchor="middle" size={40} font={HEAD} weight={700} color={C.bad}>
          ✗
        </Txt>
      )}
      {showResult && (
        <g opacity={first ? prog(f, at + 95) : 1}>
          <Txt x={1780} y={cy + 12} anchor="end" size={36} color={blocks ? C.good : C.bad}>
            {blocks ? '✓ charged once' : '✗ charged twice'}
          </Txt>
        </g>
      )}
    </g>
  );
};

export const S09EndToEnd: React.FC = () => {
  const c = cues(9);
  const f = useCurrentFrame();
  const taps = [30, 120];
  const tap = Math.max(...taps.map((t) => spot(f, t, 0, 25)));
  const layers = [
    {t: 'TCP', s: 'one connection only', y: 300, h: 150, at: c.tcp, blocks: false},
    {t: 'DB transaction', s: 'retry = new transaction', y: 470, h: 150, at: c.txn, blocks: false},
    {t: 'Request ID', s: 'UNIQUE(request_id)', y: 640, h: 170, at: c.id, blocks: true},
  ];
  return (
    <S13 n={9} kicker="Aiming for correctness" title="The end-to-end argument">
      <Overlay>
        <Phone x={140} y={300} w={330} h={640} stroke={C.ink}>
          <text x={165} y={100} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill={C.muted}>
            UPI · to shop
          </text>
          <text x={165} y={210} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={72} fill={C.ink}>
            ₹1,100
          </text>
          <g transform={`translate(165 330) scale(${1 - tap * 0.08})`}>
            <rect x={-120} y={-45} width={240} height={90} rx={45} fill={C.blue} opacity={1 - tap * 0.3} />
            <text x={0} y={14} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={44} fill="#fff">
              Pay
            </text>
          </g>
          {f >= 60 && f < c.id && (
            <text x={165} y={440} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={prog(f, 60)}>
              no reply…
            </text>
          )}
          {f >= 120 && f < c.id && (
            <text x={165} y={490} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.amber} opacity={prog(f, 120)}>
              tapped again
            </text>
          )}
          {f >= c.id && (
            <g opacity={prog(f, c.id)}>
              <rect x={30} y={420} width={270} height={110} rx={14} fill={C.goodSoft} stroke={C.good} strokeWidth={3 + spot(f, c.id, 0) * 4} />
              <text x={165} y={462} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good}>
                request id
              </text>
              <text x={165} y={508} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={34} fill={C.ink}>
                7f3a-91c2
              </text>
            </g>
          )}
        </Phone>
      </Overlay>
      {layers.map((l, i) => (
        <Box key={l.t} x={560} y={l.y} w={1240} h={l.h} at={c.who + i * 10} hot={l.at} next={layers[i + 1]?.at ?? c.e2e} color={l.blocks ? C.good : f >= l.at ? C.bad : C.muted} seed={i}>
          <T color={l.blocks ? C.good : C.ink}>{l.t}</T>
          <M style={{marginTop: 6}}>{l.s}</M>
        </Box>
      ))}
      <Overlay>
        {f >= c.who &&
          layers.map((l) => (
            <g key={l.t} opacity={prog(f, c.who + 10)}>
              <line x1={GATE} y1={l.y + 18} x2={GATE} y2={l.y + l.h - 18} stroke={C.line} strokeWidth={6} strokeDasharray="10 8" />
              {f < l.at && (
                <Txt x={1700} y={l.y + l.h / 2 + 14} anchor="middle" size={44} font={HEAD} weight={700} color={C.muted}>
                  ?
                </Txt>
              )}
            </g>
          ))}
        {layers.map((l) => (
          <Band key={l.t} y={l.y} h={l.h} at={l.at} blocks={l.blocks} />
        ))}
      </Overlay>
      <Box x={560} y={840} w={1240} h={150} at={c.e2e} hot={c.e2e} color={C.ink} bg={C.ink} seed={4}>
        <T color="#fff">Some guarantees live only at the ends</T>
        <M color="#C8CCD8" style={{marginTop: 6}}>dedup · integrity checks · encryption</M>
      </Box>
    </S13>
  );
};
