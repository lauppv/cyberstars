#!/usr/bin/env bash
# Puts a pull request's preview on GitHub Pages, or takes it off. Pages serves
# the gh-pages branch: each preview is the folder pr-preview/pr-<n>/ in it, and
# its top holds the one 404.html Pages has (.github/preview/404.html), which
# opens a preview's own addresses. Run by .github/workflows/pr-preview.yml and
# pr-preview-fork.yml, with GH_TOKEN and GITHUB_REPOSITORY set.
#
#   pr-preview.sh publish <pr> <built site folder>
#   pr-preview.sh remove <pr>
set -euo pipefail

action=$1
pr=$2
[[ $pr =~ ^[0-9]+$ ]] || { echo "not a pull request number: $pr" >&2; exit 1; }
here=$(cd "$(dirname "$0")" && pwd)
site=
if [[ $action == publish ]]; then site=$(cd "$3" && pwd); fi
owner=${GITHUB_REPOSITORY%%/*}
repo=${GITHUB_REPOSITORY#*/}
url="https://${owner,,}.github.io/${repo}/pr-preview/pr-${pr}/"
marker='<!-- pr-preview -->'

pages=$(mktemp -d)
remote="https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"
if git ls-remote --exit-code --heads "$remote" gh-pages >/dev/null; then
  git clone --quiet --depth 1 --branch gh-pages "$remote" "$pages"
elif [[ $action == remove ]]; then
  echo "no gh-pages branch, nothing to remove"
  exit 0
else
  git -C "$pages" init --quiet --initial-branch gh-pages
  git -C "$pages" remote add origin "$remote"
fi
cd "$pages"
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'

# Writes the change and pushes it as the branch's only commit, so the
# previews of every pull request ever opened don't pile up in its history. The
# push holds only while gh-pages is still the commit read here: previews of
# other pull requests may land at the same moment, and on a refused push it
# starts again from theirs.
write() {
  for attempt in 1 2 3 4 5; do
    local was
    was=$(git rev-parse --verify --quiet HEAD || true)
    rm -rf "pr-preview/pr-${pr}"
    if [[ $action == publish ]]; then
      mkdir -p pr-preview
      cp -r "$site" "pr-preview/pr-${pr}"
      cp "$here/../preview/404.html" 404.html
      touch .nojekyll
    fi
    git add -A
    [[ -n $was ]] && git diff --cached --quiet && return 0
    # A pull request closed meanwhile keeps no preview: its removal may
    # already be through (a fork's publish runs in a workflow of its own)
    if [[ $action == publish ]]; then
      local state
      state=$(gh api "repos/${GITHUB_REPOSITORY}/pulls/${pr}" --jq .state)
      if [[ $state != open ]]; then
        echo "pull request #${pr} is ${state}, nothing published"
        exit 0
      fi
    fi
    local commit
    commit=$(git commit-tree "$(git write-tree)" -m "${action} preview of #${pr}")
    if git push --quiet --force-with-lease="gh-pages:${was}" origin "${commit}:refs/heads/gh-pages"; then
      return 0
    fi
    echo "push refused (attempt ${attempt}), starting again from the newest gh-pages"
    sleep $((attempt * 2))
    git fetch --quiet --depth 1 origin gh-pages
    git reset --quiet --hard FETCH_HEAD
  done
  echo "could not push to gh-pages" >&2
  return 1
}

# One comment per pull request, written again each time. Removing only
# rewrites one that's there, so a pull request that never had a preview
# gets no comment when it closes.
comment() {
  local body="${marker}
$1"
  local id
  id=$(gh api "repos/${GITHUB_REPOSITORY}/issues/${pr}/comments" --paginate \
    --jq ".[] | select(.body | startswith(\"${marker}\")) | .id")
  id=${id%%$'\n'*}
  if [[ -n $id ]]; then
    gh api -X PATCH "repos/${GITHUB_REPOSITORY}/issues/comments/${id}" -f body="$body" >/dev/null
  elif [[ $action == publish ]]; then
    gh api -X POST "repos/${GITHUB_REPOSITORY}/issues/${pr}/comments" -f body="$body" >/dev/null
  fi
}

case $action in
  publish)
    sha=${PREVIEW_SHA:-}
    write
    comment "**Preview:** ${url}

Built from ${sha:-the newest commit}. It may take a minute or two for GitHub Pages to show it.
Nothing here reaches production: the API is answered in your browser, and an account made here lives only in this browser's storage. Running code, the tutor, messages and emails need the real server and aren't available."
    ;;
  remove)
    write
    comment "The preview was removed when this pull request was closed."
    ;;
  *)
    echo "unknown action: $action" >&2
    exit 1
    ;;
esac
