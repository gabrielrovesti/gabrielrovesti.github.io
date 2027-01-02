---
title: How to prepare for the Claude Developer Professional exam
description: The exam tests judgement more than memory. Here is what it covers and how to study for it.
ai_draft: true
---

I passed Anthropic's **Claude Certified Developer, Professional (CCDV-P)** in December 2026. This is the short guide I would give a colleague starting today.

## First, check that you can register

Certification is open to [organisations in the Claude Partner Network](https://www.pearsonvue.com/us/en/anthropic.html). If your company isn't a member, you can't sit the exam for now, though the topics are still worth learning.

If you can register, this is the format:

| Detail | The exam |
| :--- | :--- |
| **Questions** | 70 scenarios, of which 60 count |
| **Time** | 120 minutes, so about 1 minute 40 each |
| **Pass mark** | 720, on a scale from 100 to 1,000 |
| **Price** | $175 per attempt, before any partner discount |
| **Valid for** | 12 months, with a free renewal test if you're on time |

The Foundations exam is recommended, not required. Its content is assumed, though, so start there if tool use or prompt caching are new to you.

## Know what it is about

The exam is about keeping a system alive: retries, tracing, incidents, evaluation, cost. Its heaviest topic is production integration and reliability, at 20%.

If you're the one people call when it breaks, it will feel familiar.

## Learn to spot the tempting wrong answer

The official guide includes sample questions, and they are the closest thing to the real exam. The wrong answers sound reasonable: retry more, use a bigger model, write a stricter prompt. The right answer fixes the actual cause.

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
4. **Practise against the clock.** For every mistake, write down why your answer was tempting. That list is your revision.

Check the date on anything you study from: the guides change, and older material still describes the previous version.

## Before you book

- **Your name** must match your ID exactly. You can correct it yourself only once.
- **Accommodations** must be approved *before* you schedule, so ask early if you need them.
- **Failing** means waiting 14 days, then 30, then 90, and paying again each time.
- **Real exam questions are confidential.** Avoid anyone who claims to sell them.

## My study material

I keep everything in [one public repository](https://github.com/gabrielrovesti/ccar-p-ccdv-p-exam-prep): the official guide, notes by topic, practice exams, and guides written by other people. It's unofficial, so when it disagrees with Anthropic's guide, trust the guide.

*Exam details checked on 24 December 2026 against the official guide, version 1.0.*
