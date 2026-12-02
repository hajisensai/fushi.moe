---
title: "What makes RWKV scheduling better? Why do cards keep coming back and reviews pile up?"
description: "RWKV is Fushi review's default scheduler. It predicts recall clearly better than FSRS and SM-2, and it needs no parameter training. Cards looping all day, no room for new cards, thousands of reviews right after switching: almost always the target retention is set too high (for example copying Anki's default 90%). This article explains why and what to change."
category: "Review & card creation"
order: 55.6
date: 2026-11-30
lang: en
---

Decks in [Fushi review](/faq/srs.en) are scheduled by **RWKV** by default. This article first explains why we recommend it to everyone, then answers the questions people most often have after switching to it.

## Why RWKV instead of FSRS or SM-2?

**RWKV follows your brain**: it learns from your whole review history how you remember and how you forget, while FSRS and SM-2 compute intervals from a formula written in advance.

A scheduler has one job: **guess correctly whether you still remember a card right now**. Guess well and cards you need are never missed, while cards you already know are not drilled again for nothing. The public benchmark [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark) compares algorithms on the review histories of ten thousand real Anki users. In the table that includes same-day reviews (519 million reviews in total):

| Algorithm | Log Loss (lower is better) | AUC (higher is better) |
|---|---|---|
| **RWKV** | **0.2660** | **0.8450** |
| FSRS-7 (optimized on your data) | 0.3206 | 0.7475 |
| FSRS-7 (default parameters) | 0.3399 | 0.7283 |
| FSRS-6 (optimized on your data; Anki's FSRS, off by default and switched on deep in the deck options) | 0.3842 | 0.6830 |
| SM-2 (what Anki uses by default)¹ | 0.8144 | 0.5605 |

<p class="table-note">¹ The srs-benchmark README tables don't list SM-2. This row is computed from the per-user results in its repository (<code>result/SM2-short-secs.jsonl</code>), weighted by review count. The method differs slightly from the rows above, but the gap is far too large to change the conclusion.</p>

> Unless you turn FSRS on yourself, Anki still schedules with SM-2: a fixed formula from over 30 years ago that does not learn from your history at all.

**It isn't even close.** Going from its 6th to its 7th generation, FSRS gained 0.065 AUC; RWKV leads FSRS-7 by 0.098, half again as much as a whole FSRS generation, and its Log Loss lead is close to a whole generation too. FSRS keeps tuning the parameters of a formula generation after generation; RWKV takes a different route entirely: instead of fitting one forgetting curve per card, a neural network reads your entire review history directly.

Where the gap comes from:

- **It reads your whole history, not just this one card.** FSRS keeps two or three numbers per card (stability, difficulty) and only looks at that card's own reviews. RWKV is a neural network that reads every review you've done in order and keeps track of the card, its sibling cards from the same note, the deck, and how you as a whole have been doing lately. A recent overall slump, a deck that is generally hard, a sibling card of the same word you just failed: all of it counts.
- **No training, accurate from day one.** FSRS needs enough of your own reviews before it can optimize its parameters, and until then it runs on defaults. RWKV's weights were trained on thousands of other users; in the benchmark above **it never saw the users it was evaluated on**, and it is still more accurate than FSRS optimized on those users' own data.
- **Same-day reviews are predicted well too.** RWKV's lead is biggest in the table with same-day reviews: when a failed card comes back is computed from its recall estimate, not from fixed learning steps.
- **It adapts to how you're doing today.** Every answer updates it, and how you answer other cards changes when a card comes back; due dates aren't fixed at the moment you answer.
- **It also looks at how long you took.** A slow, hesitant "Good" and an instant "Good" are not the same to it.

Fushi's default is a smaller model from the same line, sized to save memory on phones (its authors measured a Log Loss of about 0.277 on held-out users, the same level as the table; the test sets differ, so the digits aren't directly comparable). It computes bit-identical results on all five platforms, so devices that sync the same review history build the same queue.

The costs, stated plainly:

- Review cards **have no fixed due date**; when they show up shifts with your overall state, so "how many tomorrow" is less obvious than with FSRS.
- **Target retention means something different than in FSRS, and copying your FSRS setting can make reviews explode within a very short time** — most of the questions below come from this.
- **Accurate predictions don't mean fewer reviews.** The benchmark only measures how well each algorithm guesses, so RWKV can't raise its score by scheduling extra reviews. It also doesn't promise fewer reviews than FSRS, and there is no conversion like "RWKV at 80% equals FSRS at 80%".

## How does RWKV decide which cards to show?

Get this and the rest of the page follows:

1. Each time it builds the queue, RWKV computes for every review card **the probability that you'd answer it correctly right now** (its recall).
2. Cards whose recall is **at or below the target retention** are shown, lowest first; the rest are not. **It ignores due dates.**
3. A card you already answered today comes back only after **5 other answers in the same group of decks and 30 seconds** (the "Same-day repeats" defaults).
4. By default it is **reviews first, then new cards**: new cards come only after the reviews run out.
5. "Reviews per day" is today's stopping point, counted in answers by default.

The key is point 1: RWKV's recall estimate **does not start at 100% and decay**. Even right after you answer correctly, it estimates recall near your real pass rate on cards like this.

## The same dozen cards keep coming back all day and I never get to new cards. Why?

Almost always because **your target retention is higher than your real pass rate on those cards**.

What to do:

1. **Set the target retention to 60–80%.** The benefit of 90% is mostly psychological: you rarely meet a card you can't recall, so you're less likely to wonder whether something is wrong with your memory or with the app. But failing to recall two to four cards in ten at review time is normal, and it should happen — that is exactly the right moment to review. If you remember every single card, you're reviewing too early and spending more time than you need to.
2. **Set "New cards and reviews" to "Mixed" or "New first"** (deck settings) so new cards still come out on heavy review days. RWKV decks don't cut new cards for review load; they always show the full "New cards per day".
3. **Treat "Reviews per day" as today's stopping point**: stop when you hit it and leave the rest for tomorrow.
4. For the odd card you just can't remember, **Suspend** or **Delete** it. Every deck has a few cards that never stick; that's normal and happens to everyone.

## Is it because I only press "Good" and never "Easy"?

**Basically no.** RWKV learns from your own button habits: if you only ever use "Again" and "Good", it reads you through those two buttons. That's why Fushi offers "Hide ‘Hard’ and ‘Easy’ buttons" — using just two buttons is completely fine. The rule is **press "Good" if you recalled it, "Again" if you didn't**. Don't press "Easy" just to make a card go away; that makes it overestimate you. Likewise, **don't use "Hard" in place of "Again"**: "Hard" means you recalled it with effort. Pressing it when you actually failed makes the model think you remembered.

The real reason cards keep coming back is in the previous section.

## I press "Again" a lot. Does RWKV think I'm bad and drown me in reviews?

Half right. Besides each card, RWKV also tracks the whole deck and your recent overall performance. Lots of "Again" in one deck tells it the deck is generally hard, so **the recall of other cards in that deck is estimated lower too**, more cards fall below the target, and reviews go up.

It isn't punishing you; it's estimating honestly that your chance of getting these cards right is low right now. Press "Again" when you fail. Pressing "Good" to cut the workload makes its estimates wrong, and you'll miss cards exactly when they need reviewing. For the workload itself, see the previous section.

## With FSRS two "Good"s end a card for the day. Why does RWKV keep showing it after four or five?

With FSRS a card finishes for the day because of **learning steps**: a few "Good"s walk it through the steps, it graduates and gets scheduled days out. That's a fixed rule, unrelated to whether you actually know it.

At the moment it graduates, FSRS's forgetting curve starts at 100%: it doesn't consider whether the card is hard or whether you've really learned it. A few days later you may well fail it anyway; you just don't see that today.

RWKV doesn't use steps. It estimates honestly how likely you are to still get the card right a little later. As long as that estimate is under the target, the card can come back the same day (at least 5 other answers and 30 seconds apart each time). Still seeing it after four or five "Good"s means that, as far as it can tell, you really haven't got it yet.

So the root of the problem isn't the algorithm; it's those few cards: too hard, too similar to other cards, or a weak example sentence. Rather than lowering the target retention again and again, deal with the cards — **Suspend** or **Delete** them, or remake them with a better example. Keep the target retention at 60–80%.

Also, for RWKV decks it's recommended to leave **Learning steps** and **Relearning steps** empty and let RWKV decide when a failed card returns; decks that brought steps over from an Anki preset show a warning in settings.

## I just switched to RWKV (or opened the app for the first time today) and hundreds or thousands of reviews appeared. What happened?

RWKV **ignores the old due dates**. The moment you switch, every review card with recall below the target qualifies at once — including cards FSRS had scheduled days or weeks out. The higher the target retention, the more show up at once. That's why people who switched at 80% were shocked by the review count.

What to do:

- First lower the target retention to 60–80%; the number drops right away.
- Keep the daily review limit (200 answers by default), and stop each day when you hit it. The backlog clears in a few days, and the cards at the front are always the ones you're most likely to forget.
- "Minimum reviews per day" (40 by default for new decks) tops reviews up when RWKV thinks you remember everything; it's unrelated to a sudden flood.

## The due count changes after every answer, and sometimes goes up. Why?

That's expected. The due count is **a snapshot of right now**: after each answer, RWKV re-estimates the recall of your other cards from how that answer went ("Update the RWKV queue every N answers" in the deck settings defaults to 1, so it recomputes in the background after every answer and the new estimates apply from the next card). Answer better than expected and some cards rise above the target and drop out of the queue on their own; answer worse and more cards fall below it and join.

So 3,000 due doesn't mean you have to answer 3,000 times to clear it: it can fall much faster than one per answer, or go up instead. A jump from 1,000 to 3,000 doesn't mean your actual workload has tripled either.

Treat the due count as a guide, not a number you must bring to zero today: stop when you reach "Reviews per day" and leave the rest for tomorrow. Reviewing less may mean remembering a smaller share of your cards; how to trade review time against retention is your call.

## I remember everything, so why are cards still showing?

Check **Minimum reviews per day** in the deck settings: until you've reviewed that much today, it tops up from the cards with the lowest recall even when every card is above the target. New decks default to 40 (one fifth of the daily review limit); set it to 0 if you don't want this.

## A card's recall is below the target retention, but it doesn't show up. Is that normal?

Usually, yes. Check these first:

- **You're not looking at RWKV's recall.** "Retention" in "Browse" comes from the FSRS forgetting curve (the FSRS-7 memory state kept up to date in the background), not from RWKV. RWKV decks queue only by RWKV's own recall estimate, and the two can be far apart: FSRS may say 60% while RWKV estimates 85%. RWKV's numbers are on the home page's RWKV panel, under "Recall right now" and "Below target".
- **You answered it earlier today.** "Same-day repeats" holds the card until there have been 5 other answers in the same group of decks and 30 seconds have passed. If only the time is left, it shows up on its own; if answers are still missing, answer other cards first.
- **Today's "Reviews per day" is used up** (a parent deck's limit counts too). Eligible cards come out lowest recall first, and anything past the limit waits for tomorrow.
- **The card is suspended or buried** ("Suspend" / "Bury until tomorrow"): it won't show up however low its recall is.
- **You're reviewing a different deck.** A review started from a subdeck only shows cards in that subdeck.

## "Below target" on the home page doesn't match the deck's due count, and two devices differ by a card or two?

"Below target" in the home page's RWKV panel is **how many cards are below the target right now** — a measurement. The deck's due count is **what is actually queued today**: it adds cards topped up by "Minimum reviews per day" and subtracts cards you just answered that are waiting and cards cut by the daily limit. The two numbers are meant to differ.

When two devices differ by a card or two, it's usually a card sitting right on the target line that a tiny time difference pushes across. Also check that both devices use the same **Model size** in the deck settings.

## Does RWKV read what's on my cards?

No. It only reads your review records: which button you pressed, how long it had been since the last review, how long you took to answer, whether the card was in learning or review, and which card, note, deck and preset each answer belongs to. The text, images and audio on your cards are never given to it.

It doesn't "train" on your device either. The model's weights were trained in advance; Fushi just reads your review history in order to update its picture of your memory. So there's no waiting for it to collect enough data or "learn" you first.

## Do reviews in one deck affect other decks?

Yes. RWKV reads every review in every deck of the same profile, and it knows which deck and preset each one came from. That lets it use your overall state (say, a recent slump across the board) while still telling a hard deck from an easy one. It's also why pressing "Again" a lot lowers the recall of other cards in the same deck, as described above.

This is part of why it's accurate, and normally you don't need to separate anything. If you really want two sets of cards not to affect each other at all, put them in different profiles: each profile has its own cards, review history and RWKV state.

## If I go back to FSRS-7 for now, do I lose anything?

No. RWKV decks keep every card's FSRS-7 memory state and due date up to date in the background, so after switching the deck's **Scheduling algorithm** to FSRS-7 it schedules from those due dates. Your review history is kept in full, and if you switch back to RWKV it recomputes from all of it.

## Recommended settings at a glance

| Setting (deck settings) | Recommendation | Why |
|---|---|---|
| Target retention | 60–80%; don't use Anki's default 90% | RWKV's recall doesn't start at 100% and decay; even right after a correct answer it sits near your real pass rate. Set the target above that and cards you just answered are still below it, so the same batch keeps coming back and reviews explode. Forgetting two to four in ten at review time is the normal rhythm |
| Reviews per day | Default 200 answers, 10× the default new cards per day (20); if you change the new card limit, scale this by the same ratio | RWKV's due count changes as you answer and cards keep dropping below the target, so without a cap you may keep going and never stop. The limit is today's stopping point: cards come out lowest recall first; stop when you hit it and leave the rest for tomorrow |
| Learning steps / Relearning steps | Leave empty | Steps are a fixed rule: answer enough times and the card graduates. They're generally only used by due-date schedulers like FSRS. RWKV estimates when a failed card should come back on its own; leaving steps empty hands that timing entirely to it |
| Minimum reviews per day | Default 40, one fifth of the daily review limit. Until you've done this many reviews today, it tops up from the lowest-recall cards even when every card is above the target; set it to `0` if you don't want that | RWKV only updates its estimates from new answers. Right after clearing a backlog, for example, it may show just a dozen or two cards a day; answer too few and it gets no new information, so later cards don't surface either. Answering at least 25–50 lowest-recall cards a day gives it a fresh sample, and the cards that need review start coming through |
