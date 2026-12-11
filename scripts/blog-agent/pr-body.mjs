import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "../..");
const RESULT_PATH = path.join(ROOT, ".blog-agent-result.json");

const result = JSON.parse(fs.readFileSync(RESULT_PATH, "utf8"));
const sources = Array.isArray(result.sources) ? result.sources : [];

const safeText = (value) => String(value || "").replace(/[[\]]/g, "");
const sourceLines = sources
  .slice(0, 10)
  .map(
    (source) =>
      `- **[${safeText(source.source)}]** [${safeText(source.title)}](${source.url}) — ${safeText(source.metric)}`,
  )
  .join("\n");

const body = `## Automated blog draft

**Topic:** ${result.title}
**Publish date:** ${result.publishedAt}
**Model:** ${result.model}

### Why this topic

${result.why || "Selected from this week's trending developer signals."}

### This week's source signals

${sourceLines || "- No source signals were attached."}

### Review checklist

- [ ] Facts and links verified
- [ ] Code examples tested
- [ ] Matches Nikhil's voice, skills, and real experience
- [ ] No duplicate or near-duplicate topic
- [ ] Build passed (automated by the workflow)

_Generated automatically. Do not merge until reviewed._`;

process.stdout.write(body);
