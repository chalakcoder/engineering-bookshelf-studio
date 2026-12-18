# DDIA Chapter 2 — Video narration script

Working title: **Fast, Reliable, Scalable? (DDIA Chapter 2, Explained Visually)**
Target: ~6 minutes, 1920×1080, 30 fps. Narration is original wording summarising the chapter.

---

## 1. Hook (title)
A slow app, or a flaky one, may as well not exist. Users don't care how clever your features are if the page takes ten seconds or loses their data. Chapter two is about these nonfunctional requirements. It gives you four words to describe them: performance, reliability, scalability and maintainability. And it shows you how to measure each one.

## 2. Home timeline
The running example is a social network's home timeline. Users post about six thousand times a second, and each user follows around two hundred accounts. Option one: compute on read. Every time someone opens the app, look up everyone they follow and merge their recent posts. With millions of users refreshing, that's hundreds of millions of lookups a second. Option two: compute on write. When someone posts, copy it into each follower's timeline right away. Reading becomes trivial.

## 3. Fan-out and celebrities
That copying is called fan-out, like delivering one letter into two hundred mailboxes. A precomputed result like this is called a materialised view. Writes get more expensive, but reads get far cheaper. The catch is celebrities. One post from an account with a hundred million followers means a hundred million writes. The fix is a hybrid: store celebrity posts separately, and merge them in when the timeline is read.

## 4. Response time and queues
Now, performance. Two numbers matter. Response time is how long a user waits. Throughput is how many requests per second you handle, which decides how many servers you pay for. As a server nears full capacity, requests start to queue, and response time shoots up. Worse, slow responses make clients time out and retry, adding even more load. That retry storm can keep a system broken long after the original spike is gone.

## 5. Percentiles
So how should you report response time? Not with the average. Sort every request from fastest to slowest. The middle one is the median, or p50: the typical experience. The p99 is slower than ninety-nine percent of requests. These tail latencies matter, because the slowest requests often belong to your most valuable customers, the ones with the most data.

## 6. Tails and SLOs
Tails get worse when one page calls many backend services, because you wait for the slowest call. If just one percent of calls are slow, a page that makes a hundred calls will be slow most of the time. Teams write targets down as a service level objective, say, p99 under one second. A service level agreement is the contract that says what happens if you miss it. And never average percentiles from different machines. Merge their histograms instead.

## 7. Faults vs failures
Reliability means continuing to work when things go wrong. A fault is one part breaking, like a disk. A failure is the whole system stopping for its users. The goal is to stop faults from becoming failures. At scale, faults are routine. With ten thousand disks, roughly one dies every day. Hardware faults are mostly independent. Software faults are correlated: the same bug hits every machine at the same moment.

## 8. Redundancy and people
Modern systems handle this with redundancy in software. If a machine dies, another takes over, which also lets you upgrade one node at a time with no downtime. But the leading cause of outages is people, especially configuration changes. The answer isn't blame. It's fast rollbacks, gradual rollouts, good monitoring, and blameless postmortems that fix the system rather than punish the person.

## 9. Scalability
Is your system scalable? That's the wrong question. Instead, describe your load, and ask: if it grows in this particular way, what are our options? You can scale up with a bigger machine, share one disk array between several machines, or scale out across many independent machines. There's no magic recipe. Expect to rethink your design every time load grows tenfold, and don't build for scale you don't have yet.

## 10. Maintainability
Finally, maintainability. Most of software's cost comes after launch: fixing bugs, keeping it running, and adapting it to new needs. Three principles help. Operability: make it easy to run. Simplicity: hide complexity behind good abstractions, the way SQL hides how data is stored. Evolvability: make it easy to change. And keep changes reversible, so you can move fast and switch back if something goes wrong.

## 11. Recap
So, four words. Performance: measure response time with percentiles, not averages. Reliability: tolerate faults so they never become failures. Scalability: describe your load before you scale. Maintainability: design for the people who come after you. In the next chapter, we'll explore data models: relational, document and graph. Thanks for watching.

---

**Suggested YouTube description credit:** Based on Chapter 2 of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary; read the book for the full detail.
