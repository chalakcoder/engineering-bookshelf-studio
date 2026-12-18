import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, Scene, sceneTiming, useP} from '../common';

const Cpu: React.FC<{x: number; y: number; color?: string}> = ({x, y, color = C.blue}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={90} height={90} rx={14} fill={color} />
    <rect x={25} y={25} width={40} height={40} rx={6} fill="#fff" opacity={0.85} />
  </g>
);
const Disk: React.FC<{x: number; y: number; op?: number}> = ({x, y, op = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <rect y={10} width={90} height={60} fill={C.amber} />
    <ellipse cx={45} cy={70} rx={45} ry={10} fill={C.amber} />
    <ellipse cx={45} cy={10} rx={45} ry={10} fill={C.amberSoft} stroke={C.amber} strokeWidth={4} />
  </g>
);

export const S08StorageCompute: React.FC = () => {
  const c = sceneTiming(8).cues;
  const frame = useCurrentFrame();
  const dies = useP(c.dies, 14);
  const splitP = useP(c.split, 20);
  const s3 = useP(c.s3, 20);
  const kill = useP(c.kill, 14);
  const replace = useP(c.kill + 40, 20);
  const net = frame >= c.net;
  const dot = ((frame - c.net) % 40) / 40;
  return (
    <Scene n={8} kicker="Cloud-native design" title="Split storage from compute">
      {/* Traditional */}
      <Reveal at={c.coupled} style={{position: 'absolute', left: 120, top: 320}}>
        <Card style={{width: 780, height: 640, padding: 34}}>
          <div style={{fontFamily: HEAD, fontSize: 52, fontWeight: 700}}>Traditional</div>
          <div style={{fontSize: 38, color: C.muted}}>each server = CPU + its own disk</div>
          <svg width={710} height={420} style={{marginTop: 20}}>
            {[0, 1, 2].map((i) => {
              const dead = i === 1;
              return (
                <g key={i} transform={`translate(${20 + i * 235} 20)`}>
                  <rect width={190} height={300} rx={22} fill={dead ? `rgba(210,63,54,${dies * 0.15})` : '#F0EEE7'} stroke={dead && dies > 0.5 ? C.bad : C.line} strokeWidth={4} />
                  <Cpu x={50} y={30} color={dead && dies > 0.5 ? C.muted : C.blue} />
                  <Disk x={50} y={170} op={dead ? 1 - dies : 1} />
                  {dead ? (
                    <text x={95} y={380} textAnchor="middle" fontFamily={HEAD} fontSize={40} fontWeight={700} fill={C.bad} opacity={dies}>
                      ✗ data lost
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </Card>
      </Reveal>

      {/* Cloud native */}
      <div style={{position: 'absolute', left: 960, top: 320, opacity: splitP, transform: `translateX(${(1 - splitP) * 50}px)`}}>
        <Card style={{width: 840, height: 640, padding: 34, borderColor: C.blue}}>
          <div style={{fontFamily: HEAD, fontSize: 52, fontWeight: 700, color: C.blue}}>Cloud-native</div>
          <div style={{fontSize: 38, color: C.muted}}>disposable compute · shared storage</div>
          <svg width={770} height={440} style={{marginTop: 20}}>
            {[0, 1, 2].map((i) => {
              const victim = i === 2;
              const x = 70 + i * 240;
              const op = victim ? 1 - kill : 1;
              return (
                <g key={i}>
                  <line x1={x + 45} y1={110} x2={x + 45} y2={270} stroke={C.blue} strokeWidth={5} strokeDasharray="10 8" opacity={s3 * op} />
                  <g opacity={op}>
                    <Cpu x={x} y={20} />
                  </g>
                  {net && !victim ? <circle cx={x + 45} cy={270 - dot * 160} r={10} fill={C.amber} /> : null}
                </g>
              );
            })}
            <g opacity={replace} transform={`translate(${70 + 2 * 240} ${interpolate(replace, [0, 1], [-60, 0])})`}>
              <Cpu x={0} y={20} color={C.good} />
              <line x1={45} y1={110} x2={45} y2={270} stroke={C.good} strokeWidth={5} strokeDasharray="10 8" />
              {net ? <circle cx={45} cy={270 - dot * 160} r={10} fill={C.amber} /> : null}
            </g>
            <text x={70 + 2 * 240 + 45} y={160} textAnchor="middle" fontFamily={HEAD} fontSize={36} fontWeight={700} fill={C.bad} opacity={kill * (1 - replace)}>
              ✗ killed
            </text>
            <g opacity={s3}>
              <rect x={20} y={270} width={730} height={130} rx={26} fill={C.amberSoft} stroke={C.amber} strokeWidth={5} />
              <text x={385} y={348} textAnchor="middle" fontFamily={HEAD} fontSize={46} fontWeight={700} fill={C.ink}>
                Object storage (e.g. S3)
              </text>
            </g>
          </svg>
        </Card>
      </div>
      <Reveal at={c.net} style={{position: 'absolute', right: 120, top: 262}}>
        <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 600, color: C.amber, backgroundColor: C.amberSoft, padding: '8px 20px', borderRadius: 12}}>
          trade-off: cold reads cross the network
        </span>
      </Reveal>
    </Scene>
  );
};
