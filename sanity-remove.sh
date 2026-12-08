#!/usr/bin/env bash
# Order: check -> back up Sanity -> unlink app -> build -> push (asks) -> delete documents (asks)
set -euo pipefail
die(){ echo; echo "STOPPED: $1" >&2; exit 1; }

STUDIO="${STUDIO:-$(dirname "$PWD")/studio-scape-data}"
[ -f prerender.js ] && [ -d src/data/quartoArticles ] || die "run this inside scape-data-solutions"
[ -d "$STUDIO" ] || die "Studio folder not found. Run:  STUDIO=/path/to/studio bash sanity-remove.sh"
grep -q ArticlePageInner src/pages/Resources/ArticlePage.jsx || die "run seo-fix.sh first"

STAMP=$(date +%Y%m%d-%H%M%S)
KEEP="$HOME/.scape-backups/sanity-$STAMP"; mkdir -p "$KEEP"

echo "[1/6] Checking every Sanity article has a Quarto copy"
node --input-type=module <<'CHECK' || die "nothing changed"
import fs from 'node:fs';
const q = encodeURIComponent('*[_type=="article" && defined(slug.current)].slug.current');
const res = await fetch('https://5q5grbf2.api.sanity.io/v2021-06-07/data/query/production?query=' + q);
if (!res.ok) { console.log('Sanity query failed: HTTP ' + res.status); process.exit(1); }
const { result } = await res.json();
const missing = result.filter((s) => !fs.existsSync(`src/data/quartoArticles/${s}.json`) || !fs.existsSync(`src/data/quartoArticles/${s}.html`));
console.log(`  ${result.length} in Sanity, ${missing.length} without a Quarto copy`);
if (missing.length) { missing.forEach((s) => console.log('  MISSING ' + s)); process.exit(1); }
CHECK

echo "[2/6] Backing up the whole Sanity dataset"
( cd "$STUDIO" && npx --no-install sanity dataset export production "$KEEP/production.tar.gz" ) || die "export failed (try: cd $STUDIO && npx sanity login). Nothing changed."
[ -s "$KEEP/production.tar.gz" ] || die "backup is empty. Nothing changed."

echo "[3/6] Unlinking Sanity from the app"
tar -czf "$KEEP/code.tgz" src prerender.js package.json package-lock.json
node --input-type=module <<'UNLINK' || die "code did not match; nothing in the app was changed"
import fs from 'node:fs';
const out = {};
function edit(file, re, to) {
  const s = out[file] ?? fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  if (!re.test(s)) { console.log(`  no match in ${file}: ${re}`); process.exit(1); }
  out[file] = s.replace(re, to);
}
const A = 'src/pages/Resources/ArticlePage.jsx';
edit(A, /^import \{ getArticleBySlug, getAllArticles \} from "\.\.\/\.\.\/services\/articles";\n/m, '');
edit(A, /    setLoading\(true\);\n    getArticleBySlug\(slug\)[\s\S]*?\.finally\(\(\) => setLoading\(false\)\);\n  \}, \[slug, onMissing, quartoArticle\]\);/,
  () => '    onMissing();\n  }, [slug, onMissing, quartoArticle]);');
edit(A, /    let cancelled = false;\n\n    const quartoList[\s\S]*?cancelled = true;\n    \};\n  \}, \[article\]\);/,
  () => `    setRelated(
      Object.values(quartoArticlesIndex)
        .filter((a) => a.slug.current !== article.slug?.current && a.category === article.category)
        .slice(0, 2)
    );
  }, [article]);`);

const R = 'src/pages/Resources/ResourcesPage.jsx';
edit(R, /^import \{[^}]*getAllArticles[^}]*\} from "\.\.\/\.\.\/services\/articles";\n/m, '');
edit(R, /    getAllArticles\(\)\n[\s\S]*?\.finally\(\(\) => setLoading\(false\)\);\n/,
  () => `    setArticles(
      [...quartoArticlesList].sort((a, b) => String(b.publishDate).localeCompare(String(a.publishDate)))
    );
    setLoading(false);
`);

const I = 'src/pages/IndustryLanding/IndustryLandingPage.jsx';
edit(I, /^import \{ getArticlesBySlugs \} from "\.\.\/\.\.\/services\/articles";$/m,
  () => 'import quartoArticlesIndex from "../../data/quartoArticlesIndex";');
edit(I, /    if \(data\?\.relatedArticleSlugs\?\.length\) \{\n[\s\S]*?setRelatedArticles\(\[\]\);\n    \}\n/,
  () => '    setRelatedArticles((data?.relatedArticleSlugs || []).map((s) => quartoArticlesIndex[s]).filter(Boolean));\n');

edit('prerender.js', /\/\/ SANITY_DISCOVERY[\s\S]*?(?=function startServer)/, '');
edit('prerender.js', /^[ \t]*await discoverSanityRoutes\(\);\n/m, '');

for (const [f, s] of Object.entries(out)) { fs.writeFileSync(f, s); console.log('  OK ' + f); }
UNLINK
rm -f src/services/articles.js src/services/sanityClient.js
if grep -rnE "services/articles|sanityClient|from [\"']\./articles[\"']" src; then die "something still imports Sanity (listed above). Restore with: tar -xzf $KEEP/code.tgz"; fi
npm uninstall @sanity/client

echo "[4/6] Building"
npm run build || die "build failed. Restore with: tar -xzf $KEEP/code.tgz"

echo "[5/6] Push"
git status --short -- src prerender.js package.json package-lock.json
read -r -p "These will be committed. Type PUSH to continue: " a
[ "$a" = "PUSH" ] || die "not pushed, Sanity documents not deleted"
git add -A src prerender.js package.json package-lock.json
git commit -m "Remove Sanity; apply SEO fixes"
git push

echo "[6/6] Deleting Sanity articles"
IDS=$( cd "$STUDIO" && npx --no-install sanity documents query '*[_type=="article"]._id' --api-version 2024-01-01 \
  | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).join(" ")))' )
[ -n "$IDS" ] || { echo "No article documents left."; exit 0; }
echo "$IDS" | tr ' ' '\n'
read -r -p "Type DELETE to permanently remove these $(echo "$IDS" | wc -w) documents: " a
[ "$a" = "DELETE" ] || die "documents kept"
( cd "$STUDIO" && npx --no-install sanity documents delete $IDS )
echo "DONE. Backup kept in $KEEP"
