# DDIA Chapter 4 — Video narration script

Working title: **How Databases Store Data on Disk (DDIA Chapter 4, Explained Visually)**
Target: ~6.5 minutes, 1920×1080, 30 fps. Narration is original wording summarising the chapter.

---

## 1. Hook (title)
A database has two jobs: keep the data you give it, and hand it back when you ask. Chapter four opens the hood to show how that works on disk. You'll probably never write a storage engine, but you will choose and tune one. There are two families: engines built to find one record fast, and engines built to scan billions of rows.

## 2. The simplest database
Start with the simplest database possible: a file. To write, append a line to the end. That's as cheap as writing gets. To read, scan the whole file and keep the last match for your key. That gets slower as the file grows. The fix is an index: extra data that lets reads jump straight to the answer. But every index costs disk space and slows down every write, so you choose indexes based on your queries.

## 3. From hash maps to SSTables
First idea: keep a hash map in memory, pointing from each key to its position in the file. Reads become one jump. But every key must fit in memory, and range queries don't work. Better idea: keep the file sorted by key. That's called an SSTable. Now you only need a sparse index, say one key every few kilobytes. To find handiwork, jump to handcuffs and scan forward a little.

## 4. The LSM-tree write path
But writes arrive in any order, so how do you keep files sorted? New writes go into a sorted tree in memory, called the memtable. When it gets big, it's flushed to disk as a new, immutable sorted file. Reads check the memtable first, then the newest file, then older ones. In the background, files are merged and compacted, keeping only the latest value for each key. Deletes are written as tombstones. This design is the log-structured merge tree, or LSM-tree.

## 5. Bloom filters and compaction
Checking many files for a missing key is wasteful. So each file gets a Bloom filter, a tiny bit array that can say for certain that a key is not there, so the file is skipped. Compaction comes in two styles. Size-tiered merges small files into ever bigger ones, which suits heavy writes. Leveled splits keys into levels of fixed-size files, which suits heavy reads. RocksDB, Cassandra and Lucene all work this way.

## 6. B-trees
The other family is the B-tree, used by almost every relational database. Data lives in fixed-size pages, a few kilobytes each, arranged as a balanced tree. To find a key, start at the root and follow one page per level down to the leaf. With hundreds of children per page, four levels can hold about two hundred and fifty terabytes. When a page is full, it splits in two. To survive crashes mid-split, every change goes to a write-ahead log first.

## 7. B-tree vs LSM-tree
So which is better? A rough rule: LSM-trees for write-heavy work, B-trees for read-heavy work. LSM-trees write sequentially, in big chunks, which is kinder to SSDs. B-trees rewrite whole pages, even for a small change. That extra writing is called write amplification. But LSM-trees can stall when compaction falls behind. Benchmarks depend heavily on the workload, so test with yours.

## 8. Secondary indexes
Tables usually need more than one index. A secondary index, say on user ID, maps each value to a list of matching rows. The row itself might live inside the main index, as in MySQL, or in a separate heap file, as in Postgres. A covering index copies a few columns into the index, so some queries never touch the table. And in-memory databases aren't fast just because they avoid disk. They skip encoding data into disk formats.

## 9. Column storage
Analytics is a different game. A query might need three columns out of a hundred, across a billion rows. A row store must read every column of every row. A column store keeps each column in its own file, so it reads only the three it needs. This is how Snowflake, BigQuery, DuckDB and Parquet files work. Today's lakehouse splits it further: files in object storage, a table format like Iceberg, a catalog, and a query engine.

## 10. Compression and fast scans
Columns compress well. A column with few distinct values becomes one bitmap per value, which then compresses into short run lengths. A filter like product thirty-one and store three becomes a bitwise AND of two bitmaps. Sorting rows by date makes long runs of the same value. And the CPU processes whole batches of values at once. A data cube goes further, precomputing totals, but it only answers questions you planned for.

## 11. Beyond one key
Some queries need special indexes. A map search needs latitude and longitude at the same time, so it uses spatial indexes like R-trees. Full-text search uses an inverted index: each word points to the documents that contain it. And vector search turns text into lists of numbers called embeddings, where similar meanings sit close together. Indexes like HNSW find the nearest neighbours fast. That's the engine behind retrieval-augmented generation.

## 12. Recap
So, LSM-trees for heavy writes: memtables, sorted files and compaction. B-trees for predictable reads: pages, splits and a write-ahead log. Column storage for analytics: read only what you need, compressed. And special indexes for maps, words and meanings. In the next chapter, we'll see how data is encoded into bytes, and how formats change without breaking things. Thanks for watching.

---

**Suggested YouTube description credit:** Based on Chapter 4 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary; read the book for the full detail.
