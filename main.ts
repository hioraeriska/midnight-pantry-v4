import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = `12:47 A.M. CRISPY CHICKPEA + JAMMY EGG RICE (1 cook, 13 min)
240g old rice; 160g canned chickpeas, drained; 1 egg (55g); 20ml oil; 6g garlic, grated; 2g chilli flakes; 3g smoked paprika; 2g salt; 10g spring onion.
Sauce 3:2:1: 15ml soy, 10ml vinegar, 5g honey.
1. Chickpeas patted dry, 10ml oil, medium-high (190C), 5 min, shake once: crisp-edged. Paprika, chilli, half the salt, 20 sec; tip out.
2. Same pan, 10ml oil, rice pressed flat, 4 min untouched: golden crust. Garlic on top, fold once.
3. Sauce over rice, 30 sec, glossy not wet. Chickpeas back on.
4. Egg at pan's edge, 2 min: white set, yolk runny. Onto rice, spring onion, rest of salt.
Fixes: soggy chickpeas = wet/crowded, dry + room; steaming rice = spread thinner, +1 min; sharp = +5g honey; bland = +5ml soy before salt.
Swap: black beans same weight; no egg = 60g tuna, 1 min; no honey = 5g sugar.
Pro tip: leave rice alone. Hidden crust is the dish; stirring makes porridge.
`;

const cardBytes = Buffer.byteLength(card, "utf8");
if (!card.endsWith("\n") || cardBytes < 600 || cardBytes > 950) {
  throw new Error(`recipe card ${cardBytes}B outside the 600-950 byte window`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card, "utf8");
