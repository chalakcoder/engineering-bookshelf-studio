# Deep-dive parts (Chapter 6 = ids 601–604, done; Chapter 4 = ids 401–404)

The 7-minute chapter videos are an **overview series**. The owner found them too thin ("diluted content is not something someone likes to watch"). Deep dives split one chapter into 3–4 parts of ~10–12 minutes, each covering one major section **properly**.

Follow `CHAPTER-GUIDE.md` (files, script format, Voice style C, scene rules, mandatory visual improvements, checks, report) with these **overrides**:

## Ids and files
- Part id = chapter × 100 + part: Chapter 6 Part 1 = **601**. Use it wherever the guide says N:
  `../ddia-ch601-hi-script.md`, `../ddia-ch601-hi-meta.json`, `src/scenes-ch601/` (export `SCENES_CH601`, scene ids `C601-S01-Hook` …), `src/timing-hi/ch601.json`, `out/stills/ch601/`.
- Voice: `npm run voice:hi -- "Shubham" 601 < /dev/null` (count first with `--count`).
- `<Scene ch={601}>` / `sceneTiming(n, 601)` work already; the footer prints "DDIA Ch. 6 · Part 1".
- Hook kicker: `DDIA · CHAPTER 6 · PART 1 OF 4`.

## Depth is the whole point
- **14–18 scenes**, budget **8,000–9,500 characters** (ceiling 10,000; for Chapter 4 the ceiling is **9,500**, credits are shared with reels), ~11–12 min.
- Every scene teaches a **mechanism**, not a label. For each concept answer: *how does it actually work, step by step? what goes wrong? what does it cost? which real systems do it this way?*
- Use **worked examples traced on screen**: concrete values moving through the system (log positions/LSNs, row versions, timestamps, IDs), shown step by step in sync with narration.
- Include **failure stories** and edge cases the overview skipped, and the **trade-off** in each design (latency vs durability, simplicity vs correctness).
- Name **real systems** where accurate (PostgreSQL, MySQL, MongoDB, Kafka, Cassandra…). Don't invent specifics you're unsure of; keep version-specific claims out.
- Keep it watchable: Voice style C storytelling, a running example that carries through the part, a mid-part "so far" beat, and a short recap scene that ends with the next-part teaser (`[[next]]`) and `[[thanks]]देखने के लिए शुक्रिया।`
- Narration still original wording; never quote the book.

## Metadata
Same JSON as the guide, plus `"part": 1, "of": 4`. `short` should read like "Replication Deep Dive 1: Leaders & Failover".

## Lessons from Part 1 (apply to every later part)
- Reference build: Part 1 = `src/scenes-ch601/`, `../ddia-ch601-hi-script.md`. Match its tone, running-example style and depth; you may import from its `kit.tsx` read-only.
- **Fill the screen.** In Part 1 several diagrams sat in the top half and left the lower half empty. Use the full content area (x 120–1800, y 260–1000): bigger nodes/cards (titles ≥ 48 px), and put the second panel (timeline, log, table, counter) *below* or *beside* the main diagram rather than leaving space. Check every b-still for a large empty region and fix it.
- Don't repeat what earlier parts already explained; one-line callbacks are fine ("Part 1 में देखा था…").
- The part's end screen is already set up in `src/Video.tsx`; don't edit it.

## Chapter 4 plan (Storage & Retrieval, ids 401–404)
Source: `../ddia-course/ch04.html` (sections listed below map to its headings) plus the book. The existing 7-min overview is `src/scenes-ch4/` + `../ddia-ch4-hi-script.md` (older plain style): go much deeper than it, don't copy its tone. Chapter 6 parts (601–604) are the reference for depth and style; import from `../scenes-ch601/kit` or `../scenes-ch604/*` read-only if useful.
Hook kicker: `DDIA · CHAPTER 4 · PART n OF 4`. Footer prints "DDIA Ch. 4 · Part n" automatically. End screens are already set.
- **401 — Logs, hash indexes & LSM-trees.** The two-function append-only "database" (set/get, O(n) reads), the index trade-off (faster reads, slower writes), in-memory hash map of byte offsets (Bitcask), segments + compaction + tombstones, crash recovery, why append-only; SSTables with a sparse index; LSM write path (memtable → WAL → flush → merge); reads across segments; Bloom filters (worked bit example); size-tiered vs leveled compaction. Real systems: Bitcask/Riak, LevelDB, RocksDB, Cassandra, ScyllaDB, HBase. Teaser → Part 2.
- **402 — B-trees vs LSM-trees.** Pages and the root→leaf lookup (trace key 251), branching factor and depth (4 levels × 4 KB pages × branching 500 ≈ 256 TB), insert with a page split (trace 334), crash safety: WAL/redo log, torn pages, copy-on-write (LMDB), latches for concurrency; B-tree variants (abbreviated keys, sibling pointers). Head to head: read/write performance, sequential vs random writes (even on SSDs: garbage collection), write amplification with numbers, disk space and fragmentation, compaction interfering with live traffic, predictability. Real systems: PostgreSQL, MySQL InnoDB, SQL Server, Oracle vs RocksDB/Cassandra; MyRocks. Teaser → Part 3.
- **403 — Secondary, full-text & vector indexes.** Primary vs secondary index (non-unique keys: list of row ids or key+id), where the row lives: heap file + pointer, clustered index (InnoDB), covering/included columns and their write cost; in-memory databases and why they are really faster (no encoding to disk format, not "no disk reads"), durability via log/snapshots (Redis, VoltDB, Memcached); concatenated (phone-book) index and its limits, multidimensional (R-tree, geo, space-filling curves); full-text: inverted index, posting lists, tokenisation, fuzzy search (Lucene, Elasticsearch); vector embeddings: search by meaning, flat, IVF, HNSW trade-offs (pgvector, Faiss). Teaser → Part 4.
- **404 — Column storage for analytics.** OLTP vs OLAP access patterns (callback to Ch1), the unbundled cloud warehouse (object storage + query engine + table format: Snowflake, BigQuery, Parquet, Iceberg, DuckDB), row vs column for one query (trace bytes read), column compression: bitmaps + run-length (worked example), sort order and multiple sort orders, writes into a column store (LSM-style in-memory store then merge), query execution: vectorised processing vs query compilation, materialised views and data cubes (precomputed sums) and their trade-off. Recap of all four parts, then `[[next]]` teaser for Chapter 5 (Encoding & evolution) and `[[thanks]]`.

## Lessons from Chapter 6 Parts 2–4
- Spot-checks showed panels still clustered top-left while early cues had not fired. Lay out the *final* composition to fill the content area, and reserve visible placeholders (dim outlines) for items that appear later so the frame never looks half-empty.
