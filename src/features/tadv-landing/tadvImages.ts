/**
 * TADV artwork, imported so Vite bundles it. `public/` is gitignored in this repo, so files
 * referenced from there never reach a deploy built from git.
 */
import cardSample from "./assets/card-sample.svg"
import cardSets from "./assets/card-sets.svg"
import cardTheory from "./assets/card-theory.svg"
import part1 from "./assets/part-1.svg"
import part2 from "./assets/part-2.svg"
import part3 from "./assets/part-3.svg"
import part4 from "./assets/part-4.svg"
import part5 from "./assets/part-5.svg"
import part6 from "./assets/part-6.svg"

export const tadvImages = { cardSample, cardSets, cardTheory } as const

/** Indexed by Part number minus one. */
export const tadvPartImages = [part1, part2, part3, part4, part5, part6] as const
