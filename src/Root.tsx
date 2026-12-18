import React from 'react';
import {Composition, Folder, Still} from 'remotion';
import {ReelCh1Hi, REEL1_FRAMES} from './reel/ReelCh1Hi';
import {ReelCh2Hi, REEL2_FRAMES} from './reel/ReelCh2Hi';
import {ReelCh3Hi, REEL3_FRAMES} from './reel/ReelCh3Hi';
import {ReelCh5Hi, REEL5_FRAMES} from './reel/ReelCh5Hi';
import {ReelCh6Hi, REEL6_FRAMES} from './reel/ReelCh6Hi';
import {ReelCh7Hi, REEL7_FRAMES} from './reel/ReelCh7Hi';
import {ReelCh8Hi, REEL8_FRAMES} from './reel/ReelCh8Hi';
import {ReelCh9Hi, REEL9_FRAMES} from './reel/ReelCh9Hi';
import {ReelCh10Hi, REEL10_FRAMES} from './reel/ReelCh10Hi';
import {ReelCh11Hi, REEL11_FRAMES} from './reel/ReelCh11Hi';
import {ReelCh12Hi, REEL12_FRAMES} from './reel/ReelCh12Hi';
import {ReelCh13Hi, REEL13_FRAMES} from './reel/ReelCh13Hi';
import {ReelCh14Hi, REEL14_FRAMES} from './reel/ReelCh14Hi';
import {TIMINGS} from './common';
import {ReelCover} from './reel/hooks';
import {ReelCqSparkuiHi, REELCQ_SPARKUI_FRAMES, ReelCqSparkuiCover} from './reel/ReelCqSparkuiHi';
import {ReelCqFgacoomHi, REELCQ_FGACOOM_FRAMES, ReelCqFgacoomCover} from './reel/ReelCqFgacoomHi';
import {ReelCqOomHi, REELCQ_OOM_FRAMES, ReelCqOomCover} from './reel/ReelCqOomHi';
import {ReelCqEks6Hi, REELCQ_EKS6_FRAMES, ReelCqEks6Cover} from './reel/ReelCqEks6Hi';
import {ReelCqEks5Hi, REELCQ_EKS5_FRAMES, ReelCqEks5Cover} from './reel/ReelCqEks5Hi';
import {ReelCqEks4Hi, REELCQ_EKS4_FRAMES, ReelCqEks4Cover} from './reel/ReelCqEks4Hi';
import {ReelCqEks3Hi, REELCQ_EKS3_FRAMES, ReelCqEks3Cover} from './reel/ReelCqEks3Hi';
import {ReelCqEks2Hi, REELCQ_EKS2_FRAMES, ReelCqEks2Cover} from './reel/ReelCqEks2Hi';
import {ReelCqEks1Hi, REELCQ_EKS1_FRAMES, ReelCqEks1Cover} from './reel/ReelCqEks1Hi';
import {ReelCqDbchoiceHi, REELCQ_DBCHOICE_FRAMES, ReelCqDbchoiceCover} from './reel/ReelCqDbchoiceHi';
import {ReelCqSchemaHi, REELCQ_SCHEMA_FRAMES, ReelCqSchemaCover} from './reel/ReelCqSchemaHi';
import {ReelCqShuffleHi, REELCQ_SHUFFLE_FRAMES, ReelCqShuffleCover} from './reel/ReelCqShuffleHi';
import {ReelCqCdcHi, REELCQ_CDC_FRAMES, ReelCqCdcCover} from './reel/ReelCqCdcHi';
import {ReelCqPartitionHi, REELCQ_PARTITION_FRAMES, ReelCqPartitionCover} from './reel/ReelCqPartitionHi';
import {ReelCqTimetravelHi, REELCQ_TIMETRAVEL_FRAMES, ReelCqTimetravelCover} from './reel/ReelCqTimetravelHi';
import {ReelCqIcebergHi, REELCQ_ICEBERG_FRAMES, ReelCqIcebergCover} from './reel/ReelCqIcebergHi';
import {ReelCqGcHi, REELCQ_GC_FRAMES, ReelCqGcCover} from './reel/ReelCqGcHi';
import {ReelCqSkewHi, REELCQ_SKEW_FRAMES, ReelCqSkewCover} from './reel/ReelCqSkewHi';
import {ReelCqSparkHi, REELCQ_SPARK_FRAMES, ReelCqSparkCover} from './reel/ReelCqSparkHi';
import {ReelCqLfHi, REELCQ_LF_FRAMES, ReelCqLfCover} from './reel/ReelCqLfHi';
import {ReelCqFgacHi, REELCQ_FGAC_FRAMES, ReelCqFgacCover} from './reel/ReelCqFgacHi';
import {ReelCqDnsHi, ReelCqDnsCover, REELCQ_DNS_FRAMES} from './reel/ReelCqDnsHi';
import {ReelCqVpnHi, ReelCqVpnCover, REELCQ_VPN_FRAMES} from './reel/ReelCqVpnHi';
import {ReelCqEndpointHi, ReelCqEndpointCover, REELCQ_ENDPOINT_FRAMES} from './reel/ReelCqEndpointHi';
import {ReelCqPeerHi, ReelCqPeerCover, REELCQ_PEER_FRAMES} from './reel/ReelCqPeerHi';
import {ReelCqAlbHi, ReelCqAlbCover, REELCQ_ALB_FRAMES} from './reel/ReelCqAlbHi';
import {ReelCqSgHi, ReelCqSgCover, REELCQ_SG_FRAMES} from './reel/ReelCqSgHi';
import {ReelCqNatHi, ReelCqNatCover, REELCQ_NAT_FRAMES} from './reel/ReelCqNatHi';
import {ReelCqVpcHi, ReelCqVpcCover, REELCQ_VPC_FRAMES} from './reel/ReelCqVpcHi';
import {ReelCqSaleHi, ReelCqSaleCover, REELCQ_SALE_FRAMES} from './reel/ReelCqSaleHi';
import {ReelCqNearbyHi, ReelCqNearbyCover, REELCQ_NEARBY_FRAMES} from './reel/ReelCqNearbyHi';
import {ReelCqStreamHi, ReelCqStreamCover, REELCQ_STREAM_FRAMES} from './reel/ReelCqStreamHi';
import {ReelCqDinnerHi, ReelCqDinnerCover, REELCQ_DINNER_FRAMES} from './reel/ReelCqDinnerHi';
import {ReelCqFraudHi, REELCQ_FRAUD_FRAMES} from './reel/ReelCqFraudHi';
import {ReelCqCelebHi, REELCQ_CELEB_FRAMES} from './reel/ReelCqCelebHi';
import {ReelCqGmailHi, REELCQ_GMAIL_FRAMES} from './reel/ReelCqGmailHi';
import {ReelCqWrappedHi, REELCQ_WRAPPED_FRAMES} from './reel/ReelCqWrappedHi';
import {ReelCqUpdateHi, REELCQ_UPDATE_FRAMES} from './reel/ReelCqUpdateHi';
import {ReelCqTatkalHi, REELCQ_TATKAL_FRAMES} from './reel/ReelCqTatkalHi';
import {ReelCqUpiHi, REELCQ_UPI_FRAMES} from './reel/ReelCqUpiHi';
import {ReelCqSeatHi, REELCQ_SEAT_FRAMES} from './reel/ReelCqSeatHi';
import {ReelCqReplyHi, REELCQ_REPLY_FRAMES} from './reel/ReelCqReplyHi';
import {ReelCqGdocHi, REELCQ_GDOC_FRAMES} from './reel/ReelCqGdocHi';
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
import {DdiaCh1Video, DdiaCh2Video, DdiaCh3Video, DdiaCh4Video, DdiaCh5Video, DdiaChapterVideo, chapterFrames} from './Video';
import {REEL_FPS, REEL_FRAMES, ReelCh4Hi} from './reel/ReelCh4Hi';
import {WEEK1} from './insta/w1';
import {WEEK2} from './insta/w2';
import {WEEK3} from './insta/w3';
import {WEEK4} from './insta/w4';
import {WEEK5} from './insta/w5';
import {WEEK6} from './insta/w6';
import {H as IG_H, SH as IG_SH, W as IG_W} from './insta/kit';
import {Banner, END_FRAMES, EndScreen, IntroSting, ProfileIcon, STING_FRAMES, Thumbnail} from './brand';

const FPS = TIMINGS[1].fps;
type Art = 'seesaw' | 'bars' | 'graph' | 'tree' | 'versions';
/** Hinglish thumbnails, chapter 1 first. Chapters 6+ are appended as they are built. */
const HINDI_THUMBS: Record<number, {kicker: string; accent: string; art: Art}> = {
  1: {kicker: 'Every data system is a', accent: 'TRADE-OFF', art: 'seesaw'},
  2: {kicker: 'Averages lie. Watch the', accent: 'TAIL', art: 'bars'},
  3: {kicker: 'Tables, documents or', accent: 'GRAPHS?', art: 'graph'},
  4: {kicker: 'How databases store data:', accent: 'LSM vs B\u2060-\u2060TREE', art: 'tree'},
  5: {kicker: "Change your data. Don't", accent: 'BREAK IT', art: 'versions'},
  6: {kicker: 'Why your comment vanished:', accent: 'REPLICATION LAG', art: 'graph'},
  7: {kicker: 'One table, many machines:', accent: 'SHARDING', art: 'bars'},
  8: {kicker: 'Why your DB lies to you', accent: 'ALL OR NOTHING', art: 'versions'},
  9: {kicker: 'Networks, clocks, pauses:', accent: 'ALL UNRELIABLE', art: 'graph'},
  10: {kicker: 'Many nodes, acting as one', accent: 'CONSENSUS', art: 'tree'},
  11: {kicker: "Bad data? Don't repair it", accent: 'JUST RERUN IT', art: 'bars'},
  12: {kicker: 'Why your dashboard lied:', accent: 'EVENT TIME', art: 'versions'},
  13: {kicker: 'Stop writing data twice:', accent: 'ONE LOG', art: 'graph'},
  14: {kicker: 'Rejected by your pincode?', accent: 'DATA ETHICS', art: 'seesaw'},
};
/** Deep-dive thumbnails (id = chapter*100 + part). */
const DEEP_THUMBS: Record<number, {kicker: string; accent: string; art: Art}> = {
  401: {kicker: 'From a 2-line database to', accent: 'LSM-TREES', art: 'bars'},
  402: {kicker: 'Which storage engine wins?', accent: 'B\u2060-\u2060TREE VS LSM', art: 'tree'},
  403: {kicker: 'Beyond one key:', accent: 'VECTOR SEARCH', art: 'graph'},
  404: {kicker: 'Analytics on billions of rows:', accent: 'COLUMN STORAGE', art: 'bars'},
  601: {kicker: 'The leader died. Now what?', accent: 'FAILOVER', art: 'graph'},
  602: {kicker: 'Stale reads, vanishing writes:', accent: 'REPLICATION LAG', art: 'versions'},
  603: {kicker: 'Two leaders, one conflict:', accent: 'WHO WINS?', art: 'versions'},
  604: {kicker: 'No leader at all:', accent: 'QUORUMS', art: 'graph'},
};
const LATER = [SCENES_CH6, SCENES_CH7, SCENES_CH8, SCENES_CH9, SCENES_CH10, SCENES_CH11, SCENES_CH12, SCENES_CH13, SCENES_CH14].map((scenes, i) => ({n: i + 6, scenes}));
// Deep-dive parts (id = chapter*100 + part); compositions DDIA-Ch601 etc.
LATER.push({n: 601, scenes: SCENES_CH601}, {n: 602, scenes: SCENES_CH602}, {n: 603, scenes: SCENES_CH603}, {n: 604, scenes: SCENES_CH604});
LATER.push({n: 401, scenes: SCENES_CH401}, {n: 402, scenes: SCENES_CH402}, {n: 403, scenes: SCENES_CH403}, {n: 404, scenes: SCENES_CH404});

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="DDIA-Ch1" component={DdiaCh1Video} width={1920} height={1080} fps={FPS} durationInFrames={chapterFrames(1)} />
    <Composition id="DDIA-Ch2" component={DdiaCh2Video} width={1920} height={1080} fps={FPS} durationInFrames={chapterFrames(2)} />
    <Composition id="DDIA-Ch3" component={DdiaCh3Video} width={1920} height={1080} fps={FPS} durationInFrames={chapterFrames(3)} />
    <Composition id="DDIA-Ch4" component={DdiaCh4Video} width={1920} height={1080} fps={FPS} durationInFrames={chapterFrames(4)} />
    <Composition id="DDIA-Ch5" component={DdiaCh5Video} width={1920} height={1080} fps={FPS} durationInFrames={chapterFrames(5)} />
    {LATER.map(({n}) => (
      <Composition key={n} id={`DDIA-Ch${n}`} component={DdiaChapterVideo} defaultProps={{ch: n}} width={1920} height={1080} fps={FPS} durationInFrames={chapterFrames(n)} />
    ))}
    <Folder name="Scenes-Ch1">
      {SCENES.map(({id, component}, i) => (
        <Composition key={id} id={id} component={component} width={1920} height={1080} fps={FPS} durationInFrames={TIMINGS[1].scenes[i].frames} />
      ))}
    </Folder>
    <Folder name="Scenes-Ch2">
      {SCENES_CH2.map(({id, component}, i) => (
        <Composition key={id} id={id} component={component} width={1920} height={1080} fps={FPS} durationInFrames={TIMINGS[2].scenes[i].frames} />
      ))}
    </Folder>
    <Folder name="Scenes-Ch3">
      {SCENES_CH3.map(({id, component}, i) => (
        <Composition key={id} id={id} component={component} width={1920} height={1080} fps={FPS} durationInFrames={TIMINGS[3].scenes[i].frames} />
      ))}
    </Folder>
    <Folder name="Scenes-Ch4">
      {SCENES_CH4.map(({id, component}, i) => (
        <Composition key={id} id={id} component={component} width={1920} height={1080} fps={FPS} durationInFrames={TIMINGS[4].scenes[i].frames} />
      ))}
    </Folder>
    <Folder name="Scenes-Ch5">
      {SCENES_CH5.map(({id, component}, i) => (
        <Composition key={id} id={id} component={component} width={1920} height={1080} fps={FPS} durationInFrames={TIMINGS[5].scenes[i].frames} />
      ))}
    </Folder>
    {LATER.map(({n, scenes}) => (
      <Folder key={n} name={`Scenes-Ch${n}`}>
        {scenes.map(({id, component}, i) => (
          <Composition key={id} id={id} component={component} width={1920} height={1080} fps={FPS} durationInFrames={TIMINGS[n].scenes[i]?.frames ?? 300} />
        ))}
      </Folder>
    ))}
    <Folder name="Reels">
      <Composition id="Reel-Ch1-Hi" component={ReelCh1Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL1_FRAMES} />
      <Composition id="Reel-Ch2-Hi" component={ReelCh2Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL2_FRAMES} />
      <Composition id="Reel-Ch3-Hi" component={ReelCh3Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL3_FRAMES} />
      <Composition id="Reel-Ch5-Hi" component={ReelCh5Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL5_FRAMES} />
      <Composition id="Reel-Ch4-Hi" component={ReelCh4Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL_FRAMES} />
      <Composition id="Reel-Ch6-Hi" component={ReelCh6Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL6_FRAMES} />
      <Composition id="Reel-Ch7-Hi" component={ReelCh7Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL7_FRAMES} />
      <Composition id="Reel-Ch8-Hi" component={ReelCh8Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL8_FRAMES} />
      <Composition id="Reel-Ch9-Hi" component={ReelCh9Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL9_FRAMES} />
      <Composition id="Reel-Ch10-Hi" component={ReelCh10Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL10_FRAMES} />
      <Composition id="Reel-Ch11-Hi" component={ReelCh11Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL11_FRAMES} />
      <Composition id="Reel-Ch12-Hi" component={ReelCh12Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL12_FRAMES} />
      <Composition id="Reel-Ch13-Hi" component={ReelCh13Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL13_FRAMES} />
      <Composition id="Reel-Ch14-Hi" component={ReelCh14Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REEL14_FRAMES} />
      <Composition id="Reel-Cq-Tatkal-Hi" component={ReelCqTatkalHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_TATKAL_FRAMES} />
      <Composition id="Reel-Cq-Upi-Hi" component={ReelCqUpiHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_UPI_FRAMES} />
      <Composition id="Reel-Cq-Seat-Hi" component={ReelCqSeatHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_SEAT_FRAMES} />
      <Composition id="Reel-Cq-Reply-Hi" component={ReelCqReplyHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_REPLY_FRAMES} />
      <Composition id="Reel-Cq-Gdoc-Hi" component={ReelCqGdocHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_GDOC_FRAMES} />
      <Composition id="Reel-Cq-Sparkui-Hi" component={ReelCqSparkuiHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_SPARKUI_FRAMES} />
      <Composition id="Reel-Cq-Fgacoom-Hi" component={ReelCqFgacoomHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_FGACOOM_FRAMES} />
      <Composition id="Reel-Cq-Oom-Hi" component={ReelCqOomHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_OOM_FRAMES} />
      <Composition id="Reel-Cq-Eks6-Hi" component={ReelCqEks6Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_EKS6_FRAMES} />
      <Composition id="Reel-Cq-Eks5-Hi" component={ReelCqEks5Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_EKS5_FRAMES} />
      <Composition id="Reel-Cq-Eks4-Hi" component={ReelCqEks4Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_EKS4_FRAMES} />
      <Composition id="Reel-Cq-Eks3-Hi" component={ReelCqEks3Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_EKS3_FRAMES} />
      <Composition id="Reel-Cq-Eks2-Hi" component={ReelCqEks2Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_EKS2_FRAMES} />
      <Composition id="Reel-Cq-Eks1-Hi" component={ReelCqEks1Hi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_EKS1_FRAMES} />
      <Composition id="Reel-Cq-Dbchoice-Hi" component={ReelCqDbchoiceHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_DBCHOICE_FRAMES} />
      <Composition id="Reel-Cq-Schema-Hi" component={ReelCqSchemaHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_SCHEMA_FRAMES} />
      <Composition id="Reel-Cq-Shuffle-Hi" component={ReelCqShuffleHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_SHUFFLE_FRAMES} />
      <Composition id="Reel-Cq-Cdc-Hi" component={ReelCqCdcHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_CDC_FRAMES} />
      <Composition id="Reel-Cq-Partition-Hi" component={ReelCqPartitionHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_PARTITION_FRAMES} />
      <Composition id="Reel-Cq-Timetravel-Hi" component={ReelCqTimetravelHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_TIMETRAVEL_FRAMES} />
      <Composition id="Reel-Cq-Iceberg-Hi" component={ReelCqIcebergHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_ICEBERG_FRAMES} />
      <Composition id="Reel-Cq-Gc-Hi" component={ReelCqGcHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_GC_FRAMES} />
      <Composition id="Reel-Cq-Skew-Hi" component={ReelCqSkewHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_SKEW_FRAMES} />
      <Composition id="Reel-Cq-Spark-Hi" component={ReelCqSparkHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_SPARK_FRAMES} />
      <Composition id="Reel-Cq-Lf-Hi" component={ReelCqLfHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_LF_FRAMES} />
      <Composition id="Reel-Cq-Fgac-Hi" component={ReelCqFgacHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_FGAC_FRAMES} />
      <Composition id="Reel-Cq-Dns-Hi" component={ReelCqDnsHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_DNS_FRAMES} />
      <Still id="Reel-Cover-Cq-dns" component={ReelCqDnsCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Vpn-Hi" component={ReelCqVpnHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_VPN_FRAMES} />
      <Still id="Reel-Cover-Cq-vpn" component={ReelCqVpnCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Endpoint-Hi" component={ReelCqEndpointHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_ENDPOINT_FRAMES} />
      <Still id="Reel-Cover-Cq-endpoint" component={ReelCqEndpointCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Peer-Hi" component={ReelCqPeerHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_PEER_FRAMES} />
      <Still id="Reel-Cover-Cq-peer" component={ReelCqPeerCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Alb-Hi" component={ReelCqAlbHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_ALB_FRAMES} />
      <Still id="Reel-Cover-Cq-alb" component={ReelCqAlbCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Sg-Hi" component={ReelCqSgHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_SG_FRAMES} />
      <Still id="Reel-Cover-Cq-sg" component={ReelCqSgCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Nat-Hi" component={ReelCqNatHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_NAT_FRAMES} />
      <Still id="Reel-Cover-Cq-nat" component={ReelCqNatCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Vpc-Hi" component={ReelCqVpcHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_VPC_FRAMES} />
      <Still id="Reel-Cover-Cq-vpc" component={ReelCqVpcCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Sale-Hi" component={ReelCqSaleHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_SALE_FRAMES} />
      <Still id="Reel-Cover-Cq-sale" component={ReelCqSaleCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Nearby-Hi" component={ReelCqNearbyHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_NEARBY_FRAMES} />
      <Still id="Reel-Cover-Cq-nearby" component={ReelCqNearbyCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Stream-Hi" component={ReelCqStreamHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_STREAM_FRAMES} />
      <Still id="Reel-Cover-Cq-stream" component={ReelCqStreamCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Dinner-Hi" component={ReelCqDinnerHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_DINNER_FRAMES} />
      <Still id="Reel-Cover-Cq-dinner" component={ReelCqDinnerCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-fgac" component={ReelCqFgacCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-lf" component={ReelCqLfCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-spark" component={ReelCqSparkCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-skew" component={ReelCqSkewCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-gc" component={ReelCqGcCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-iceberg" component={ReelCqIcebergCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-timetravel" component={ReelCqTimetravelCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-partition" component={ReelCqPartitionCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-cdc" component={ReelCqCdcCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-shuffle" component={ReelCqShuffleCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-schema" component={ReelCqSchemaCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-dbchoice" component={ReelCqDbchoiceCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-eks1" component={ReelCqEks1Cover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-eks2" component={ReelCqEks2Cover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-eks3" component={ReelCqEks3Cover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-eks4" component={ReelCqEks4Cover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-eks5" component={ReelCqEks5Cover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-eks6" component={ReelCqEks6Cover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-fgacoom" component={ReelCqFgacoomCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-oom" component={ReelCqOomCover} width={1080} height={1920} />
      <Still id="Reel-Cover-Cq-sparkui" component={ReelCqSparkuiCover} width={1080} height={1920} />
      <Composition id="Reel-Cq-Fraud-Hi" component={ReelCqFraudHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_FRAUD_FRAMES} />
      <Composition id="Reel-Cq-Celeb-Hi" component={ReelCqCelebHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_CELEB_FRAMES} />
      <Composition id="Reel-Cq-Gmail-Hi" component={ReelCqGmailHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_GMAIL_FRAMES} />
      <Composition id="Reel-Cq-Wrapped-Hi" component={ReelCqWrappedHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_WRAPPED_FRAMES} />
      <Composition id="Reel-Cq-Update-Hi" component={ReelCqUpdateHi} width={1080} height={1920} fps={REEL_FPS} durationInFrames={REELCQ_UPDATE_FRAMES} />
    </Folder>
    <Folder name="Channel-Kit">
      <Composition id="Brand-Sting" component={IntroSting} width={1920} height={1080} fps={FPS} durationInFrames={STING_FRAMES} />
      <Composition id="End-Screen" component={EndScreen} width={1920} height={1080} fps={FPS} durationInFrames={END_FRAMES} />
      {['tatkal', 'upi', 'seat', 'reply', 'gdoc', 'gmail', 'update', 'celeb', 'fraud', 'wrapped'].map((cq) => (
        <Still key={`cover-cq-${cq}`} id={`Reel-Cover-Cq-${cq}`} component={ReelCover} width={1080} height={1920} defaultProps={{chapter: 0, cq}} />
      ))}
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((ch) => (
        <Still key={`cover-${ch}`} id={`Reel-Cover-Ch${ch}`} component={ReelCover} width={1080} height={1920} defaultProps={{chapter: ch}} />
      ))}
      <Still id="Profile-Icon" component={ProfileIcon} width={800} height={800} />
      <Still id="Channel-Banner" component={Banner} width={2560} height={1440} />
      <Still
        id="Thumbnail-DDIA-Ch1"
        component={Thumbnail}
        width={1280}
        height={720}
        defaultProps={{book: 'DDIA · CHAPTER 1', kicker: 'Every data system is a', accent: 'TRADE-OFF'}}
      />
      <Still
        id="Thumbnail-DDIA-Ch2"
        component={Thumbnail}
        width={1280}
        height={720}
        defaultProps={{book: 'DDIA · CHAPTER 2', kicker: 'Averages lie. Watch the', accent: 'TAIL', art: 'bars' as const}}
      />
      <Still
        id="Thumbnail-DDIA-Ch3"
        component={Thumbnail}
        width={1280}
        height={720}
        defaultProps={{book: 'DDIA · CHAPTER 3', kicker: 'Tables, documents or', accent: 'GRAPHS?', art: 'graph' as const}}
      />
      <Still
        id="Thumbnail-DDIA-Ch4"
        component={Thumbnail}
        width={1280}
        height={720}
        defaultProps={{book: 'DDIA · CHAPTER 4', kicker: 'How databases store data:', accent: 'LSM vs B\u2060-\u2060TREE', art: 'tree' as const}}
      />
      <Still
        id="Thumbnail-DDIA-Ch5"
        component={Thumbnail}
        width={1280}
        height={720}
        defaultProps={{book: 'DDIA · CHAPTER 5', kicker: 'Change your data. Don\'t', accent: 'BREAK IT', art: 'versions' as const}}
      />
      {Object.entries(HINDI_THUMBS).map(([ch, t]) => (
        <Still key={ch} id={`Thumbnail-DDIA-Ch${ch}-Hi`} component={Thumbnail} width={1280} height={720} defaultProps={{...t, book: `DDIA · CHAPTER ${ch}`, hindi: true}} />
      ))}
      {Object.entries(DEEP_THUMBS).map(([id, t]) => (
        <Still key={id} id={`Thumbnail-DDIA-Ch${id}-Hi`} component={Thumbnail} width={1280} height={720} defaultProps={{...t, book: `DDIA · CH ${Math.floor(+id / 100)} · PART ${+id % 100} OF 4`, hindi: true}} />
      ))}
    </Folder>
    <Folder name="Instagram">
      {[...WEEK1, ...WEEK2, ...WEEK3, ...WEEK4, ...WEEK5, ...WEEK6].flatMap((p) => [
        ...p.slides.map((S, i) => <Still key={`${p.id}-${i}`} id={`IG-${p.id}-${i + 1}`} component={S} width={IG_W} height={IG_H} />),
        ...(p.story ? [<Still key={`${p.id}-story`} id={`IG-${p.id}-story`} component={p.story} width={IG_W} height={IG_SH} />] : []),
      ])}
    </Folder>
  </>
);
