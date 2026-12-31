// Compiles the texts in `src/messages` after an install, for the type check and the tests. The
// command of Paraglide itself takes no URL patterns, hence this file.
import { compile } from "@inlang/paraglide-js"

import { PARAGLIDE_OPTIONS } from "./paraglide-options.ts"

await compile(PARAGLIDE_OPTIONS)
