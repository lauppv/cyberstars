# Linux sandbox image for the terminal course.
# Build:  docker build -t cyberstars-linux-sandbox server/runtimes/linux-sandbox
FROM debian:12-slim

# The slim image drops every manual page while packages install
# (/etc/dpkg/dpkg.cfg.d/docker). The pages of commands (sections 1 and 8) are
# kept, so `man ls` works, and git's other ones, so `git help commit` does.
# This file sorts after that one, so its rules win.
RUN printf '%s\n' \
      'path-include=/usr/share/man/man1/*' \
      'path-include=/usr/share/man/man8/*' \
      'path-include=/usr/share/man/man5/git*' \
      'path-include=/usr/share/man/man7/git*' \
      > /etc/dpkg/dpkg.cfg.d/keep-man

# GNU coreutils (not BusyBox) so learners see the real flags taught in the lessons.
# The packages that came with the base image are installed again, so their
# pages arrive: they were installed under the slim rule.
RUN apt-get update && apt-get install -y --no-install-recommends \
      coreutils findutils grep sed gawk less tree procps \
      file man-db manpages bash ca-certificates git \
 && apt-get install -y --reinstall --no-install-recommends \
      coreutils findutils grep sed bash gzip tar diffutils debianutils \
 && rm -rf /var/lib/apt/lists/*

# Git for the Git course. The home folder is a tmpfs owned by root, and git
# refuses a repository in someone else's folder, so every folder is trusted
# (the sandbox has one user). New repositories start on `main`. The terminal
# has no editor, so a step that would open one keeps the message git proposes
# (`commit --amend`, `rebase --continue`); an empty one is still refused, so
# `git commit` without -m still asks for a message. No name or email: telling
# git who you are is a lesson.
RUN git config --system safe.directory '*' \
 && git config --system init.defaultBranch main \
 && git config --system core.editor true

RUN useradd -m -s /bin/bash student

USER student
WORKDIR /home/student

# The container is started detached and kept alive; commands arrive via `docker exec`.
CMD ["sleep", "infinity"]
