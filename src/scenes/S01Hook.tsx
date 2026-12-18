import React from 'react';
import {AbsoluteFill, Interactive, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, Seesaw, sceneTiming, useP} from '../common';

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1);
  const c = t.cues;
  const frame = useCurrentFrame();
  const tilt = Math.sin(frame / 22) * 9;
  const scaleIn = useP(0, 30);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div style={{position: 'absolute', left: 140, top: 120, width: 1060}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: '#8FA8FF', letterSpacing: 4, fontWeight: 600}}>
            DDIA · CHAPTER 1 EXPLAINED
          </div>
        </Reveal>
        <Reveal at={8}>
          <Interactive.Div
            name="Hook title"
            style={{fontFamily: HEAD, fontSize: 138, fontWeight: 700, lineHeight: 1.0, marginTop: 30, letterSpacing: -3}}
          >
            Every data system is a <span style={{color: '#FFB938'}}>trade-off</span>
          </Interactive.Div>
        </Reveal>
        <Reveal at={c.noPerfect}>
          <div style={{fontSize: 56, marginTop: 50, color: '#D9DCE6', lineHeight: 1.25}}>
            No perfect architecture. Only choices that <b style={{color: '#fff'}}>fit</b> a situation better or worse.
          </div>
        </Reveal>
        <Reveal at={c.book}>
          <div style={{marginTop: 44, fontFamily: HEAD, fontSize: 52, fontWeight: 600, color: '#8FA8FF'}}>
            Chapter 1 gives you the vocabulary for those choices.
          </div>
        </Reveal>
      </div>
      <div
        style={{
          position: 'absolute',
          right: 150,
          top: 290,
          transform: `scale(${0.6 + scaleIn * 0.4})`,
          opacity: scaleIn,
        }}
      >
        <Seesaw tilt={tilt} size={560} color="#E9ECF5" />
      </div>
      <Reveal at={c.walk} style={{position: 'absolute', right: 140, bottom: 70, fontFamily: MONO, fontSize: 28, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed.
        <br />
        Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
