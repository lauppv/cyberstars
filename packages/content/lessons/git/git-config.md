Tomorrow you make your first commit. Before that, Git needs to know who you are. Why?
Because every commit carries the name and the email of the person who made it. That is
how you saw, in the last lesson, that Camille changed `file2`. And when someone has a
question about a change, they know who to ask.

You tell Git once, with **git config**. "Config" is short for configuration: the
settings. Here is how Grace, a programmer from another team, would set hers:

```bash
git config --global user.name "Grace Hopper"
git config --global user.email grace@example.com
```

Let's look at each part:

- `user.name` is the name of a setting: the name your teammates see in the history.
  Here it gets the value `Grace Hopper`;
- `user.email` is the email shown next to your name. On a site like GitHub, where many
  teams keep their projects, it also links your commits to your account there;
- `--global` means "for every repository on this computer". You set it once, and every
  project uses it. Without `--global`, the setting would work only in the repository
  you are in now.

Why the quotes around the name? Because it has a space in it. Without the quotes, the
terminal would think `Hopper` is a separate word. The email has no spaces, so it needs
no quotes.

### Asking Git what it knows

To check a setting, give `git config` only its name, without a value. Git prints what
it has:

```bash
git config --global user.name
```

```text
Grace Hopper
```

If it prints nothing, that setting is not there yet.

Git writes these settings into a file in your home folder, called `.gitconfig`. The dot
at the start makes it a hidden file. You can look inside with `cat ~/.gitconfig`, but
always change it with `git config`: that way a typo can't break the file.

Try it all in the playground. It is a computer where nobody has set a name yet, so
the first `git config --global user.name` prints nothing. Set Grace's name and email
there, ask again, and read `~/.gitconfig`:

```playground
no-name
```

```text
[user]
	name = Grace Hopper
	email = grace@example.com
```

---

## Mission: Your Name on Your Work

Set up Git with a name and an email for every repository on this computer. Any name
and email are fine. It does not have to be your real email.

**Expected result**

When you ask Git for your name and your email, it prints the ones you set.

In the next lessons Git already knows you, as `You`.
