# DDIA Chapter 3 — Video narration script

Working title: **Tables, Documents or Graphs? (DDIA Chapter 3, Explained Visually)**
Target: ~6.5 minutes, 1920×1080, 30 fps. Narration is original wording summarising the chapter.

---

## 1. Hook (title)
The way you shape your data quietly decides which questions are easy to ask, and which ones are painful. Chapter three tours the main data models: tables, documents, graphs, event logs and data frames. For each one, we'll see what it's good at, where it struggles, and the query languages that come with it.

## 2. Say what, not how
First, a big idea. In an imperative language, you write the steps: loop over every order, keep the late ones, sort them, take ten. In a declarative language like SQL, you only describe the result you want. The database's query optimizer decides how: which index to use, which join method, and how many cores to spread the work across. So the database can get faster without you changing a single query.

## 3. One profile, two shapes
Take a résumé: one person, several jobs, a few schools. In a relational database, that's split across several tables, and loading the profile means a multi-way join. In a document database, it's one JSON tree, fetched in a single read, with all the data stored together. For a tree of one-to-many relationships that you load all at once, the document fits naturally. Mapping nested objects to flat rows is the job of an ORM, which is handy, but makes it easy to fire off hundreds of tiny queries by accident.

## 4. Normalize or copy?
Should each record store a region's name, or just its ID? Store the ID, and the human-readable text lives in exactly one place. Rename a city, and you change one row. Copy the text everywhere, and reads get faster, because there's nothing to look up. But every rename must touch every copy, and a crash halfway leaves them disagreeing. Denormalized data is really derived data. It needs a process to keep it in sync.

## 5. Three kinds of relationship
Relationships come in three shapes. One-to-many is a tree: a profile owns its jobs. Documents handle that well. Many-to-one is many people pointing at one city, which calls for an ID. And many-to-many, like people and the companies they've worked for, needs a join table with indexes in both directions. Once your data has lots of these cross links, a single self-contained document stops being enough.

## 6. Stars and snowflakes
Analytics has its own favourite layout: the star schema. In the middle sits a huge fact table, one row per event, like every item ever sold. Around it are dimension tables that answer who, what, where and when: customer, product, store, date. Split the dimensions further and you get a snowflake. Here, denormalizing is fine, because history doesn't change once it's written.

## 7. Schema on write or on read
Document databases are often called schemaless, but that's misleading. The structure still exists. The question is when it's checked. Schema-on-write, as in relational databases, checks every row when it's stored, like static typing. Schema-on-read stores anything, and leaves the reading code to interpret old and new formats, like dynamic typing. Neither wins. And the two camps are converging: relational databases now store JSON, and document databases now support joins.

## 8. Graphs
When anything can connect to anything, use a graph. Vertices are things, like people and places. Edges are labelled arrows between them, like born in, lives in, or within. Ask: who was born in Asia but lives in Europe? In the graph language Cypher, that's four lines, because you can say follow within any number of times. In SQL, the same question needs a recursive query about thirty lines long.

## 9. Triples and GraphQL
There's another way to write a graph: as triples of subject, predicate and object. Priya, born in, Pune. Pune, within, Maharashtra. This is the model behind RDF and its query language SPARQL. And despite its name, GraphQL isn't a graph database at all. It lets an app ask for exactly the shape of data it will draw on screen, and it deliberately bans expensive queries, because the requests come from untrusted clients.

## 10. Event sourcing
Now a very different idea: event sourcing. Instead of updating rows in place, you append every change to a log as an immutable fact, named in the past tense: seats booked, booking cancelled. From that log, you build as many read views as you like. Found a bug in a view? Delete it and replay the log. Keeping the write log separate from the read views is called CQRS. The catch: events must be replayed in exactly the same order, and immutable logs make deleting personal data harder.

## 11. DataFrames and matrices
Finally, data science. Tools like Pandas work with data frames: tables you transform step by step, rather than with one big query. For machine learning, a table often becomes a matrix. User ratings turn into a huge, mostly empty grid, one row per user and one column per product. Categories become columns of ones and zeros, called one-hot encoding, so that the maths can run.

## 12. Recap
So, which model? Documents for self-contained trees. Relational for many-to-one and many-to-many links. Graphs when anything can link to anything. Event logs when you need history and many views. And data frames for analysis and machine learning. Most real systems mix several. In the next chapter, we'll go under the hood, and see how databases actually store all this on disk. Thanks for watching.

---

**Suggested YouTube description credit:** Based on Chapter 3 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary; read the book for the full detail.
