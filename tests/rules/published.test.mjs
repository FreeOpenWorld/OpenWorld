/* The rules as they are published today (firestore.rules in the top folder is the copy of them). */
import { fileURLToPath } from 'node:url';
import { suite } from './matrix.mjs';
suite(fileURLToPath(new URL('../../firestore.rules', import.meta.url)), { strict: false });
