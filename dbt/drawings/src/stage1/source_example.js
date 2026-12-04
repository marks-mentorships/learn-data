// size: 2000x1440
// out: images/stage1/add_sources/source_example.png
// Reader gets: a sources file is plain YAML: a named source, its tables, and per-column descriptions and tests.
const ct=frame(40,40,1920,1290,'editor','models/<filename>.yml');
const x=110,y0=ct+80,lh=54,sz=40;
highlight(x-10,y0+2*lh-42,560,lh*2+8);          // the source block: name it, then ref it with source()
lines([
  'version: 2',
  '',
  'sources:',
  '  - name: jaffle_shop',
  '    description: This is a replica of the Postgres database used by our app',
  '    tables:',
  '      - name: orders',
  '        description: >',
  '          One record per order. Includes cancelled and deleted orders.',
  '        columns:',
  '          - name: id',
  '            description: Primary key of the orders table',
  '            tests:',
  '              - unique',
  '              - not_null',
  '          - name: status',
  '            description: Note that the status can change over time',
  '',
  '      - name: ...',
  '',
  '  - name: ...',
],x,y0,sz,lh);
signature();
