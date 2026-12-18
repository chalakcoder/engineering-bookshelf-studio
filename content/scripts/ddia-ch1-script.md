# DDIA Chapter 1 — Video narration script

Working title: **Every Data System Is a Trade-Off (DDIA Chapter 1, Explained Visually)**
Target: ~5 minutes, 1920×1080, 30 fps. Narration is original wording summarising the chapter.

---

## 1. Hook (title)
Every database, every pipeline, every cloud bill you have ever seen is the result of a trade-off. There is no perfect data architecture, only choices that fit a situation better or worse. Chapter one of Designing Data-Intensive Applications gives you the vocabulary to talk about those choices. Let's walk through it visually.

## 2. The four trade-offs
The chapter boils down to four balancing acts. Operational versus analytical systems. Running software yourself versus renting it from the cloud. One machine versus many. And what a business wants to do with data, versus the rights of the people that data describes. We'll take them one at a time.

## 3. OLTP vs OLAP
Picture one sales table with millions of rows. An app asks: show me order 8812. That touches one row, by its key, and comes back in milliseconds. This is online transaction processing, or OLTP, and it happens thousands of times a second. Now an analyst asks: what was revenue per store last month? That query sweeps through millions of rows, but only reads two columns, and returns one number per store. This is analytical processing, OLAP. Same data, completely different shape of work.

## 4. Why a separate warehouse
So why not run both on the same database? Four reasons. Data is scattered across many separate systems, so you cannot join it in one place. Layouts that are good for transactions are poor for analytics. A heavy analytical scan would slow down real customers. And production databases often sit on networks analysts are not allowed into. The answer is a data warehouse: one read-only copy of everything, built for analysis, and filled by a process called ETL.

## 5. Lakes, ETL and ELT
Data scientists often want raw material rather than tidy tables: logs, images, JSON, sensor data. That lives in a data lake, which is just files in cheap object storage, with no schema imposed. In ETL, data is extracted, transformed, then loaded into the warehouse. In ELT, raw data is loaded first and transformed inside the warehouse, which is how most modern cloud warehouses are used. And when results flow back into the product, like a recommendation model, that's called reverse ETL.

## 6. Source of truth vs derived data
Here's an idea the whole book relies on. A system of record is where data is written first. It holds each fact exactly once, and if anything disagrees with it, the system of record wins. Everything built from it is derived data: caches, search indexes, materialised views, warehouse tables, even machine learning models. The test is simple. If you lose it, can you rebuild it? Lose the cache, and it refills itself. Lose the system of record, and the data is gone. Notice it's how you use a tool, not the tool itself, that decides which one it is.

## 7. Cloud vs self-hosting
Next, build or buy. The deciding factor is often the shape of your load. If you own machines, you must buy enough for the busiest moment of the day. When load is steady, those machines stay busy and owning is cheaper, especially if your team already knows how to run them. When load is spiky, as analytics usually is, most of that hardware sits idle, and paying the cloud only for what you use wins. The price of the cloud is control: you cannot fix its bugs, see inside it, or avoid lock-in.

## 8. Storage and compute separation
Cloud native systems also change the architecture itself. Traditionally, each server holds both the processor and the disk, so if a server dies, its data goes with it. Cloud native databases split these apart. Durable data lives in object storage like S3, spread across many machines, while compute nodes become disposable. Kill a compute node, and another one simply reads the same data. The trade-off is that every cold read now crosses the network.

## 9. One machine vs many
Why distribute a system at all? Because users are on different devices, because you need to survive hardware failures, to handle more load than one machine can, to put servers close to users, to follow data residency laws, and a few more reasons. But distribution has a cost. Here's the nastiest one. You send a request and get no reply. Maybe the request was lost. Maybe the server crashed halfway through. Maybe it did the work and only the reply was lost. From the outside, all three look exactly the same: a timeout. Retry blindly, and you might charge a customer twice. So the chapter's advice is clear: today's machines are huge, so stay on one node until a real reason forces you off it.

## 10. Law and society
Finally, data is about people. Privacy laws like GDPR give people the right to have their data erased. But many systems are built on append-only logs, and a person's data spreads into caches, warehouses and model training sets. Deleting one person everywhere is genuinely hard. And the storage bill is only the tip of the iceberg. Below the surface sit breach liability, fines, forced disclosure, and real risks to the people in your data. Often the best decision is simply to collect less.

## 11. Recap
So, four trade-offs. Keep transactional and analytical work separate. Choose cloud or self-hosting based on your load and your team. Stay on a single machine until you are forced to distribute. And collect only the data you truly need. In the next chapter, we'll learn how to measure whether a system is fast, reliable and scalable. Thanks for watching.

---

**Suggested YouTube description credit:** Based on Chapter 1 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary; read the book for the full detail.
