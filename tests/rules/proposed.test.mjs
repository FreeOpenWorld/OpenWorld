/* The proposed rules, which close the gaps the first run reports as "todo". Nothing is published from here. */
import { fileURLToPath } from 'node:url';
import { suite } from './matrix.mjs';
suite(fileURLToPath(new URL('./firestore.proposed.rules', import.meta.url)), { strict: true });
