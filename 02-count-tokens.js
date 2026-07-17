import { getEncoding } from 'js-tiktoken';
const enc = getEncoding('cl100k_base');

const text = 'مرحبا، كيف حالك؟';
const text2 = 'Hello, how are you?';
const ids = enc.encode(text);
const ids2 = enc.encode(text2);
console.log('number of tokens', ids.length);
console.log(
  'tokenization:',
  ids.map((id) => enc.decode([id])),
);
console.log('----------------------\nnumber of tokens', ids2.length);
console.log(
  'tokenization:',
  ids2.map((id) => enc.decode([id])),
);
