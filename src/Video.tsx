import React from 'react';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {TIMINGS} from './common';
import {SCENES} from './scenes';
import {SCENES_CH2} from './scenes-ch2';
import {SCENES_CH3} from './scenes-ch3';
import {SCENES_CH4} from './scenes-ch4';
import {SCENES_CH5} from './scenes-ch5';
import {SCENES_CH6} from './scenes-ch6';
import {SCENES_CH7} from './scenes-ch7';
import {SCENES_CH8} from './scenes-ch8';
import {SCENES_CH9} from './scenes-ch9';
import {SCENES_CH10} from './scenes-ch10';
import {SCENES_CH11} from './scenes-ch11';
import {SCENES_CH12} from './scenes-ch12';
import {SCENES_CH13} from './scenes-ch13';
import {SCENES_CH14} from './scenes-ch14';
import {SCENES_CH601} from './scenes-ch601';
import {SCENES_CH602} from './scenes-ch602';
import {SCENES_CH603} from './scenes-ch603';
import {SCENES_CH604} from './scenes-ch604';
import {SCENES_CH401} from './scenes-ch401';
import {SCENES_CH402} from './scenes-ch402';
import {SCENES_CH403} from './scenes-ch403';
import {SCENES_CH404} from './scenes-ch404';
import {END_FRAMES, EndScreen, IntroSting, STING_FRAMES} from './brand';

export const TRANSITION = 15;

type Part = {id: string; component: React.FC; frames: number};

const EndCh1: React.FC = () => <EndScreen />;
const EndCh2: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 3" nextTitle="Data models & query languages" />;
const EndCh3: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 4" nextTitle="Storage & retrieval" />;
const EndCh4: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 5" nextTitle="Encoding & evolution" />;
const EndCh5: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 6" nextTitle="Replication" />;
const EndCh6: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 7" nextTitle="Sharding" />;
const EndCh7: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 8" nextTitle="Transactions" />;
const EndCh8: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 9" nextTitle="The trouble with distributed systems" />;
const EndCh9: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 10" nextTitle="Consistency & consensus" />;
const EndCh10: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 11" nextTitle="Batch processing" />;
const EndCh11: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 12" nextTitle="Stream processing" />;
const EndCh12: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 13" nextTitle="A philosophy of streaming systems" />;
const EndCh13: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 14" nextTitle="Doing the right thing" />;
const EndCh601: React.FC = () => <EndScreen nextLabel="UP NEXT · CH 6 · PART 2" nextTitle="Replication lag & its anomalies" />;
const EndCh602: React.FC = () => <EndScreen nextLabel="UP NEXT · CH 6 · PART 3" nextTitle="Multi-leader replication" />;
const EndCh603: React.FC = () => <EndScreen nextLabel="UP NEXT · CH 6 · PART 4" nextTitle="Leaderless replication & quorums" />;
const EndCh604: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 7" nextTitle="Sharding" />;
const EndCh401: React.FC = () => <EndScreen nextLabel="UP NEXT · CH 4 · PART 2" nextTitle="B-trees vs LSM-trees" />;
const EndCh402: React.FC = () => <EndScreen nextLabel="UP NEXT · CH 4 · PART 3" nextTitle="Secondary, full-text & vector indexes" />;
const EndCh403: React.FC = () => <EndScreen nextLabel="UP NEXT · CH 4 · PART 4" nextTitle="Column storage for analytics" />;
const EndCh404: React.FC = () => <EndScreen nextLabel="UP NEXT · CHAPTER 5" nextTitle="Encoding & evolution" />;
const EndCh14: React.FC = () => <EndScreen nextLabel="THE WHOLE BOOK · DONE" nextTitle="Start again from Chapter 1" />;

// Hook scene, then the brand sting, then the rest of the chapter, then the end screen.
const buildParts = (ch: number, scenes: {id: string; component: React.FC}[], End: React.FC): Part[] => {
  const t = TIMINGS[ch];
  if (scenes.length === 0 || t.scenes.length !== scenes.length) return []; // chapter not built yet
  return [
    {...scenes[0], frames: t.scenes[0].frames},
    {id: 'Brand-Sting', component: IntroSting, frames: STING_FRAMES},
    ...scenes.slice(1).map((s, i) => ({...s, frames: t.scenes[i + 1].frames})),
    {id: 'End-Screen', component: End, frames: END_FRAMES},
  ];
};

export const CHAPTERS: Record<number, Part[]> = {
  1: buildParts(1, SCENES, EndCh1),
  2: buildParts(2, SCENES_CH2, EndCh2),
  3: buildParts(3, SCENES_CH3, EndCh3),
  4: buildParts(4, SCENES_CH4, EndCh4),
  5: buildParts(5, SCENES_CH5, EndCh5),
  6: buildParts(6, SCENES_CH6, EndCh6),
  7: buildParts(7, SCENES_CH7, EndCh7),
  8: buildParts(8, SCENES_CH8, EndCh8),
  9: buildParts(9, SCENES_CH9, EndCh9),
  10: buildParts(10, SCENES_CH10, EndCh10),
  11: buildParts(11, SCENES_CH11, EndCh11),
  12: buildParts(12, SCENES_CH12, EndCh12),
  13: buildParts(13, SCENES_CH13, EndCh13),
  14: buildParts(14, SCENES_CH14, EndCh14),
  601: buildParts(601, SCENES_CH601, EndCh601),
  602: buildParts(602, SCENES_CH602, EndCh602),
  603: buildParts(603, SCENES_CH603, EndCh603),
  604: buildParts(604, SCENES_CH604, EndCh604),
  401: buildParts(401, SCENES_CH401, EndCh401),
  402: buildParts(402, SCENES_CH402, EndCh402),
  403: buildParts(403, SCENES_CH403, EndCh403),
  404: buildParts(404, SCENES_CH404, EndCh404),
};

export const chapterFrames = (ch: number) => Math.max(30, CHAPTERS[ch].reduce((a, p) => a + p.frames, 0) - TRANSITION * (CHAPTERS[ch].length - 1));
export const totalFrames = chapterFrames(1);

/** Start time (seconds) of each part, for YouTube chapter timestamps. */
export const partStarts = (ch = 1) => {
  let t = 0;
  return CHAPTERS[ch].map((p) => {
    const s = {id: p.id, seconds: Math.round(t / TIMINGS[ch].fps)};
    t += p.frames - TRANSITION;
    return s;
  });
};

const ChapterVideo: React.FC<{ch: number}> = ({ch}) => (
  <TransitionSeries>
    {CHAPTERS[ch].map(({id, component: Comp, frames}, i) => (
      <React.Fragment key={id}>
        {i > 0 ? <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: TRANSITION})} /> : null}
        <TransitionSeries.Sequence name={id} durationInFrames={frames}>
          <Comp />
        </TransitionSeries.Sequence>
      </React.Fragment>
    ))}
  </TransitionSeries>
);

export const DdiaCh1Video: React.FC = () => <ChapterVideo ch={1} />;
export const DdiaCh2Video: React.FC = () => <ChapterVideo ch={2} />;
export const DdiaCh3Video: React.FC = () => <ChapterVideo ch={3} />;
export const DdiaCh4Video: React.FC = () => <ChapterVideo ch={4} />;
export const DdiaCh5Video: React.FC = () => <ChapterVideo ch={5} />;
/** Any chapter by number (used for chapters 6+). */
export const DdiaChapterVideo: React.FC<{ch: number}> = ({ch}) => <ChapterVideo ch={ch} />;
