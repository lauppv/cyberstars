```message
Lukas: What's on main today becomes version 2.1. I want to test it for a week, and fix only bugs on it, while Diego and Sofia keep adding things to main.
Lukas: So make a release branch: release-2.1, from main. Set VERSION to 2.1.0 there, and push it so I can test it.
```

`main` never stops: new features land on it every day. But a release, a version that
goes out to the people who use the site, needs a copy that holds still, where only bug
fixes go. That copy is a **release branch**, made from `main` when the release is
decided:

```bash
git switch -c release-2.1 main
```

The `main` at the end says where the new branch starts.

```repo
{
  "steps": [
    {
      "caption": "Version 2.1 is decided: what's on main now.",
      "commits": [
        {
          "id": "c9",
          "parents": [
            "c8"
          ],
          "subject": "Add dark mode"
        },
        {
          "id": "c8",
          "parents": [
            "c7"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c7",
          "parents": [],
          "subject": "Set the version to 2.0.0"
        }
      ],
      "branches": {
        "main": "c9"
      },
      "head": "main"
    },
    {
      "caption": "The release branch starts there and gets only what the release needs.",
      "command": "git commit -am \"Set the version to 2.1.0\"",
      "commits": [
        {
          "id": "r1",
          "parents": [
            "c9"
          ],
          "subject": "Set the version to 2.1.0"
        },
        {
          "id": "c9",
          "parents": [
            "c8"
          ],
          "subject": "Add dark mode"
        },
        {
          "id": "c8",
          "parents": [
            "c7"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c7",
          "parents": [],
          "subject": "Set the version to 2.0.0"
        }
      ],
      "branches": {
        "main": "c9",
        "release-2.1": "r1"
      },
      "head": "release-2.1"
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

---

## Mission: Freeze 2.1

Make the branch `release-2.1` from `main`. On it, set `VERSION` to `2.1.0` and commit it
with the message `Set the version to 2.1.0`. Push the branch to the server, so it tracks
`origin/release-2.1`.

**Expected result**

The server has `release-2.1`: `main`'s newest commit and your commit on top, with
`VERSION` at `2.1.0`. The server's `main` didn't change.
