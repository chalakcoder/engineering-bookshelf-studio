# Curiosity-first reels from the 14 DDIA chapters (10 Dec 2026)

Each reel starts from something people see in daily life. The DDIA concept arrives as the answer, never as the headline. No fixed length: a good story gets the time it needs. Only the first 2 seconds (hook card + spoken question) have to be tight.

## Structure of each reel
1. **Hook:** the everyday question, on the hook card (same style as the current covers).
2. **The moment:** the familiar screen or situation (UPI spinner, IRCTC error, the WhatsApp ticks).
3. **Behind the screen:** an animated diagram of what the system is actually doing.
4. **The idea:** name the concept here, with "DDIA Ch N" in small type.
5. **Same idea elsewhere:** 1–2 more everyday places it shows up.
6. **Question back to the viewer**, then follow.

Rule: use publicly documented stories, or say "systems like this typically work like…". Never state a company's internals as fact without a source.

Already made (don't repeat): Ch1 OLTP vs OLAP · Ch2 p99 · Ch3 data models · Ch4 LSM vs B-tree · Ch5 add a field · Ch6 comment vanished · Ch7 hash mod N · Ch8 two doctors · Ch9 zombie leader · Ch10 cricket score · Ch11 UPI city totals · Ch12 Diwali dashboard · Ch13 pressed Pay twice · Ch14 deleted column.

## Ideas, by chapter
| Ch | Everyday question (hook) | What it really teaches |
|---|---|---|
| 1 | You changed your Instagram name. Why does search still show the old one for a while? | Systems of record vs derived data (search indexes, caches) |
| 1 | One cloud outage, and Snapchat, banks and even smart beds stopped working. How? | Cloud vs self-hosting trade-offs, shared dependencies (cite the public AWS post-incident report) |
| 2 | Why does IRCTC Tatkal struggle at exactly 10 am? | Load spikes, describing load, queues and rate limiting |
| 2 | 5 crore people watch India vs Pak at once. Why doesn't the stream crash? | Scalability: scale-out, caching/CDNs, pre-scaling before a known spike |
| 3 | How does LinkedIn know someone is your "2nd-degree" connection? | Graph data models and traversals |
| 3 | Your food order page shows restaurant, items, rider and bill in one go. Where does that live? | Document model vs joins (one-to-many) |
| 4 | How does Gmail search 10 years of email in under a second? | Indexes: the inverted index (full-text search) |
| 4 | How does Maps find "restaurants near me" instantly? | Multi-dimensional / geospatial indexes |
| 5 | Why does WhatsApp sometimes force you to update the app? | Backward/forward compatibility, rolling upgrades |
| 5 | A 2015 chat backup still restores on a 2026 phone. How? | Data outlives code: schema evolution |
| 6 | Bank app: "Balance may take some time to update". Why? | Async replication, replication lag |
| 6 | Two people edit the same Google Doc line at once. Why doesn't it break? | Multi-leader / collaborative editing, conflict resolution (CRDT/OT) |
| 6 | A whole data centre goes down. Why does Netflix keep playing? | Failover, replicas across regions |
| 7 | Instagram has 2 billion users. How does it find your profile instantly? | Sharding by key, request routing |
| 7 | One celebrity posts, and millions like it at once. Why is that a problem? | Hot spots / skewed load |
| 8 | Two people tap "Book" on the last flight seat at the same time. Who gets it? | Transactions, isolation, lost updates |
| 8 | The transfer failed halfway. Did your money vanish? | Atomicity, all-or-nothing |
| 9 | Your friend isn't replying. Ignoring you, phone dead, or bad network? You can't tell. Neither can servers. | Unreliable networks, timeouts, failure detection |
| 9 | Why does your OTP say "expired" when you typed it in 10 seconds? | Unreliable clocks, clock skew |
| 10 | Two people pay for the same cinema seat. Why does only one get it? | Uniqueness constraints need consensus / linearizable locks |
| 10 | 5 friends pick a restaurant with no boss and a patchy group chat. How do servers do this? | Consensus, leader election (Raft-style voting) |
| 11 | How does Spotify Wrapped know your whole year of listening? | Batch processing over huge logs |
| 11 | How does Google read the entire web to build its index? | MapReduce and its origin (documented in Google's paper) |
| 12 | How does the food app show your rider moving every few seconds? | Event streams, pub/sub |
| 12 | How does your bank flag a fraud payment within seconds? | Stream processing, real-time rules over events |
| 13 | UPI: money debited, but the shop says "failed". Where is your money? | End-to-end correctness, reconciliation, the log as the source of truth |
| 13 | Why does your order status sometimes jump back from "Delivered" to "Out for delivery"? | Event ordering, derived state |
| 14 | How did a store's app guess a customer was pregnant before her family knew? | Predictive analytics and privacy (Target case, NYT 2012) |
| 14 | Why does a free torch app ask for your contacts? | Data as an asset, surveillance, consent |
