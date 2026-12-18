import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, drift, prog, spot} from '../common';
import {Mono, S7, cues, glow, loop} from './kit';

type Pt = [number, number];
const along = (pts: Pt[], t: number): Pt => {
  const segs = pts.length - 1;
  const s = Math.min(segs - 1, Math.floor(t * segs));
  const u = t * segs - s;
  return [pts[s][0] + (pts[s + 1][0] - pts[s][0]) * u, pts[s][1] + (pts[s + 1][1] - pts[s][1]) * u];
};

const NODE_XS = [30, 185, 340];
const NODE_Y = 300;

const Mode: React.FC<{at: number; dimAt?: number; title: string; client: string; router?: boolean; path: Pt[]; note: string}> = ({at, dimAt, title, client, router, path, note}) => {
  const frame = useCurrentFrame();
  const t = loop(frame, 60);
  const [px, py] = along(path, t);
  const box = (x: number, y: number, w: number, label: string, bg: string, key: string) => (
    <g key={key}>
      <rect x={x} y={y} width={w} height={64} rx={14} fill={bg} />
      <text x={x + w / 2} y={y + 43} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
        {label}
      </text>
    </g>
  );
  return (
    <Reveal at={at} style={{opacity: dimAt !== undefined && frame > dimAt ? 0.5 : 1}}>
      <Card style={{width: 520, height: 430, boxSizing: 'border-box', position: 'relative', ...glow(spot(frame, at), C.blue)}}>
        <div style={{position: 'absolute', left: 26, top: 18}}>
          <Mono color={C.blue}>{title}</Mono>
        </div>
        <svg width={520} height={430} style={{position: 'absolute', left: 0, top: 0}}>
          <polyline points={path.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.line} strokeWidth={6} strokeDasharray="12 8" />
          {box(130, 70, 260, client, C.ink, 'client')}
          {router ? box(130, 185, 260, 'router', C.amber, 'router') : null}
          {NODE_XS.map((x, i) => box(x, NODE_Y, 150, `N${i}`, i === 2 ? C.good : '#9AA0B4', `n${i}`))}
          <circle cx={px} cy={py} r={13} fill={C.blue} opacity={prog(frame, at + 20)} />
        </svg>
        <div style={{position: 'absolute', left: 26, right: 20, top: 378, fontFamily: MONO, fontSize: 30, color: C.muted}}>{note}</div>
      </Card>
    </Reveal>
  );
};

export const S10Routing: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const notify = prog(frame, c.notify, 20);
  return (
    <S7 n={10} kicker="Request routing" title="Which node has my key?">
      <div style={{position: 'absolute', left: 120, top: 290, display: 'flex', gap: 60}}>
        <Mode at={c.any} dimAt={c.tier} title="1 · ANY NODE" client="client" path={[[260, 134], [105, 300], [105, 364], [415, 364]]} note="it forwards to the owner" />
        <Mode at={c.tier} dimAt={c.smart} title="2 · ROUTING TIER" client="client" router path={[[260, 134], [260, 185], [260, 249], [415, 300]]} note="knows the shard map" />
        <Mode at={c.smart} dimAt={c.zk} title="3 · SMART CLIENT" client="smart client" path={[[260, 134], [415, 300]]} note="goes straight to owner" />
      </div>
      <Reveal at={c.zk} style={{position: 'absolute', left: 120, top: 760}}>
        <Card style={{width: 1680, height: 220, boxSizing: 'border-box', padding: 24, display: 'flex', alignItems: 'center', gap: 36, ...glow(spot(frame, c.zk), C.good)}}>
          <div style={{width: 330, height: 160, borderRadius: 20, backgroundColor: C.ink, color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 24px', boxSizing: 'border-box', flexShrink: 0}}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34}}>ZooKeeper</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34}}>/ etcd</div>
            <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', marginTop: 6}}>consensus</div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
            {['shard 0 → N1', 'shard 1 → N2', 'shard 2 → N0'].map((m, i) => (
              <div key={m} style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, opacity: prog(frame, c.zk + 30 + i * 15), color: i === 0 && notify > 0.5 ? C.good : C.ink}}>
                {i === 0 && notify > 0.5 ? 'shard 0 → N3 ✓' : m}
              </div>
            ))}
          </div>
          <div style={{position: 'relative', width: 300, height: 160}}>
            {[0, 1].map((k) => (
              <div key={k} style={{position: 'absolute', left: loop(frame, 45, k * 0.5) * 270, top: 40 + k * 60, width: 22, height: 22, borderRadius: 11, backgroundColor: C.good, opacity: notify}} />
            ))}
            <div style={{position: 'absolute', left: 0, right: 0, top: 50, borderTop: `4px dashed ${C.line}`}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, borderTop: `4px dashed ${C.line}`}} />
            <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontSize: 30, color: C.good, opacity: notify}}>notify</div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
            {['routers', 'smart clients'].map((t, i) => (
              <div key={t} style={{padding: '10px 22px', borderRadius: 14, border: `4px solid ${C.blue}`, backgroundColor: C.blueSoft, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.blue, transform: `translateY(${drift(frame, i, 3)}px)`, ...glow(spot(frame, c.notify + 10 + i * 10, 0.3), C.good)}}>
                {t}
              </div>
            ))}
          </div>
        </Card>
      </Reveal>
    </S7>
  );
};
