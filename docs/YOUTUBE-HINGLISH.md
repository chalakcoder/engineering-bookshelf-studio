# Hinglish uploads: The Engineering Bookshelf

Same visuals as the English videos (English on screen), narrated in Hinglish by Shubham (ElevenLabs voice clone). Rebuild: `npm run voice:hi -- "Shubham" N`, then `npx remotion render DDIA-ChN out/hinglish/engineering-bookshelf-ddia-chN-hinglish.mp4 --props='{"lang":"hi"}'`, then `node scripts/hi-youtube.mjs`.

Upload settings: playlist "Designing Data-Intensive Applications: Visual Guide" for chapter overviews, "Designing Data-Intensive Applications: Deep Dives (Hinglish)" for deep-dive parts, not made for kids, AI use: Yes (synthetic voice), video language Hindi.

## Hinglish Chapter 1

Uploaded 2026-12-07, Public: https://youtu.be/uK9d_Ouy5uw · custom thumbnail + Hindi SRT subtitles added

File: `out/hinglish/engineering-bookshelf-ddia-ch1-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch1-hinglish.srt` (07:40)

**Title:** Every Data System Is a Trade-Off | DDIA Chapter 1 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 1, Hinglish में और visuals के साथ: हर data system के पीछे के चार बड़े trade-offs.

00:00 Every data system is a trade-off
00:28 The four balancing acts
00:52 OLTP vs OLAP
01:36 Why a separate data warehouse
02:16 Data lakes, ETL, ELT and reverse ETL
02:58 Source of truth vs derived data
03:50 Cloud vs self-hosting
04:36 Separating storage from compute
05:13 One machine vs many (and the timeout problem)
06:13 Law, privacy and the data iceberg
06:58 Recap

Based on Chapter 1 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** data engineering, system design, DDIA, designing data intensive applications, OLTP, OLAP, data warehouse, ETL, ELT, data lake, cloud, distributed systems, GDPR, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 2

Uploaded 2026-12-07, Public: https://youtu.be/MPRJbnzXiP8 · custom thumbnail + Hindi SRT subtitles added

File: `out/hinglish/engineering-bookshelf-ddia-ch2-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch2-hinglish.srt` (06:45)

**Title:** Fast, Reliable, Scalable? | DDIA Chapter 2 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 2, Hinglish में और visuals के साथ: performance, reliability, scalability और maintainability.

00:00 Fast, reliable, scalable?
00:33 Home timeline: compute on read vs on write
01:14 Fan-out and the celebrity problem
01:44 Response time, throughput and queues
02:23 Averages lie: p50, p99 and tail latency
02:52 Tail latency amplification, SLOs and SLAs
03:33 Faults vs failures
04:14 Redundancy and the human factor
04:48 Scalability: describe the load first
05:24 Maintainability: operability, simplicity, evolvability
06:03 Recap

Based on Chapter 2 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** system design, DDIA, designing data intensive applications, latency, p99, tail latency, percentiles, SLO, SLA, reliability, scalability, fan-out, distributed systems, maintainability, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 3

Uploaded 2026-12-07, Public: https://youtu.be/M_5aqV2KQts · custom thumbnail + Hindi SRT subtitles added

File: `out/hinglish/engineering-bookshelf-ddia-ch3-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch3-hinglish.srt` (07:32)

**Title:** Tables, Documents or Graphs? | DDIA Chapter 3 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 3, Hinglish में और visuals के साथ: relational, document और graph data models.

00:00 Tables, documents or graphs?
00:29 Declarative vs imperative queries
01:05 One profile, two shapes: relational vs document
01:46 Normalize or denormalize?
02:20 One-to-many, many-to-one, many-to-many
02:57 Star and snowflake schemas
03:30 Schema-on-write vs schema-on-read
04:13 Graph data models and Cypher
04:50 Triple stores, SPARQL and GraphQL
05:25 Event sourcing and CQRS
06:10 DataFrames, matrices and one-hot encoding
06:46 Recap

Based on Chapter 3 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** system design, DDIA, designing data intensive applications, data models, relational database, document database, graph database, normalization, star schema, Cypher, SPARQL, GraphQL, event sourcing, CQRS, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 4

Uploaded 2026-12-07, Public: https://youtu.be/LNUSpzczJrk · custom thumbnail + Hindi SRT subtitles added

File: `out/hinglish/engineering-bookshelf-ddia-ch4-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch4-hinglish.srt` (07:43)

**Title:** LSM-Trees vs B-Trees | DDIA Chapter 4 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 4, Hinglish में और visuals के साथ: LSM-trees, B-trees, column storage और indexes.

00:00 How databases store your data
00:33 The simplest database: an append-only log
01:08 Hash indexes and SSTables
01:42 The LSM-tree write path
02:24 Bloom filters and compaction strategies
03:04 B-trees: pages in a balanced tree
03:44 B-tree vs LSM-tree and write amplification
04:22 Secondary, clustered and covering indexes
05:00 Row vs column storage (and the lakehouse)
05:37 Bitmaps, compression, sorting and data cubes
06:19 Spatial, full-text and vector indexes
06:58 Recap

Based on Chapter 4 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** system design, DDIA, designing data intensive applications, storage engines, LSM tree, B-tree, SSTable, bloom filter, compaction, column store, Parquet, bitmap index, vector search, inverted index, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 5

Not uploaded yet: hit YouTube's daily upload limit on 2026-12-07. File waits in ~/Downloads/ddia-hinglish/.

File: `out/hinglish/engineering-bookshelf-ddia-ch5-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch5-hinglish.srt` (07:11)

**Title:** Change Data Without Breaking It | DDIA Chapter 5 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 5, Hinglish में और visuals के साथ: encoding, schema evolution और dataflow.

00:00 Change your data without breaking it
00:33 Backward and forward compatibility
01:05 Encoding: bytes in, objects out
01:42 JSON, XML and CSV: the sharp edges
02:21 Protocol Buffers and field tags
02:53 Schema evolution with field tags
03:27 Avro: writer's and reader's schemas
04:03 Why schemas pay off
04:32 Dataflow through databases
05:07 Dataflow through services: REST and RPC
05:51 Durable workflows, message brokers and actors
06:28 Recap

Based on Chapter 5 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** system design, DDIA, designing data intensive applications, encoding, serialization, schema evolution, backward compatibility, forward compatibility, protocol buffers, avro, JSON, gRPC, REST, kafka, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 6

File: `out/hinglish/engineering-bookshelf-ddia-ch6-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch6-hinglish.srt` (06:57)

**Title:** Replication: Leaders, Lag and Quorums | DDIA Chapter 6 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 6, Hinglish में और visuals के साथ: single-leader replication, sync vs async, failover और split brain, replication lag की anomalies, multi-leader conflicts और CRDTs, और leaderless quorums.

00:00 Your comment vanished
00:29 Why keep copies?
01:07 Leaders and followers
01:35 Sync vs async replication
02:10 Adding a follower, catching up
02:41 Failover and split brain
03:20 What goes in the replication log
03:54 Replication lag and its anomalies
04:34 Multi-leader replication
05:06 Resolving conflicting writes
05:41 Leaderless replication and quorums
06:15 Recap and next: sharding

Based on Chapter 6 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** designing data intensive applications, ddia, replication, database replication, leader follower, failover, split brain, replication lag, eventual consistency, read your writes, multi leader, crdt, quorum, cassandra, system design, hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 7

File: `out/hinglish/engineering-bookshelf-ddia-ch7-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch7-hinglish.srt` (06:59)

**Title:** Sharding: Split Data, Spread Load | DDIA Chapter 7 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 7, Hinglish में और visuals के साथ: sharding vs replication, key-range और hash sharding, hot spots और salting, rebalancing, request routing और secondary indexes.

00:00 Hook: one hot node, nine idle
00:33 Sharding vs replication
01:07 Should you shard at all?
01:43 Skew and hot spots
02:12 Key-range sharding
02:47 Shard by hash of key
03:26 Fixed shards and consistent hashing
04:04 Hot keys and salting
04:37 Who rebalances?
05:09 Request routing
05:42 Secondary indexes: local vs global
06:15 Recap

Based on Chapter 7 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** DDIA, Designing Data-Intensive Applications, sharding, partitioning, consistent hashing, hash partitioning, key range partitioning, hot spots, rebalancing, request routing, ZooKeeper, secondary indexes, distributed systems, system design, Hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 8

File: `out/hinglish/engineering-bookshelf-ddia-ch8-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch8-hinglish.srt` (07:14)

**Title:** Transactions: All or Nothing | DDIA Chapter 8 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 8, Hinglish में और visuals के साथ: ACID, read committed, snapshot isolation, lost updates, write skew, serializability और two-phase commit.

00:00 Hook: a crash mid-transfer
00:29 Commit or abort
01:03 ACID, decoded
01:39 Two writes, one unit
02:15 Read committed
02:46 Read skew and snapshot isolation
03:27 Lost updates
04:00 Write skew and phantoms
04:42 Serial execution and 2PL
05:18 Serializable snapshot isolation
05:53 Two-phase commit
06:32 Recap

Based on Chapter 8 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** DDIA, Designing Data-Intensive Applications, transactions, ACID, isolation levels, snapshot isolation, MVCC, write skew, lost update, serializable, SSI, two-phase locking, two-phase commit, system design, databases, Hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 9

File: `out/hinglish/engineering-bookshelf-ddia-ch9-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch9-hinglish.srt` (06:52)

**Title:** Networks, Clocks and Pauses | DDIA Chapter 9 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 9, Hinglish में और visuals के साथ: partial failure, unreliable networks, timeouts, clock drift, last write wins, TrueTime, process pauses, quorums, fencing tokens और system models.

00:00 Hook: a leader frozen for 15 seconds
00:34 Partial failure
01:08 Unreliable networks
01:41 Timeouts and unbounded delays
02:19 Two kinds of clocks
02:50 Last write wins, skewed clocks
03:24 A clock reading is a range
03:53 Process pauses
04:25 The majority decides
04:52 Fencing tokens
05:30 Lies, models and testing
06:05 Recap

Based on Chapter 9 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** DDIA, Designing Data-Intensive Applications, distributed systems, partial failure, network partition, timeouts, clock skew, NTP, monotonic clock, last write wins, TrueTime, Spanner, GC pause, quorum, fencing tokens, Byzantine faults, system design, Hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 10

File: `out/hinglish/engineering-bookshelf-ddia-ch10-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch10-hinglish.srt` (06:45)

**Title:** Consistency and Consensus | DDIA Chapter 10 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 10, Hinglish में और visuals के साथ: linearizability, linearizable vs serializable, CAP का सही मतलब, Lamport और hybrid logical clocks, consensus, Raft/Paxos epochs और quorums, और ZooKeeper/etcd जैसी coordination services.

00:00 Hook: the stale scoreboard
00:27 The illusion of one copy
01:02 Not the same as serializable
01:35 Where you need it
02:07 Which systems provide it
02:38 The cost: CAP, read correctly
03:09 Ordering with logical clocks
03:41 Causal is not linearizable
04:16 Consensus: one problem, many faces
04:49 How Raft and Paxos agree
05:25 Coordination services
05:58 Recap

Based on Chapter 10 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** DDIA, Designing Data-Intensive Applications, linearizability, consistency, consensus, CAP theorem, Raft, Paxos, ZooKeeper, etcd, Lamport clock, hybrid logical clock, total order broadcast, distributed systems, system design, Hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 11

File: `out/hinglish/engineering-bookshelf-ddia-ch11-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch11-hinglish.srt` (07:10)

**Title:** Batch Processing: Just Rerun It | DDIA Chapter 11 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 11, Hinglish में और visuals के साथ: batch vs online vs stream, immutable input, Unix pipelines, distributed filesystems, scheduling, MapReduce, the shuffle, sort-merge joins और batch output को production तक पहुँचाना.

00:00 Hook: a bad deploy at 2 AM
00:31 Online, batch, stream
01:07 Immutable in, derived out
01:42 The Unix pipeline
02:11 Hash table vs sorting
02:48 Distributed storage
03:28 Scheduling and workflows
04:04 MapReduce, then dataflow
04:40 The shuffle
05:15 Sort-merge join
05:48 Getting output into production
06:28 Recap

Based on Chapter 11 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** DDIA, Designing Data-Intensive Applications, batch processing, MapReduce, Spark, Flink, shuffle, sort-merge join, HDFS, S3, erasure coding, Airflow, Kubernetes, data engineering, system design, Hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 12

File: `out/hinglish/final/engineering-bookshelf-ddia-ch12-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch12-hinglish.srt` (05:54)

**Title:** Streams, Logs and Event Time | DDIA Chapter 12 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 12, Hinglish में और visuals के साथ: message brokers, Kafka जैसे logs, CDC, event sourcing, event time vs processing time, windows, stream joins और exactly-once.

00:00 The Diwali dashboard dip
00:28 Data that never ends
00:53 Drop, buffer or block
01:20 Load balancing and fan-out
01:45 The log-based broker
02:14 Dual writes vs CDC
02:45 State is the integral of events
03:14 Event time vs processing time
03:44 Four kinds of windows
04:11 Stream joins
04:45 Exactly-once, effectively
05:16 Recap

Based on Chapter 12 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** stream processing, Kafka, event streaming, change data capture, CDC, event sourcing, message broker, event time, windowing, stream joins, exactly once, Flink, DDIA, Designing Data-Intensive Applications, system design, Hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 13

File: `out/hinglish/final/engineering-bookshelf-ddia-ch13-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch13-hinglish.srt` (06:20)

**Title:** One Log to Rule the Copies | DDIA Chapter 13 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 13, Hinglish में और visuals के साथ: dual writes vs one ordered log, CDC, total order की limits, reprocessing और kappa architecture, unbundling the database, dataflow apps, write path vs read path, end-to-end argument, log से constraints, और timeliness vs integrity.

00:00 Hook: a Diwali sale price that won't sync
00:29 Many tools, many copies
00:57 Dual writes vs one log
01:31 When one order isn't enough
02:04 Reprocessing: the third rail
02:34 Unbundling the database
03:07 Subscribe, don't ask
03:38 Write path meets read path
04:09 The end-to-end argument
04:42 Constraints through a log
05:10 Timeliness vs integrity
05:41 Recap

Based on Chapter 13 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** DDIA, Designing Data-Intensive Applications, stream processing, event log, change data capture, CDC, dual writes, kappa architecture, unbundling the database, dataflow, end-to-end argument, idempotency, exactly once, data integrity, system design, Hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 14

File: `out/hinglish/final/engineering-bookshelf-ddia-ch14-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch14-hinglish.srt` (07:12)

**Title:** Doing the Right Thing: Data Ethics | DDIA Chapter 14 in Hinglish (Visual Guide)

**Description:**

Designing Data-Intensive Applications का Chapter 14 (आखिरी chapter), Hinglish में और visuals के साथ: ethics as a process, predictions about people, algorithmic prison, bias और proxy variables, accountability, feedback loops, surveillance, consent और GDPR, privacy as a decision right, data as uranium, और data minimisation.

00:00 Hook: rejected by a loan app
00:32 A process, not a checklist
01:00 When predictions are about people
01:37 Bias hidden behind maths
02:14 Who answers for the algorithm?
02:47 Feedback loops
03:21 From service to surveillance
03:55 But they agreed: consent
04:29 Privacy is a decision right
05:05 Not oil, uranium
05:36 The pollution of the information age
06:14 Recap and the end of the book

Based on Chapter 14 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next chapter.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** DDIA, Designing Data-Intensive Applications, data ethics, privacy, surveillance, GDPR, consent, algorithmic bias, proxy variables, machine learning fairness, feedback loops, data minimisation, responsible engineering, system design, Hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 4 Part 1

File: `out/hinglish/final/engineering-bookshelf-ddia-ch401-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch401-hinglish.srt` (11:27)

**Title:** Storage Deep Dive 1: Logs to LSM-Trees | DDIA Ch 4 Part 1 (Hinglish)

**Description:**

DDIA Chapter 4 का deep dive, Part 1: दो lines का shell-script database, hash index और byte offsets (Bitcask), segments, compaction और tombstones, crash recovery, SSTables और sparse index, LSM-tree का write path, Bloom filters, और size-tiered vs leveled compaction. Hinglish में, food-delivery orders के example से हर step screen पर trace करके.

00:00 A database in two shell functions
00:34 The world's simplest database
01:18 The index trade-off
01:53 A hash map of byte offsets (Bitcask)
02:44 Segments and compaction
03:32 Deletes are tombstones
04:09 Crashes and half-written records
04:49 Why append-only?
05:29 So far: where we are
05:53 SSTables and the sparse index
06:43 The LSM write path: memtable, WAL, flush
07:21 Reads across segments
08:04 Bloom filters, worked bit by bit
08:51 Size-tiered compaction
09:39 Leveled compaction
10:30 Recap and next: B-trees vs LSM-trees

Based on Chapter 4 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next part.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** designing data intensive applications, ddia, ddia chapter 4, storage engines, lsm tree, sstable, hash index, bitcask, compaction, bloom filter, memtable, write ahead log, rocksdb, cassandra, leveldb, system design, hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 4 Part 2

File: `out/hinglish/final/engineering-bookshelf-ddia-ch402-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch402-hinglish.srt` (11:49)

**Title:** Storage Deep Dive 2: B-trees vs LSM-trees | DDIA Ch 4 Part 2 (Hinglish)

**Description:**

DDIA Chapter 4 का deep dive, Part 2: B-tree pages, order 251 का lookup step by step, page split, crash safety (WAL, torn pages, copy-on-write), latches, और फिर B-tree vs LSM-tree का मुकाबला: reads vs writes, SSD पर sequential writes, write amplification, disk space, compaction spikes और MyRocks. Hinglish में, हर step screen पर trace करके.

00:00 256 TB, and just 4 hops
00:41 Pages, not segments
01:22 Tracing a lookup: order 251
02:04 Branching factor: why so shallow
02:45 Insert 334: the page split
03:27 A crash in the middle of a split
04:03 The write-ahead log saves the tree
04:48 Copy-on-write (LMDB)
05:29 Latches, abbreviated keys, sibling pointers
06:15 So far: where we are
06:41 Round 1: reads vs writes
07:19 Round 2: sequential wins, even on SSDs
08:03 Round 3: write amplification in numbers
08:56 Round 4: disk space and tombstones
09:37 Round 5: compaction vs live traffic
10:16 Who runs what (and MyRocks)
10:55 Recap and next: secondary & vector indexes

Based on Chapter 4 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next part.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** designing data intensive applications, ddia, ddia chapter 4, b-tree, lsm tree, b-tree vs lsm-tree, storage engines, write ahead log, page split, write amplification, compaction, rocksdb, innodb, postgresql, system design, hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 4 Part 3

File: `out/hinglish/final/engineering-bookshelf-ddia-ch403-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch403-hinglish.srt` (11:32)

**Title:** Storage Deep Dive 3: Beyond One Key | DDIA Ch 4 Part 3 (Hinglish)

**Description:**

Designing Data-Intensive Applications का Chapter 4, Part 3, Hinglish में और visuals के साथ: secondary indexes, heap file vs clustered vs covering index, in-memory databases असल में तेज़ क्यों हैं, concatenated और geo indexes (R-tree, Z-order), full-text search का inverted index और fuzzy search, और vector embeddings के लिए Flat, IVF और HNSW.

00:00 Four questions, one useless index
00:37 Primary vs secondary index
01:27 Heap file + pointers
02:08 Clustered index: row inside the B-tree
02:51 Covering index and its write cost
03:28 Why in-memory is really faster
04:12 In-memory durability: log, snapshot, replicas
04:55 So far: one key at a time
05:23 Concatenated index: the phone book
05:58 Shops near me: R-trees and Z-order
06:45 Full-text: the inverted index
07:39 Typos: fuzzy search and trigrams
08:25 Search by meaning: embeddings
09:13 Flat vs IVF vector indexes
09:56 HNSW: a graph with express layers
10:38 Recap and next: column storage

Based on Chapter 4 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next part.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** designing data intensive applications, ddia, ddia chapter 4, secondary index, clustered index, covering index, in-memory database, r-tree, inverted index, full-text search, elasticsearch, vector database, embeddings, hnsw, pgvector, system design, hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 4 Part 4

File: `out/hinglish/final/engineering-bookshelf-ddia-ch404-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch404-hinglish.srt` (11:07)

**Title:** Storage Deep Dive 4: Column Storage | DDIA Ch 4 Part 4 (Hinglish)

**Description:**

DDIA Chapter 4 का deep dive, Part 4 (finale): analytics का storage. OLTP vs OLAP, cloud warehouse की layers (object storage, Parquet, Iceberg, query engine), row vs column layout और एक query के bytes का हिसाब, bitmap और run-length compression, bitwise AND वाले filters, sort order और कई sort orders, column store में writes, query compilation vs vectorised processing, और data cubes व materialised views. Hinglish में, food-delivery orders dashboard के example से हर step screen पर trace करके.

00:00 The Diwali-night dashboard that froze checkout
00:32 Two kinds of queries: OLTP vs OLAP
01:25 The cloud warehouse, unbundled
02:08 Row vs column layout
03:00 One query, bytes read
03:41 Bitmap encoding
04:16 Run-length encoding
04:53 Queries become bitwise AND
05:25 So far: where we are
05:55 Sort order makes long runs
06:38 Several sort orders
07:16 Writing into a column store
08:02 When the CPU is the bottleneck: query compilation
08:41 Vectorised processing
09:19 Data cubes and materialised views
10:10 Recap of Chapter 4 and next: encoding

Based on Chapter 4 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next part.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** designing data intensive applications, ddia, ddia chapter 4, column storage, columnar database, olap, data warehouse, parquet, apache iceberg, bitmap index, run length encoding, vectorized execution, query compilation, materialized view, data cube, snowflake, bigquery, duckdb, system design, hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 6 Part 1

File: `out/hinglish/final/engineering-bookshelf-ddia-ch601-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch601-hinglish.srt` (12:06)

**Title:** Replication Deep Dive 1: Leaders & Failover | DDIA Ch 6 Part 1 (Hinglish)

**Description:**

DDIA Chapter 6 का deep dive, Part 1: एक leader, उसका replication log, sync vs async, नया follower कैसे जुड़ता है, और failover में क्या-क्या टूटता है: lost writes, reused IDs, split brain और fencing. Hinglish में, हर step screen पर trace करके.

00:00 A failover that leaked private data
00:32 One leader, one ordered log
01:15 Synchronous: the leader waits
01:53 Asynchronous: fast, until it isn't
02:32 Semi-sync: one waits, the rest don't
03:08 Adding a follower with no downtime
03:54 When a follower crashes
04:34 So far: where we are
05:03 Detecting a dead leader
05:37 Choosing a new leader, rewiring
06:20 Lost writes, and a leader returns
07:00 The GitHub incident, traced
07:44 Split brain and fencing
08:22 How long is too long? The timeout
08:58 Statement-based replication
09:43 Write-ahead log shipping
10:24 Logical (row-based) logs and CDC
11:11 Recap and next: replication lag

Based on Chapter 6 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next part.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** designing data intensive applications, ddia, ddia chapter 6, replication, database replication, leader follower, single leader replication, synchronous replication, asynchronous replication, failover, split brain, fencing, write ahead log, change data capture, system design, hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 6 Part 2

File: `out/hinglish/final/engineering-bookshelf-ddia-ch602-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch602-hinglish.srt` (10:12)

**Title:** Replication Deep Dive 2: Lag & Anomalies | DDIA Ch 6 Part 2 (Hinglish)

**Description:**

DDIA Chapter 6 का deep dive, Part 2: async followers क्यों पीछे रहते हैं, eventual consistency असल में कितनी eventual है, और replication lag के तीन bugs: अपना write ग़ायब, time का पीछे चलना, और सवाल से पहले जवाब. हर fix screen पर trace करके: leader से पढ़ना, time window, write position, replica pinning और sharding. Hinglish में.

00:00 Saved… then the old address came back
00:34 Scale reads, pay with lag
01:12 Eventually… but when?
01:53 Anomaly 1: your own write vanishes
02:33 Fix 1: read your own data from the leader
03:06 Fix 2: a time window after each write
03:39 Fix 3: remember your write's position
04:27 One user, two devices
05:01 So far: where we are
05:29 Anomaly 2: time goes backwards
05:59 Fix: pin each user to one replica
06:38 Anomaly 3: the answer before the question
07:12 Why shards break the order
07:58 Who handles lag: app or database?
08:37 Stronger guarantees: Ch 8 and Ch 10
09:17 Recap and next: multi-leader

Based on Chapter 6 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next part.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** designing data intensive applications, ddia, ddia chapter 6, replication lag, eventual consistency, read after write consistency, read your writes, monotonic reads, consistent prefix reads, causality, database replication, leader follower, sharding, linearizability, system design, hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 6 Part 3

File: `out/hinglish/final/engineering-bookshelf-ddia-ch603-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch603-hinglish.srt` (11:13)

**Title:** Replication Deep Dive 3: Multi-Leader | DDIA Ch 6 Part 3 (Hinglish)

**Description:**

DDIA Chapter 6 का deep dive, Part 3: multi-leader replication. हर region में leader, offline phone और Google Docs भी leaders, topologies और overtaking messages, और write conflicts: home leader, last-write-wins का data loss, siblings, CRDTs और OT. Hinglish में, हर step screen पर trace करके.

00:00 Two saves, one silently lost
00:36 A leader in every region
01:08 Single vs multi: the trade-off
01:55 Your phone is a leader too
02:42 Collaborative editing
03:24 Topologies: ring, star, all-to-all
04:06 When messages overtake
04:44 So far: where we are
05:11 Anatomy of a write conflict
05:53 Avoid it: a home leader
06:34 Last write wins and clock skew
07:22 Merge, or keep both versions
08:08 CRDTs: counters and sets
08:57 Text: OT vs CRDT
09:47 Conflicts you can't see
10:21 Recap and next: leaderless

Based on Chapter 6 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next part.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** designing data intensive applications, ddia, ddia chapter 6, replication, multi-leader replication, multi-master, active-active, write conflicts, last write wins, clock skew, crdt, operational transformation, local-first, sync engine, system design, hinglish, hinglish, system design in hindi, DDIA in hindi

## Hinglish Chapter 6 Part 4

File: `out/hinglish/final/engineering-bookshelf-ddia-ch604-hinglish.mp4` · captions `out/hinglish/captions/ddia-ch604-hinglish.srt` (12:43)

**Title:** Replication Deep Dive 4: Leaderless & Quorums | DDIA Ch 6 Part 4 (Hinglish)

**Description:**

DDIA Chapter 6 का deep dive, Part 4 (finale): बिना leader के replication. Node down हो तो catch-up कैसे होता है (read repair, hinted handoff, Merkle trees), w + r ＞ n का quorum math numbers के साथ, quorums कहाँ टूटते हैं (sloppy quorum, half-done write, stale restore), और concurrent writes को happens-before, version numbers, tombstones और version vectors से कैसे पकड़ते हैं. Hinglish में, हर step screen पर trace करके.

00:00 The item that failed, then came back
00:38 No leader at all
01:16 Writing while a node is down
01:56 Read repair and hinted handoff
02:33 Anti-entropy and Merkle trees
03:16 Quorums: why w + r ＞ n
03:58 Choosing n, w and r
04:41 So far: where we are
05:07 Sloppy quorums
05:51 A read during a write, a half-done write
06:33 A stale restore, and measuring staleness
07:16 Concurrent writes and last write wins
07:59 One region or many
08:43 Happens-before: knowledge, not time
09:22 Version numbers, traced on a cart
10:13 Merging siblings, and tombstones
11:00 Version vectors
11:44 Recap of Chapter 6 and next: sharding

Based on Chapter 6 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).

The Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next part.

#systemdesign #DDIA #hinglish #techinhindi

**Tags:** designing data intensive applications, ddia, ddia chapter 6, replication, leaderless replication, dynamo, quorum, quorum consistency, read repair, hinted handoff, merkle tree, anti-entropy, sloppy quorum, cassandra, riak, scylladb, version vectors, tombstones, last write wins, happens before, system design, hinglish, hinglish, system design in hindi, DDIA in hindi
