Tomorrow you make your first commit. Before that, Git needs to know who you are.
Every commit carries its author's name and email, so the team can see who did what,
and who to ask about it.

You tell Git once, with **git config**:

```bash
git config --global user.name "Ada Lovelace"
git config --global user.email ada@example.com
```

- `user.name` is the name your teammates see in the history.
- `user.email` is the email next to it. On a site like GitHub, it links your commits
  to your account.
- `--global` means "for every repository on this computer". Without it, the setting
  is kept only in the repository you are in.

The quotes are needed because the name has a space in it. Without them, the terminal
would take `Lovelace` as a separate word.

### Asking Git what it knows

Give `git config` the name of a setting and nothing else, and it prints the value:

```bash
git config --global user.name
```

```text
Ada Lovelace
```

If it prints nothing, that setting is not there yet.

Git keeps these settings in a file in your home folder, `.gitconfig`. You can read it
with `cat ~/.gitconfig`, but change it with `git config`, so a typo can't break it.

---

## Mission: Your Name on Your Work

Set up Git with a name and an email for every repository on this computer. Any name
and email are fine. It does not have to be your real email.

**Expected result**

When you ask Git for your name and your email, it prints the ones you set.

In the next lessons Git already knows you, as `You`.
