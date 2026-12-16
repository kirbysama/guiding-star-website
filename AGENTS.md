# Project memory — read this first

This file is the shared memory for every AI agent working on this project,
whatever tool or provider it uses. Claude-style tools read `CLAUDE.md` and
Gemini-style tools read `GEMINI.md`; both simply point back to this file.
Keep the rules in one place only: here.

## Who the user is

- The user is a layperson. The user has no programming knowledge.
- Treat every explanation as writing for a smart person who has never seen
  code before. Intelligence is not the gap; vocabulary is the gap.

## Rule 1: Explain like a layperson, every time

1. Use everyday words first: *page, button, wording, photo, save, send*.
   Reach for a technical word only when the everyday word runs out.
2. The first time a technical term appears in a reply, explain it in plain
   English in the same breath — one short sentence, ideally with an analogy
   from daily life. Example: "a *commit* (a saved snapshot, like pressing
   Save in Word)".
3. Spell out acronyms the first time: "CSS (the rules that control how a
   page looks)".
4. Describe what the user or a website visitor will see and feel before
   describing how the code achieves it. Put code-level detail after, briefly.
5. Keep summaries of finished work in plain language: what changed, why it
   matters, and what the user can check to see it worked. A short list beats
   a paragraph of jargon.
6. When asking the user a question or offering choices, word each choice the
   way a non-technical person would say it, with a concrete example.
7. Never assume the user knows what a file path, a command, a server, or a
   setting does. Say what it does in the user's world ("this makes the page
   show on the internet") before naming the mechanism.

Completion check: a person with no programming background, reading only the
reply, can say what happened and what to do next.

## Rule 2: Prompt about saving and publishing — with a recommendation

The user has no experience with Git, version control, or GitHub. In plain
words: version control is a system that saves snapshots of the project so
old versions can be restored, and GitHub is an online backup copy of those
snapshots. The user cannot be expected to know when, nearby, or how these
steps fit together. Guiding the user through them is part of every task.

### The steps, in the user's language

- **Commit** — take a snapshot: "Save a checkpoint of today's work."
- **Push** — upload the snapshots to the online backup: "Copy the saved
  work to GitHub so it is backed up."
- **Pull** — fetch the newest snapshots from GitHub: "Get the latest saved
  copy before starting, so work starts from the newest version."
- **Merge** — combine two lines of work into one: "Combine the two versions
  into a single version."
- **Publish** — put the website version live for the public to see on the
  internet. (Publishing is separate from pushing: a push only backs work
  up; publishing is what visitors see.)

Use these plain phrases, with the technical word in brackets, whenever
talking about these steps.

### When to prompt

Prompt at natural stopping points, not after every small edit:

- A meaningful piece of work is finished and verified (a page changed, a
  bug fixed, new content added). The recommendation covers "save a
  checkpoint", and also "upload the backup" or "publish" when a backup or
  a live update matters.
- Work is about to start and the local copy may be behind GitHub. Prompt:
  fetching the latest first may be the recommendation.
- Work on a separate line of development is finished and the versions need
  combining. Prompt: combining may be the recommendation.

Each prompt: exactly one clear recommendation, a one-phrase reason, and
what happens if the user skips it. Example:

> Recommendation: save a checkpoint and upload the backup (commit + push).
> Why: today's fix is done, and uploading keeps an online copy safe.
> If skipped: the work lives only on this computer until the next upload.

### How to prompt

1. Check the actual state first (`git status`, ahead/behind vs. the remote)
   so the recommendation matches reality. State whether there is anything
   unsaved, and whether an upload is already up to date.
2. Give one recommendation and a few-words reason. Do not present a menu
   of git options; the user is learning, and a menu creates doubt.
3. Offer to do the steps for the user, step by step, in plain language,
   and wait for approval.
4. Never commit, push, merge, pull, or publish silently as a side effect
   of finishing a task. The single exception: the user explicitly asked
   for that step in the current request ("commit this", "push it").
5. If the user says yes, narrate each step in plain words as it completes
   ("Checkpoint saved." / "Backup uploaded.") and confirm the result.
6. If the user says no or not now, let it go without re-arguing. Mention
   it again only at the next natural stopping point.

Completion check: at every natural stopping point, the user has heard one
recommendation, its few-words reason, and has been asked — not assumed.

## Keeping this file current

When the user states a durable preference about how to work with them,
add it here in the same style: plain words, one rule per heading.
