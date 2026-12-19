# WSL: 見本の写しを作って初期化する。$1 = 写しの名
set -e
B=~/d37-verify/$1; rm -rf $B; mkdir -p $B/w
cd /mnt/e/Github/orca/workspace/process-compass/d37/template
git ls-files -z -co --exclude-standard | tar --null -T - -cf - | tar -xf - -C $B/w
cd $B/w
sed -i 's/@OWNER\b/@tester/g' .github/CODEOWNERS
git init -q -b main; git config user.email t@example.com; git config user.name tester; git config core.autocrlf false
git add -A; git commit -q -m "chore: template"
cat > $B/answers.json <<'J'
{"q-team-size":"size-1-2","q-biz-phase":"poc","q-external-reviewer":"reviewer-no","q-quality":"quality-standard","q-criticality":"cl0","q-dev-form":"inhouse","q-existing-gates":"gates-none","q-ai-constraint":"ai-free"}
J
shift || true
node scripts/init/generate-profile.mjs --answers $B/answers.json --stack node --template-commit ddc17ecdbd4ed10ee4509aa0440057ec03965d69 "$@" > $B/init.log 2>&1 || { tail -20 $B/init.log; exit 1; }
git add -A; git commit -q -m "chore: init"
pwd
