import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Kirana: satu kata status mesin — layar yang tak pernah selesai mencari.
// Satu kata, satu status — mesin yang tak pernah selesai mencari.
// Mesin ini mencari tanpa lelah, dan layarnya tak pernah berbohong.
const target = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(target, "Searching", "utf8");
chmodSync(target, 0o644);
