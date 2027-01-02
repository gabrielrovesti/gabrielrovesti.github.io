---
title: My experience with the Claude Professional exams
description: What Developer and Architect were like for me, and how I would prepare for either.
ai_draft: true
date: 2027-01-02
---

Over the Christmas holidays I sat two exams by Anthropic: **Claude Certified Developer, Professional** on 28 December 2026 and **Claude Certified Architect, Professional** on 2 January 2027.

They were two very different experiences. I'm sharing both because people deserve some objective context before they decide.

*Everyone who sits these exams agrees not to reveal the questions, answers or scenarios. I describe my experience and what the public guides say, nothing else.*

## First, check that you can register

Certification is open to [organisations in the Claude Partner Network](https://www.pearsonvue.com/us/en/anthropic.html). If your company isn't a member, you can't sit the exam for now, though the topics are still worth learning.

If you can register, the two exams share a format:

| Detail | Both exams |
| :--- | :--- |
| **Questions** | 70 scenarios, of which 60 count |
| **Time** | 120 minutes, so about 1 minute 40 each |
| **Pass mark** | 720, on a scale from 100 to 1,000 |
| **Price** | $175 per attempt, before any partner discount |
| **Valid for** | 12 months, with a free renewal test if you're on time |

## My experience with Developer

Developer is about keeping a system alive: retries, tracing, incidents, evaluation, cost. Much of that is familiar from supporting software at work.

It went better than I expected: I scored 766, and 720 is the pass mark. I used the full two hours, like this:

| Minutes | What I did |
| :--- | :--- |
| **0 to 60** | Answered all 70 questions once |
| **60 to 90** | Went back to the ones I doubted |
| **90 to 120** | Reviewed the rest, until time and energy ran out |

I got back to about 55 of the 70. My practice tests had pointed to the real risk: across five of them I left 78 questions out of 350 blank, and got only 5 wrong. I didn't need to know more. I needed to answer everything.

## My experience with Architect

Architect is about choosing the right system: which pattern, which platform, which risks. I had prepared more for this one, and I still found it considerably harder. I didn't get the certification this time.

The text was so dense that even reading it eight or nine times wasn't enough. But that isn't the whole story, because I also had gaps. I did best in the topics that overlap most with Developer: evaluation, integration and developer productivity. I was weakest in prompting and context, in governance and risk, and in working with stakeholders.

My mock exams hadn't warned me: two days earlier I had scored 58 out of 60 on a full one, against the clock. They are good practice, not proof that you're ready.

This is one person's experience, not a verdict on the exam.

## What I would tell a colleague

- **Start with the exam closest to your job.** Developer is for the people called when a system breaks, Architect for the people called before it's built.
- **Consider Foundations first.** It's recommended, not required. I went straight to Professional.
- **Study for each one separately.** Doing well in the first didn't carry over to the second.
- **Practise with questions from several sources.** Choose ones you haven't seen, and always work against the clock.

I don't plan to sit Architect again for now. The holidays gave me time to study, and I won't have that again soon.

## Learn to spot the tempting wrong answer

The official guides include sample questions. In the Developer ones, the wrong answers sound reasonable: retry more, use a bigger model, write a stricter prompt. The right answer fixes the actual cause.

One example is a service that retries every failure in the same way. That is a mistake, because the failures are different:

```python
try:
    response = client.messages.create(**request)
except anthropic.RateLimitError:
    wait_and_retry()     # Too many requests
else:
    if response.stop_reason == "max_tokens":
        raise_the_limit()  # Cut short
    elif response.stop_reason == "refusal":
        handle_refusal()   # Declined
```

Only the first one is fixed by waiting. Repeat the second unchanged and it gets cut short again. The last two aren't even errors: they arrive as successful responses, so you have to [check why Claude stopped](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons).

Three questions help with most scenarios:

1. **What exactly is failing?** Separate the causes before choosing a fix.
2. **Can I trust the measurement?** If an AI judge disagrees with people, fix the judge before letting it approve releases.
3. **Is the limit enforced?** "Never email customer data" in a prompt is a request. A list of allowed recipients is a control.

## A study plan

1. **Read the official guide.** Mark each objective as "I've done it", "I've read about it" or "new to me".
2. **Build one small agent.** Give it a tool, record its traces, write a few tests, then break it on purpose. This turns the second group into the first.
3. **Study by weight.** Begin with the heaviest topics you marked as new.
4. **Practise against the clock, and leave nothing blank.** For every mistake, write down why your answer was tempting. That list is your revision.

Check the date on anything you study from. The Architect guide changed on 7 December 2026, and older material still describes the previous version.

## Before you book

- **Your name** must match your ID exactly. You can correct it yourself only once.
- **Accommodations** must be approved *before* you schedule, so ask early if you need them.
- **If you don't pass,** you wait 14 days, then 30, then 90, and pay again each time.
- **Real exam questions are confidential.** Avoid anyone who claims to sell them.

## My study material

I keep everything in [one public repository](https://github.com/gabrielrovesti/ccar-p-ccdv-p-exam-prep): the official guides, notes by topic, practice exams, and guides written by other people. It's unofficial, so when it disagrees with Anthropic's guide, trust the guide.

*Updated on 2 January 2027, after both exams. Details checked against the Developer guide 1.0 and the Architect guide 1.1.*
