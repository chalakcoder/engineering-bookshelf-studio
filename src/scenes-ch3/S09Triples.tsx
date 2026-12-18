import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, Reveal, prog} from '../common';
import {Code, Label, MiniTable, Mono, S3, cues} from './kit';

const TRIPLES = [
  ['priya', 'name', '"Priya"'],
  ['priya', 'bornIn', 'pune'],
  ['pune', 'within', 'maharashtra'],
  ['priya', 'marriedTo', 'tom'],
];

export const S09Triples: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const rows = TRIPLES.filter((_, i) => frame >= c.ex + i * 14);
  return (
    <S3 n={9} kicker="Triples · GraphQL" title="More ways to query links">
      <Reveal at={c.triples} style={{position: 'absolute', left: 120, top: 300, width: 800}}>
        <Card style={{padding: 30, height: 600, boxSizing: 'border-box'}}>
          <Mono color={C.good}>TRIPLE STORE · RDF / SPARQL</Mono>
          <Label size={40} style={{marginTop: 6}}>Everything is subject → predicate → object</Label>
          <div style={{marginTop: 22}}>
            <MiniTable name="triples" width={730} size={30} color={C.good} rows={[['subject', 'predicate', 'object'], ...rows]} highlight={(r) => (r === 0 ? C.goodSoft : undefined)} />
          </div>
          <div style={{marginTop: 22, fontSize: 30, color: C.muted, opacity: prog(frame, c.rdf)}}>Almost the same as a property graph, in different words. Lives on in Wikidata and JSON-LD.</div>
        </Card>
      </Reveal>
      <Reveal at={c.gql} style={{position: 'absolute', left: 980, top: 300, width: 820}}>
        <Card style={{padding: 30, height: 600, boxSizing: 'border-box'}}>
          <Mono color={C.blue}>GRAPHQL · NOT A GRAPH DATABASE</Mono>
          <Label size={40} style={{marginTop: 6}}>The app asks for exactly what it draws</Label>
          <Code size={26} style={{marginTop: 18, opacity: prog(frame, c.shape)}} lines={['query {', '  workOrders(open: true) {', '    machine { name }', '    notes(latest: 3) { text }', '  }', '}']} />
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18}}>
            {['no recursion', 'no arbitrary search', 'only declared joins'].map((x, i) => (
              <span key={x} style={{fontSize: 28, fontWeight: 600, color: C.bad, backgroundColor: C.badSoft, borderRadius: 10, padding: '6px 14px', opacity: prog(frame, c.ban + i * 10)}}>
                ✗ {x}
              </span>
            ))}
          </div>
        </Card>
      </Reveal>
      <Reveal at={c.ban + 40} style={{position: 'absolute', left: 980, top: 920, width: 820}}>
        <Label size={32} color={C.muted}>Requests come from untrusted clients, so expensive queries are banned.</Label>
      </Reveal>
    </S3>
  );
};
