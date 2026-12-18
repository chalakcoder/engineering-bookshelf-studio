// ---------- Cover / opening card ----------
const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{fontFamily: HEAD, ...(inReel ? {} : GRID_BG)}}>
    {inReel ? null : (
      <>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
        <SeriesPill />
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <div style={{display: 'inline-block', backgroundColor: OR, border: `2px solid ${INK}`, boxShadow: `4px 4px 0 ${INK}`, borderRadius: 10, padding: '8px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 34, color: W, letterSpacing: 2}}>{COVER.kicker}</div>
      <div style={{fontWeight: 700, fontSize: 96, lineHeight: 1.08, letterSpacing: -2, color: INK, marginTop: 30}}>
        <div>{COVER.l1}</div>
        <div style={{color: CR}}>{COVER.l2}</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: TE, marginTop: 18}}>{COVER.sub}</div>
      <div style={{marginTop: 56}}>
        <div style={{...card(), width: 880, height: 420, position: 'relative', overflow: 'hidden'}}>
          <CoverVisual />
        </div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1500, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: INK}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Spark notebook theme. */
export const ReelCqNAMEXCover: React.FC = () => <CoverBody />;
