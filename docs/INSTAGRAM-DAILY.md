# Instagram daily posts & stories — plan (drafted 9 Dec 2026)

Goal: a daily touchpoint on @engineeringbookshelf that earns **saves, shares and replies**, the signals Instagram weighs most, without any ElevenLabs credits (everything here is static images + text).

## Daily slots (IST)

| What | When | Notes |
|---|---|---|
| Feed post (carousel / single image) | **Daily 1:00 pm** | Lunch-break scroll; far from the 8 pm reels |
| Story set 1: interactive | **9:00 am** | Poll / quiz / slider / question box |
| Story set 2: reshare | **Evening** | Reel days (odd dates): reshare the 8 pm reel. Long-video days (Wed/Sat): "new video" story with link sticker to YouTube. Other days: answer to the morning quiz |

Reels stay on odd days at 8 pm, so on those days the feed gets a post *and* a reel. That's fine: different formats, 7 hours apart.

## Weekly rhythm (content pillars)

| Day | Format | What it looks like | Why it works |
|---|---|---|---|
| Mon | **Concept carousel** (6–8 slides) | One idea explained visually: e.g. "How a B-tree finds key 251" | Most-saved format |
| Tue | **Quiz post** | Single image, A/B/C/D: "Which index for write-heavy logs?" Answer in caption's last line hidden by "⬇️ answer in comments" + pinned comment | Comments |
| Wed | **Myth vs Fact** | 2–4 slides: "Myth: in-memory DBs are fast because no disk reads" | Shares |
| Thu | **Real-world story** | Carousel on an incident or system: GitHub's failover leak, Discord on ScyllaDB, Kafka's log | Shares, watch-through |
| Fri | **Interview question** | "Asked at FAANG-style interviews: design X / explain Y", 5-slide model answer | Saves |
| Sat | **Cheat sheet** | One dense, beautiful single image: "Isolation levels in one picture" | Saves, profile visits |
| Sun | **This-or-That / recap** | "SQL or NoSQL for this app?" + week recap carousel | Comments, catch-up |

**All text in English** (owner's call, 9 Dec): slides, stories and captions. Same footer as reels; English hashtags (see `out/instagram/CAPTIONS.md`). Every post ends with one CTA (save / comment your answer / full video in bio).

## Stories (daily, 9 am) — sticker ideas

- **Poll:** "Strong consistency ya high availability? Choose one 👇"
- **Quiz sticker:** "Quorum: n=5, w=3. Minimum r for fresh reads?" (answer: 3)
- **Emoji slider:** "Kitna confident ho transactions pe? 😅→😎"
- **Question box (Sun):** "Kaunsa topic confuse karta hai? Next video uska banega"
- **"This or that" chains:** 3 story frames, LSM vs B-tree, Row vs Column, Sync vs Async
- **Countdown sticker** on long-video days (Wed 5 pm / Sat 11 am)

Answers + top replies go in the evening story (retype the reply without the person's name rather than screenshotting it).

## Week 1 (9–15 Dec) is built

Designed in `src/insta/w1.tsx`, rendered to `out/instagram/`, captions in `out/instagram/CAPTIONS.md`. It started on 9 Dec (Wed myth/fact, Thu real world, Fri interview, Sat cheat sheet on Ch5, Sun this-or-that, Mon concept, Tue quiz), so the table below shifts: the 14–15 Dec rows are already done in week 1.

## Three weeks of concrete posts (aligned to long videos)

Long videos in this window: Ch4 P2 16 Dec · Ch6 19 Dec · Ch4 P3 23 Dec · Ch7 26 Dec · Ch4 P4 30 Dec · Ch8 2 Jan.

| Date | Pillar | Post |
|---|---|---|
| Mon 14 Dec | Concept | Append-only log → hash index → LSM-tree, in 7 slides |
| Tue 15 Dec | Quiz | Bloom filter says "maybe present". What does that mean? |
| Wed 16 Dec | Myth/Fact | "SSDs make random writes free" (write amplification, GC) — ties to Ch4 P2 at 5 pm |
| Thu 17 Dec | Real world | Why Cassandra, RocksDB and ScyllaDB all chose LSM-trees |
| Fri 18 Dec | Interview | "B-tree vs LSM-tree: when would you pick each?" model answer |
| Sat 19 Dec | Cheat sheet | B-tree vs LSM-tree one-pager — ties to Ch6 at 11 am |
| Sun 20 Dec | This/That + recap | "Postgres or Cassandra for a chat app?" + week recap |
| Mon 21 Dec | Concept | Leader → followers: how a write travels (sync vs async) |
| Tue 22 Dec | Quiz | Async replica 3 s behind; user refreshes and their comment vanishes. Which guarantee broke? (read-your-writes) |
| Wed 23 Dec | Myth/Fact | "Full-text search is just LIKE '%x%'" (inverted index, posting lists) — ties to Ch4 P3 at 5 pm |
| Thu 24 Dec | Real world | The GitHub failover that showed users others' data |
| Fri 25 Dec | Interview | "Explain split brain and how to prevent it" |
| Sat 26 Dec | Cheat sheet | Replication lag anomalies in one picture — ties to Ch7 at 11 am |
| Sun 27 Dec | This/That + recap | "Hash or range sharding for user IDs?" |
| Mon 28 Dec | Concept | Sharding: key-range vs hash, and the hot-key problem (celebrity tweet) |
| Tue 29 Dec | Quiz | Hash(key) mod N: add one node, how much data moves? (almost all) |
| Wed 30 Dec | Myth/Fact | "Row storage is always slower for analytics" nuance — ties to Ch4 P4 at 5 pm |
| Thu 31 Dec | Real world | 2026 in systems: one-slide-per-month of big outages & lessons (year-end hook) |
| Fri 1 Jan | Interview | "Design a URL shortener's storage layer" (Ch4–7 callbacks) |
| Sat 2 Jan | Cheat sheet | ACID — what each letter really promises — ties to Ch8 at 11 am |
| Sun 3 Jan | This/That + recap | "Read committed or snapshot isolation for a banking app?" |

## How it gets made and posted

- **Design:** same branding as the videos (dark navy, accent colours, Hinglish headings), 1080×1350 for feed, 1080×1920 for stories. I can render them from the existing Remotion scene kit as stills, so they match the videos exactly. Cost: zero ElevenLabs credits.
- **Feed posts:** I schedule them in Business Suite (same flow as the reels), 1:00 pm.
- **Plain stories** (reshares, "new video" announcement): schedulable in Business Suite.
- **Stories with stickers** (poll, quiz, slider, question box, countdown, link): Business Suite can't add these. I'd prepare the background images with space left for the sticker; you post them from the Instagram app and drop the sticker in (about 1 min each).
- **Batching:** build one week at a time, every Thursday for the following Mon–Sun, so you review 7 posts in one go.

## Measure after 2 weeks

Compare per pillar: saves, shares, comments, profile visits, follows. Drop or swap the weakest pillar; double the strongest.

## Week 6 (13–19 Jan) is built

Source `src/insta/w6.tsx`, images in `out/instagram/0113`–`0119`, captions in `out/instagram/CAPTIONS.md`. Topics: CAP is not "pick 2", GitHub Oct 2018 43-second partition, linearizable vs serializable, 3 replication-lag anomalies, This or That + recap, how Raft agrees (terms, votes, majorities), 5-node cluster across two data centres quiz. Not scheduled yet: 13 Jan unlocks about 15 Dec, 19 Jan about 21 Dec.

## Week 5 (6–12 Jan) is built

Source `src/insta/w5.tsx`, images in `out/instagram/0106`–`0112`, captions in `out/instagram/CAPTIONS.md`. Topics: replicas are not backups, Cloudflare 2017 leap second, ordering events with timestamps, 8 fallacies of distributed computing, This or That + recap, is that node dead (timeouts, pauses, fencing), last-write-wins clock quiz. Scheduled 9 Dec: 6 and 7 Jan at 1 pm (verified). Still to schedule: 8–12 Jan. Business Suite allows about 28–29 days ahead (on 9 Dec the last selectable date was 7 Jan), so 8 Jan unlocks about 10 Dec, 12 Jan about 14 Dec.

## Week 4 (30 Dec – 5 Jan) is built

Source `src/insta/w4.tsx`, images in `out/instagram/1230`, `1231`, `0101`–`0105`, captions in `out/instagram/CAPTIONS.md`. Topics: column store myth, 5 famous outages (replaces "2026 in outages", which couldn't be fact-checked), URL shortener interview, ACID cheat sheet, This or That + recap, isolation levels concept, lost update quiz. All 7 feed posts scheduled in Business Suite on 9 Dec 2026 (30 Dec – 5 Jan, 13:00), verified once each in the Scheduled list (it shows 2027 posts as "5 Jan 2027" without the time). Business Suite only lets you schedule about 29 days ahead (on 9 Dec, the last allowed date was 8 Jan). Stories, the Mon 4 Jan answers story and the 5 Jan pinned comment are manual (Instagram app).

## Week 3 (23–29 Dec) is built

Source `src/insta/w3.tsx`, images in `out/instagram/1223`–`1229`, captions in `out/instagram/CAPTIONS.md`. Topics: full-text search myth, GitHub 2012 failover, split brain, replication-lag cheat sheet, This or That + recap, sharding concept, hash mod N quiz. All 7 feed posts scheduled in Business Suite on 9 Dec 2026 (23–29 Dec, 13:00), verified once each in the Scheduled list. Stories, the Mon 28 answers story and the 29 Dec pinned comment are manual (Instagram app).

## Week 2 (16–22 Dec) is built
Designed in `src/insta/w2.tsx`, images in `out/instagram/1216…1222/`, captions in `out/instagram/CAPTIONS.md`. Topic changes vs the table: Thu 17 is Discord Cassandra→ScyllaDB (avoids repeating the 10 Dec write-path post); Sat 19 cheat sheet stays B-tree vs LSM, with the Ch 6 video in the caption and countdown story. All 7 feed posts scheduled in Business Suite on 9 Dec 2026 (16–22 Dec, 13:00), verified once each in the Scheduled list. Stories, the Mon 21 answers story and the 22 Dec pinned comment are manual (Instagram app).

## Status: week 1 feed posts scheduled (done 9 Dec 2026)
All 7 feed posts are scheduled in Meta Business Suite (Instagram only), verified in the Scheduled list:
9 Dec 15:00 · 10, 11, 12, 13, 14, 15 Dec 13:00. Captions as in out/instagram/CAPTIONS.md.
Still manual (Instagram app): the sticker stories each day, and the pinned answer comment on 15 Dec.

Business Suite gotcha: after clicking Schedule the composer can show "We're having trouble completing your
request" even though the post WAS scheduled. Never click Schedule twice; check the Scheduled list instead.
"Active times" (suggested slots from follower activity) shows "No active times" for now: too few followers.

## YouTube community posts (scheduled 9 Dec 2026)
All 41 posts for 10 Dec – 19 Jan are scheduled on @EngineeringBookshelf at 1:00 pm IST: 35 image posts (the same JPGs as Instagram) and 6 native YouTube quizzes on Tuesdays. Captions are in out/youtube-posts/YT-POSTS.md and are generated by scripts/yt-posts.py. Verified in Studio → Content → Posts: 41 of 41 scheduled, no duplicates.
Future weeks: schedule from the Posts tab using the arrow → "Schedule post" (never the main Post button). Check in Studio, not on the channel's Scheduled tab.
