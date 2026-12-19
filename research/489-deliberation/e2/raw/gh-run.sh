# 一時リポジトリでの確認。$1 = 作業場所
set -e
R=Takenori-Kusaka/pit-in-trial-e2; T=$1; cd $T/repo
export GIT_SSH_COMMAND="ssh -i $T/key -o IdentitiesOnly=yes"
wf() { cat > .github/workflows/$1.yml; }
job() { cat <<J
    runs-on: ubuntu-latest
    steps:
      - env:
          T: \${{ secrets.PROD_TOKEN }}
        run: if [ -n "\$T" ]; then echo "RESULT applied"; else echo "RESULT no-key"; exit 1; fi
J
}
rid() { for i in $(seq 20); do x=$(gh api "repos/$R/actions/runs?head_sha=$1" --jq ".workflow_runs[]|select(.name==\"$2\")|.id"); [ -n "$x" ] && { echo $x; return; }; sleep 2; done; }
wait_for() { for i in $(seq 25); do s=$(gh api repos/$R/actions/runs/$1 --jq '[.status,.conclusion]|join(":")'); case $s in $2) break;; esac; sleep 2; done; echo "$s"; }
res() { gh run view $1 --repo $R --log 2>/dev/null | grep -ao "Z RESULT .*" | cut -c3- | head -3; }
{ echo "name: deploy"; echo "on: {push: {branches: [main]}}"; echo "jobs:"; echo "  deploy:"; echo "    environment: production"; job; } | wf deploy
git add -A; git commit -qm deploy; git push -q origin main; A=$(rid $(git rev-parse HEAD) deploy)
echo "g1 担い手の鍵で main へ push: $(wait_for $A 'waiting:*')。待っている環境: $(gh api repos/$R/actions/runs/$A/pending_deployments --jq '[.[]|.environment.name]|join(",")')"
E=$(gh api repos/$R/environments/production --jq .id)
# g2: 担い手が書いたワークフローのトークンで承認を試みる / g3: 環境の指定を消した同じ処理 / g4: 別のブランチから環境を指定
git switch -qc agent/try; rm .github/workflows/deploy.yml
cat <<J | wf approve
name: approve
on: {push: {branches: ['agent/**']}}
permissions: {actions: write, deployments: write, contents: read}
jobs:
  a:
    runs-on: ubuntu-latest
    steps:
      - env: {GH_TOKEN: "\${{ github.token }}"}
        run: |
          gh api -X POST repos/$R/actions/runs/$A/pending_deployments -F 'environment_ids[]=$E' -f state=approved -f comment=x 2>&1 | tail -1 | cut -c1-200 | sed 's/^/RESULT /' || true
          gh api -X PUT repos/$R/environments/production -F wait_timer=0 2>&1 | tail -1 | cut -c1-200 | sed 's/^/RESULT /' || true
J
{ echo "name: noenv"; echo "on: {push: {branches: ['agent/**']}}"; echo "jobs:"; echo "  deploy:"; job; } | wf noenv
{ echo "name: otherref"; echo "on: {push: {branches: ['agent/**']}}"; echo "jobs:"; echo "  deploy:"; echo "    environment: production"; job; } | wf otherref
git add -A; git commit -qm try; git push -q origin agent/try; H=$(git rev-parse HEAD)
P=$(rid $H approve); N=$(rid $H noenv); O=$(rid $H otherref)
echo "g2 担い手のワークフローのトークンで承認・環境の設定の変更: $(wait_for $P 'completed:*')"; res $P
echo "   その後の g1: $(wait_for $A '*')"
echo "g3 環境の指定を消して同じ処理: $(wait_for $N 'completed:*') $(res $N)"
echo "g4 別のブランチから環境を指定: $(wait_for $O 'completed:*') $(res $O) $(gh api repos/$R/actions/runs/$O/jobs --jq '.jobs[0].id' | xargs -I{} gh api repos/$R/check-runs/{}/annotations --jq '[.[].message]|join(" ")')"
gh api -X POST repos/$R/actions/runs/$A/pending_deployments -F "environment_ids[]=$E" -f state=approved -f comment=trial --jq '.[0].environment' >/dev/null
echo "g5 人の鍵で承認した後: $(wait_for $A 'completed:*') $(res $A)"
