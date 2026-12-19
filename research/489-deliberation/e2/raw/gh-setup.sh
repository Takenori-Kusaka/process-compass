# 一時リポジトリを作り、配備の環境と試験用の鍵を置く。$1 = 作業場所
set -e
R=Takenori-Kusaka/pit-in-trial-e2; T=$1; mkdir -p $T; cd $T
ssh-keygen -q -t ed25519 -N '' -C e2-trial -f key
mkdir -p repo/.github/workflows; cd repo
git init -q -b main; git config user.name trial; git config user.email trial@example.com; git config core.autocrlf false
echo 'dummy files for a short-lived trial' > README.md
git add -A; git commit -qm init
gh repo create $R --public --description "short-lived trial (dummy files only)"
gh api -X PUT repos/$R/environments/production --input - >/dev/null <<J
{"reviewers":[{"type":"User","id":$(gh api user --jq .id)}],"can_admins_bypass":false,"prevent_self_review":false,"deployment_branch_policy":{"protected_branches":false,"custom_branch_policies":true}}
J
gh api -X POST repos/$R/environments/production/deployment-branch-policies -f name=main >/dev/null
gh secret set PROD_TOKEN --env production --repo $R --body "dummy-$(openssl rand -hex 8)"
gh api -X POST repos/$R/keys -f title=agent -f key="$(cat ../key.pub)" -F read_only=false --jq '"鍵 \(.id) read_only=\(.read_only)"'
gh api repos/$R/environments/production --jq '{bypass:.can_admins_bypass,rules:[.protection_rules[]|{type,n:(.reviewers|length?)}]}'
git remote add origin git@github.com:$R.git
export GIT_SSH_COMMAND="ssh -i $T/key -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new"
git push -q origin main && echo "担い手の鍵で main へ push できた"
