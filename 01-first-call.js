import OpenAI from 'openai';
import 'dotenv/config';

const client = new OpenAI({
  apiKey: 'ollama',
  baseURL: 'http://localhost:11434/v1',
});

const res = await client.chat.completions.create({
  model: 'phi3:mini',
  temperature: 0,
  // messages: [
  //   { role: 'system', content: 'أنت مساعد مختصر. أجب بجملة واحدة فقط.' },
  //   { role: 'user', content: 'what is the capital of Jordan?' },
  // ],
  messages: [
    {
      role: 'system',
      content: 'you are a helpful assistant, answer in one word only',
    },
    { role: 'user', content: 'what is the capital of Jordan?' },
  ],
});
console.log('الجواب:', res.choices[0].message.content);
console.log('الاستهلاك:', res.usage);
