import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, Chip, M, Overlay, S13, SBox, T, Txt, cues} from './kit';

const BASE = [40, 25, 60, 30];
const CHANGES = [
  {row: 1, v: 70},
  {row: 3, v: 55},
  {row: 0, v: 20},
  {row: 2, v: 45},
  {row: 1, v: 35},
  {row: 3, v: 65},
  {row: 0, v: 50},
];

const Sheet: React.FC<{start: number}> = ({start}) => {
  const f = useCurrentFrame();
  const vals = [...BASE];
  let lastRow = -1;
  let lastAt = -999;
  CHANGES.forEach((ch, i) => {
    const at = start + 30 + i * 120;
    if (f >= at) {
      vals[ch.row] = ch.v;
      lastRow = ch.row;
      lastAt = at;
    }
  });
  const sum = vals.reduce((s, v) => s + v, 0);
  const hot = spot(f, lastAt, 0, 30);
  return (
    <svg width={640} height={360}>
      <text x={110} y={36} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
        A
      </text>
      {vals.map((v, i) => (
        <g key={i}>
          <text x={10} y={92 + i * 60} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
            {i + 1}
          </text>
          <rect x={45} y={52 + i * 60} width={150} height={56} fill={i === lastRow ? `rgba(35,80,216,${0.1 + hot * 0.3})` : '#fff'} stroke={i === lastRow ? C.blue : C.line} strokeWidth={i === lastRow ? 4 : 3} />
          <text x={180} y={92 + i * 60} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={32} fill={C.ink}>
            {v}
          </text>
        </g>
      ))}
      <text x={10} y={332} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
        Σ
      </text>
      <rect x={45} y={292} width={150} height={56} fill={C.goodSoft} stroke={C.good} strokeWidth={3 + hot * 4} />
      <text x={180} y={332} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={32} fill={C.good}>
        {sum}
      </text>
      {/* chart */}
      <line x1={250} y1={340} x2={620} y2={340} stroke={C.ink} strokeWidth={3} />
      {vals.map((v, i) => (
        <rect key={i} x={270 + i * 88} y={340 - v * 4} width={64} height={v * 4} rx={8} fill={i === lastRow ? C.blue : '#A9B8EE'} />
      ))}
    </svg>
  );
};

export const S07Subscribe: React.FC = () => {
  const c = cues(7);
  const f = useCurrentFrame();
  const down = f >= c.down;
  const sub = f >= c.sub;
  // ping-pong: request → response every 70 frames
  const cyc = 70;
  const ph = f >= c.ask ? ((f - c.ask) % cyc) / cyc : -1;
  const pingX = ph < 0.5 ? 1240 + (1460 - 1240) * (ph * 2) : 1460 - (1460 - 1240) * ((ph - 0.5) * 2);
  const pingFail = down;
  const failK = Math.min(1, (f - c.down) / 25);
  const rate = sub ? (88 + 0.1 * (Math.floor((f - c.sub) / 60) % 5)).toFixed(1) : '88.0';
  const rateTick = sub ? spot(f, c.sub + Math.floor((f - c.sub) / 60) * 60, 0, 20) : 0;
  const orders = sub ? Math.floor((f - c.sub) / 45) : 0;
  return (
    <S13 n={7} kicker="Designing around dataflow" title="Subscribe, don't ask">
      <Box x={120} y={290} w={700} h={510} at={0} hot={c.sheet} next={c.fx} color={C.good} seed={0}>
        <T color={C.good}>A spreadsheet</T>
        <div style={{marginTop: 6}}>
          <Sheet start={0} />
        </div>
        <B style={{marginTop: 4, opacity: prog(f, c.goal)}}>
          <b>Goal:</b> data that updates itself
        </B>
      </Box>
      <Box x={120} y={830} w={700} h={160} at={c.fast} hot={c.fast} color={C.ink} bg={C.ink} seed={1}>
        <T color="#fff">Fastest network call?</T>
        <B color="#C8CCD8" style={{marginTop: 6}}>
          the one you never make
        </B>
      </Box>
      <Box x={900} y={290} w={900} h={290} at={c.fx} hot={c.ask} next={c.sub} color={down ? C.bad : C.ink} seed={2}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <T color={down ? C.bad : C.ink}>Ask every time</T>
          <M>order: $20 → ₹ ?</M>
        </div>
      </Box>
      <Box x={900} y={610} w={900} h={290} at={c.sub} hot={c.sub} color={C.good} seed={3}>
        <T color={C.good}>Subscribe ahead</T>
      </Box>
      <Overlay>
        {f >= c.fx && (
          <g opacity={prog(f, c.fx + 5) * (f > c.sub + 15 ? 0.6 : 1)}>
            <SBox x={940} y={400} w={300} h={120} label="Purchase" size={34} color={down ? C.bad : C.ink} hot={c.ask} />
            <SBox x={1460} y={400} w={300} h={120} label={down ? 'Rate: DOWN' : 'Rate svc'} size={34} color={down ? C.bad : C.blue} fill={down ? C.badSoft : '#fff'} hot={c.down} />
            <line x1={1240} y1={460} x2={1460} y2={460} stroke={C.line} strokeWidth={5} strokeDasharray="10 10" />
            {ph >= 0 && !pingFail && <Chip x={pingX} y={460} label="?" color={ph < 0.5 ? C.ink : C.blue} r={22} />}
            {pingFail && (
              <g>
                <Chip x={1240 + 110 * failK} y={460} label="?" color={C.ink} r={22} op={failK < 1 ? 1 : 0.4} />
                {failK >= 1 && (
                  <Txt x={1350} y={470} anchor="middle" size={44} font={HEAD} weight={700} color={C.bad}>
                    ✗
                  </Txt>
                )}
                <Txt x={1090} y={562} anchor="middle" color={C.bad} op={prog(f, c.down + 20)}>
                  ✗ order failed
                </Txt>
              </g>
            )}
            {!down && f >= c.ask && (
              <Txt x={1350} y={562} anchor="middle" color={C.muted}>
                one network call per order
              </Txt>
            )}
          </g>
        )}
        {sub && (
          <g opacity={prog(f, c.sub + 5)}>
            <SBox x={1460} y={720} w={300} h={120} label="rate updates" size={32} color={C.blue} />
            {[0, 1, 2].map((k) => {
              const d = ((f - c.sub) / 60 + k / 3) % 1;
              return <circle key={k} cx={1455 - d * 120} cy={780} r={10} fill={C.blue} />;
            })}
            <line x1={1335} y1={780} x2={1455} y2={780} stroke={C.blue} strokeWidth={5} />
            <rect x={940} y={700} width={390} height={160} rx={16} fill="#fff" stroke={C.good} strokeWidth={4} />
            <Txt x={960} y={745} color={C.good}>
              PURCHASE · local
            </Txt>
            <rect x={960} y={765} width={350} height={70} rx={12} fill={C.goodSoft} stroke={C.good} strokeWidth={2 + rateTick * 4} />
            <Txt x={980} y={812} size={34} color={C.ink}>
              USD→INR {rate}
            </Txt>
            <Txt x={1610} y={878} anchor="middle" color={C.good}>
              ✓ {orders} orders, 0 calls
            </Txt>
          </g>
        )}
      </Overlay>
    </S13>
  );
};
