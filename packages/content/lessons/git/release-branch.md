```message
Lukas: What's on main today becomes version 2.1. I want to test it for a week, and fix only bugs on it, while Diego and Sofia keep adding things to main.
Lukas: So make a release branch: release-2.1, from main. Set VERSION to 2.1.0 there, and push it so I can test it.
```

`main` never stops: new features land on it every day. But a release, a version that
goes out to the people who use the site, needs a copy that holds still, where only bug
fixes go. That copy is a **release branch**, made from `main` when the release is
decided:

Try it in the playground. Its practice repository is on a server, like the team's, and
its `VERSION` file says `0.1.0`. Make a release branch for version 0.2:

```playground
versioned
```

```bash
git switch -c release-0.2 main
```

The `main` at the end says where the new branch starts.

```repo
{
  "steps": [
    {
      "caption": "Version 0.2 is decided: what's on main now.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Set the version to 0.1.0"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c2"
      },
      "head": "main"
    },
    {
      "caption": "The release branch starts there and gets only what the release needs.",
      "command": "git commit -am \"Set the version to 0.2.0\"",
      "commits": [
        {
          "id": "r1",
          "parents": [
            "c2"
          ],
          "subject": "Set the version to 0.2.0"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Set the version to 0.1.0"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c2",
        "release-0.2": "r1"
      },
      "head": "release-0.2"
    }
  ]
}
```

`main` goes on with the work for the next version. A fix made on the release branch is
merged back into `main` later, so it isn't lost there.

Many projects keep their version number in a file, here `VERSION`. Version numbers have
three parts, `MAJOR.MINOR.PATCH`: the first goes up for big changes, the second for new
features, and the last for bug fixes. `2.1.0` is the first release of 2.1, and its fixes
will be `2.1.1`, `2.1.2`, and so on.

In the playground, set the version on the release branch and push the branch, as you
learned:

```bash
echo 0.2.0 > VERSION
git commit -am "Set the version to 0.2.0"
git push -u origin release-0.2
```

The push answers `* [new branch]      release-0.2 -> release-0.2`.

---

## Mission: Freeze 2.1

Make the branch `release-2.1` from `main`. On it, set `VERSION` to `2.1.0` and commit it
with the message `Set the version to 2.1.0`. Push the branch to the server, so it tracks
`origin/release-2.1`.

**Expected result**

The server has `release-2.1`: `main`'s newest commit and your commit on top, with
`VERSION` at `2.1.0`. The server's `main` didn't change.
