import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';
const s = await new ElevenLabsClient().user.subscription.get();
console.log({tier: s.tier, used: s.characterCount, limit: s.characterLimit, left: s.characterLimit - s.characterCount, reset: new Date(s.nextCharacterCountResetUnix*1000).toISOString()});
