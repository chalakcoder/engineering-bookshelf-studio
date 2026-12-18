import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {B, Box, Chip, M, S14, T, cues, pulse} from './kit';

export const S05Account: React.FC = () => {
  const c = cues(5);
  const f = useCurrentFrame();
  const wrongIdx = [3, 11, 29, 30, 37];
  const youIdx = 29;
  return (
    <S14 n={5} kicker="Responsibility" title="Who answers for the algorithm?">
      {/* classic credit score */}
      <Box x={120} y={290} w={820} h={290} at={0} next={c.ml} color={C.blue} seed={0}>
        <M color={C.blue}>CREDIT SCORE (e.g. CIBIL)</M>
        <T style={{marginTop: 6}}>How did <span style={{color: C.blue}}>you</span> repay?</T>
        <div style={{display: 'flex', gap: 14, marginTop: 26, alignItems: 'center'}}>
          {Array.from({length: 9}).map((_, i) => {
            const at = 40 + i * 9;
            return (
              <div key={i} style={{width: 66, height: 66, borderRadius: 14, border: `4px solid ${C.good}`, backgroundColor: C.goodSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.good, opacity: prog(f, at, 10), transform: `translateY(${drift(f, i, 3)}px)`}}>
                ✓
              </div>
            );
          })}
        </div>
        <B color={C.muted} style={{marginTop: 14}}>your own history · errors can be fixed</B>
      </Box>

      {/* ML score */}
      <Box x={980} y={290} w={820} h={290} at={c.ml} next={c.avg} color={C.amber} seed={1} style={{padding: '18px 24px 0'}}>
        <M color={C.amber}>ML PREDICTIVE SCORE</M>
        <T style={{marginTop: 6}}>How did people <span style={{color: C.amber}}>like you</span> repay?</T>
        <svg width={770} height={170} viewBox="0 0 770 170">
          <ellipse cx={200} cy={85} rx={180} ry={72} fill={C.amberSoft} stroke={C.amber} strokeWidth={4} strokeDasharray="12 10" opacity={prog(f, c.ml + 30)} />
          {Array.from({length: 10}).map((_, i) => {
            const ang = (i / 10) * Math.PI * 2 + f / 90;
            const bad = i % 3 !== 0;
            return <circle key={i} cx={200 + 130 * Math.cos(ang)} cy={85 + 46 * Math.sin(ang)} r={14} fill={bad ? C.bad : C.good} opacity={prog(f, c.ml + 30 + i * 4, 10)} />;
          })}
          <circle cx={200} cy={85} r={22} fill={C.ink} />
          <text x={200} y={95} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
            •
          </text>
          <text x={420} y={70} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink} opacity={prog(f, c.ml + 70)}>
            same pincode
          </text>
          <text x={420} y={112} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={prog(f, c.ml + 110)}>
            = stereotyping
          </text>
        </svg>
      </Box>

      {/* right on average, wrong for you */}
      <Box x={120} y={620} w={1000} h={360} at={c.avg} color={f >= c.wrong ? C.bad : C.ink} seed={2}>
        <M>RIGHT ON AVERAGE · WRONG FOR INDIVIDUALS</M>
        <svg width={950} height={260} viewBox="0 0 950 260">
          {Array.from({length: 40}).map((_, i) => {
            const col = i % 10;
            const row = Math.floor(i / 10);
            const x = 40 + col * 66;
            const y = 40 + row * 58;
            const isWrong = wrongIdx.includes(i);
            const isYou = i === youIdx;
            const p = prog(f, c.avg + 10 + i * 1.5, 10);
            const w = isWrong && f >= c.avg + 90;
            const ys = isYou && f >= c.wrong ? spot(f, c.wrong, 0.4) : 0;
            return (
              <g key={i} opacity={p}>
                {isYou && f >= c.wrong && <circle cx={x} cy={y} r={30 + 6 * pulse(f, 8)} fill="none" stroke={C.bad} strokeWidth={4 + ys * 4} />}
                <circle cx={x} cy={y} r={18} fill={w ? C.badSoft : C.goodSoft} stroke={w ? C.bad : C.good} strokeWidth={4} />
              </g>
            );
          })}
          {f >= c.wrong && (
            <g opacity={prog(f, c.wrong + 10)}>
              <line x1={40 + 9 * 66 + 34} y1={156} x2={720} y2={140} stroke={C.bad} strokeWidth={4} strokeDasharray="10 8" />
              <text x={730} y={120} fontFamily={HEAD} fontWeight={700} fontSize={44} fill={C.bad}>
                you
              </text>
              <text x={730} y={168} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad}>
                wrong bucket,
              </text>
              <text x={730} y={206} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad}>
                no way out
              </text>
            </g>
          )}
          <text x={730} y={60} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good} opacity={prog(f, c.avg + 60)}>
            ~90% right
          </text>
        </svg>
      </Box>

      {/* no hiding */}
      <Box x={1160} y={620} w={640} h={360} at={c.hide} color={C.ink} seed={3} style={{textAlign: 'center'}}>
        <div style={{position: 'relative', display: 'inline-block', marginTop: 10}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42, color: C.muted, border: `4px solid ${C.line}`, borderRadius: 20, padding: '10px 22px', whiteSpace: 'nowrap'}}>“The algorithm did it”</div>
          <div style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 8, borderRadius: 4, backgroundColor: C.bad, transform: `rotate(-2deg) scaleX(${prog(f, c.hide + 30, 18)})`, transformOrigin: 'left center'}} />
        </div>
        <B style={{marginTop: 18, fontWeight: 700, opacity: prog(f, c.hide + 50)}}>a human must answer</B>
        <div style={{display: 'flex', gap: 14, justifyContent: 'center', marginTop: 34}}>
          <Chip at={c.appeal} color={C.blue}>Explain</Chip>
          <Chip at={c.appeal + 25} color={C.amber}>Appeal</Chip>
          <Chip at={c.appeal + 50} color={C.good}>Fix</Chip>
        </div>
      </Box>
    </S14>
  );
};
