"""Build YouTube community-post captions from the Instagram captions (out/instagram/CAPTIONS.md).

Output: out/youtube-posts/posts.json and out/youtube-posts/YT-POSTS.md
Rules: drop "Link in bio" / "Save it" (Instagram-only), link the video only once it is already public
at the 1 pm post time, move This-or-That answers into Monday's post, Tuesday quizzes become native quizzes.
"""
import json, os, re, sys
from datetime import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAP = open(os.path.join(ROOT, 'out/instagram/CAPTIONS.md')).read()
START = sys.argv[1] if len(sys.argv) > 1 else '1210'
END = sys.argv[2] if len(sys.argv) > 2 else '0119'

MONTHS = {'Dec': (2026, 12), 'Jan': (2027, 1)}
# chapter label -> (publish datetime, url)
VIDEOS = {
    'Chapter 4, Part 1': ('2026-12-09 17:00', 'https://youtu.be/AOMl7MbeyLo'),
    'Chapter 5': ('2026-12-12 11:00', 'https://youtu.be/o1qlsfNKTpE'),
    'Chapter 4, Part 2': ('2026-12-16 17:00', 'https://youtu.be/qbfS8vixhgU'),
    'Chapter 6, Part 1': ('2027-01-06 17:00', 'https://youtu.be/YBOiA_z35xY'),
    'Chapter 6, Part 2': ('2027-01-16 11:00', 'https://youtu.be/rq6q8abGNhE'),
    'Chapter 6': ('2026-12-19 11:00', 'https://youtu.be/CQUhQziG_1k'),
    'Chapter 4, Part 3': ('2026-12-23 17:00', 'https://youtu.be/h38NS7YbCzI'),
    'Chapter 7': ('2026-12-26 11:00', 'https://youtu.be/7aVnGuTiHNg'),
    'Chapter 4, Part 4': ('2026-12-30 17:00', 'https://youtu.be/7VaqwO81MV4'),
    'Chapter 8': ('2027-01-02 11:00', 'https://youtu.be/K-sqcL0A-fo'),
    'Chapter 9': ('2027-01-09 11:00', 'https://youtu.be/oTSjWzBa4PA'),
    'Chapter 10': ('2027-01-13 17:00', 'https://youtu.be/VYioouODtz8'),
}
ATTR = "Based on Designing Data-Intensive Applications, 2nd ed. (Kleppmann & Riccomini, O'Reilly)"
TAGS = '#systemdesign #DDIA #softwareengineering'

QUIZ = {
    '1215': ("Bloom filter quiz 🧠 A Bloom filter says “the key might be here”. What does that mean?",
             ['The key is definitely on disk', 'The key is definitely not there', 'It may be there; read the file to check', 'The Bloom filter is corrupted'], 2),
    '1222': ("Replication quiz 🧠 You post a comment. You refresh: it's gone. Refresh again: it's back. Why?",
             ['A moderator deleted it, then restored it', 'The refresh read from a follower that was behind', 'The browser cached an old page', 'The leader crashed and lost the write'], 1),
    '1229': ("Sharding quiz 🧠 You shard with hash(key) % 10. Then you add an 11th node. How much data has to move?",
             ['About 10%: just enough for the new node', 'About 50%', 'About 90%: almost everything', "None: hashes don't change"], 2),
    '0105': ("Transactions quiz 🧠 A counter is 10. Two requests run at the same time, and each one reads the count, then writes count + 1. What is the counter afterwards?",
             ['12, always', 'Could be 11', 'Always 10', 'The database throws an error'], 1),
    '0112': ("Clocks quiz 🧠 A database keeps the write with the newest timestamp. Server A's clock is 3 s fast. x = 1 is written via A at 12:00:00, then x = 2 via B (correct clock) at 12:00:01. What value of x survives?",
             ['2: it was written last', '1: the later write is lost', 'Both are kept as siblings', 'The database rejects the second write'], 1),
    '0119': ("Consensus quiz 🧠 A 5-node Raft cluster has 3 nodes in data centre A and 2 in data centre B. Data centre A goes offline. What happens to writes?",
             ['B elects a leader and carries on', 'Writes stop until A comes back', 'B accepts writes and merges later', 'The cluster shrinks to 2 nodes automatically'], 1),
}

sec = re.compile(r'^## (\w{3}) (\d{1,2}) (Dec|Jan) · (.+)$', re.M)
heads = list(sec.finditer(CAP))
days = {}
for i, m in enumerate(heads):
    body = CAP[m.end(): heads[i + 1].start() if i + 1 < len(heads) else len(CAP)]
    body = body.split('\n---')[0].split('\n# ')[0]
    y, mo = MONTHS[m.group(3)]
    key = f'{mo:02d}{int(m.group(2)):02d}'
    days[key] = dict(dow=m.group(1), y=y, mo=mo, d=int(m.group(2)), kind=m.group(4), body=body)

def order(k):
    return (days[k]['y'], days[k]['mo'], days[k]['d'])

keys = sorted(days, key=order)
s_y = 2026 if START[:2] == '12' else 2027
e_y = 2026 if END[:2] == '12' else 2027
keys = [k for k in keys if (s_y, int(START[:2]), int(START[2:])) <= order(k) <= (e_y, int(END[:2]), int(END[2:]))]

posts = []
for k in keys:
    D = days[k]
    when = datetime(D['y'], D['mo'], D['d'], 13, 0)
    caption_lines = []
    answers = None
    for line in D['body'].strip('\n').split('\n'):
        if line.startswith('**'):
            if 'evening story (answers)' in line:
                answers = line.split(':**', 1)[1].strip()
            continue
        caption_lines.append(line)
    text = '\n'.join(caption_lines).strip()
    text = text.replace(ATTR, '').strip()
    # which video does it mention?
    vid = None
    for label in sorted(VIDEOS, key=len, reverse=True):
        if re.search(r'DDIA ' + re.escape(label) + r'(?!\d)', text):
            vid = label
            break
    text = re.sub(r'\s*Link in bio\.?', '', text)
    text = re.sub(r'\s*Save (it|this)( for your next [a-z ]+round)?( before your next interview)? 🔖', '', text)
    text = text.replace("Answers in tomorrow's story.", "Answers in tomorrow's post.")
    text = text.replace('Slide 2: everything we covered this week.', 'Image 2: everything we covered this week.')
    text = re.sub(r'[ \t]+\n', '\n', text)
    text = re.sub(r'\n{3,}', '\n\n', text).strip()
    if vid:
        pub, url = VIDEOS[vid]
        if datetime.strptime(pub, '%Y-%m-%d %H:%M') <= when:
            text += f'\n\n▶️ Watch: {url}'
        else:
            pass  # caption already says "today at 5 pm"; the link would be private until then
    text = text.strip() + f'\n\n{ATTR}\n{TAGS}'
    post = dict(id=k, date=when.strftime('%a %d %b %Y'), time='13:00', kind=D['kind'])
    if k in QUIZ:
        q, opts, right = QUIZ[k]
        post.update(type='quiz', question=q, options=opts, correct=right)
        ans = re.search(r'✅ Answer: (.+)', D['body'])
        post['explanation'] = ans.group(1).strip() if ans else ''
    else:
        n = len([f for f in os.listdir(os.path.join(ROOT, 'out/instagram', k)) if re.fullmatch(r'\d+\.jpg', f)])
        post.update(type='image', images=[f'out/instagram/{k}/{i}.jpg' for i in range(1, n + 1)], text=text)
    posts.append(post)
    if answers and posts:
        # This-or-That answers go at the top of the next day's (Monday's) post
        pass
    D['answers'] = answers

# Monday posts carry the previous day's This-or-That answers
by_id = {p['id']: p for p in posts}
for k in keys:
    a = days[k].get('answers')
    if not a:
        continue
    nxt = keys[keys.index(k) + 1] if keys.index(k) + 1 < len(keys) else None
    if nxt and by_id[nxt]['type'] == 'image':
        by_id[nxt]['text'] = f"Yesterday's This or That answers: {a}\n\n" + by_id[nxt]['text']
    # answers sit on the Sunday section in the IG file; Sunday is k's predecessor of Monday

out = os.path.join(ROOT, 'out/youtube-posts')
os.makedirs(out, exist_ok=True)
json.dump(posts, open(os.path.join(out, 'posts.json'), 'w'), ensure_ascii=False, indent=1)
md = ['# YouTube community posts (1 pm IST)', '', 'Generated by `scripts/yt-posts.py` from `out/instagram/CAPTIONS.md`. Image posts reuse the Instagram JPGs; Tuesday quizzes are native YouTube quizzes.', '']
for p in posts:
    md.append(f"## {p['date']} · {p['kind']} · {p['type']}")
    if p['type'] == 'image':
        md += [f"Images: `{p['images'][0].rsplit('/', 1)[0]}/1–{len(p['images'])}.jpg`", '', p['text'], '']
    else:
        md += [p['question'], ''] + [f"{'ABCD'[i]}) {o}{' ✅' if i == p['correct'] else ''}" for i, o in enumerate(p['options'])] + ['', f"Explanation: {p['explanation']}", '']
open(os.path.join(out, 'YT-POSTS.md'), 'w').write('\n'.join(md))
print(len(posts), 'posts;', sum(p['type'] == 'quiz' for p in posts), 'quizzes')
