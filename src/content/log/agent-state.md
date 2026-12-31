---
title: "Kill the Sandbox. Keep the Agent."
description: "I moved a personal agent between two disposable computers. The interesting part was figuring out what to pack."
date: 2026-12-31
tags: [AI, AGENTS, SQLITE, SANDBOXES]
draft: true
author: "Nikola Balić"
topics: [Persistent agent state, Portable workspaces, Agent skills]
entities: [Walnut, SQLite, Daytona, Docker]
---

In one of the transfer tests for Walnut, row 17 became row 1.

The data was there. The database opened fine. If you asked for everything in the table, you got everything in the table. I'd have happily called that a successful transfer.

Except what if the agent had written a little program that comes back every Friday to check on row 17?

I've been building a personal agent called Walnut. At some point I decided I should be able to pick the whole thing up, put it on another machine and continue where I left off. I figured I'd be done with that part fairly quickly.

It's SQLite. You copy a file. How hard can it be?

## I used to worry about the computer

In February 2025, I was sitting in the audience at AI Engineer in New York, writing [a piece for Daytona](https://www.daytona.io/dotfiles/ai-agents-need-a-runtime-with-a-dynamic-lifecycle-here-s-why). I'd joined Daytona in 2023 and was helping figure out our pivot from cloud development environments to runtimes for AI agents.

There's a sentence in there that I keep coming back to.

> AI agents aren't just code—they're stateful applications that need specialized infrastructure.

I spent a lot of time thinking about the second half of that sentence.

Lately I've been stuck on the word *stateful*.

Say I give an agent a computer. It spends six months doing stuff for me. Tomorrow I want to give it a different computer. What do I have to take with me?

My current answer is that **state is the most useful primitive for building a personal agent**. I'm still figuring out what belongs in it.

## A very small museum

Walnut is the app. A Nut is the agent. Yes, I went ahead with the naming.

```sh
walnut hatch museum.nut
walnut --db museum.nut
```

A `.nut` file is a SQLite database. You can open it with the same tools you'd use to poke around any other SQLite database.

For a running example I've been using a museum of things found on the street. The first exhibit is a brass key found at the last tram stop in Dubrava, Zagreb.

Now imagine I bring in another brass key from the same tram stop.

You'd probably ask me if I'm trying to catalog the same key twice. Fair question. This one has a red thread tied through it.

What I'd like to be able to tell the curator is something along the lines of “You know what, we should probably start recording distinguishing marks.”

I love how much software is hiding in that sentence.

There's a change to the catalog. We need somewhere to put the marks. There's a change to how we take in an object. We should ask about them. There's also a small problem with every object already in the museum. Did the first key have a distinguishing mark? Did anyone check?

The temptation is to go back and fill all the empty fields with “none.” Congratulations, we've just fabricated the history of the entire museum.

I'd like to make that correction once. And I'd like to be able to open the file six months later and see what, if anything, changed as a result.

## What actually made the trip

Here's the decidedly less magical version I tested.

I put a plain key in a table in one Docker container. I gave it row 17 on purpose. Then I wrote a little SQLite view to flag objects that someone should look at before adding them to the collection.

```sql
CREATE VIEW review AS
SELECT f.rowid, c.mark AS incoming, f.mark AS existing
FROM candidate AS c
JOIN finds AS f USING (item, location);
```

That's the extent of the intelligence in this experiment. I wrote the query myself.

I exported the Nut, let Docker remove the container and started another one. Both had networking disabled. Both had the same build of Walnut. The only thing the second container got from the first was the exported file.

I added the key with the red thread in the second container and queried the view.

```text
17    red thread    plain
```

The catalog made the trip. So did the little bit of software that knows when to pull something out of the catalog for review.

This is an incredibly elaborate way to discover that SQLite works.

Except for that thing with row 17.

An earlier transfer test used `VACUUM`. SQLite [can renumber rows](https://sqlite.org/lang_vacuum.html) when a table has no explicit `INTEGER PRIMARY KEY`. In that test, row 17 became row 1.

If I were designing the catalog myself, I'd give every exhibit an explicit ID and go fishing. But the whole premise of Walnut is that I don't design every table. The agent can create tables, write queries against them and save those queries for later. By the time I get around to moving the file, I have very little idea what depends on what.

So now the transfer test checks for 17.

## What I'd rather leave behind

My first instinct was to take a full backup. I still want one of those. I also quite like the idea of handing a copy of the museum to a friend without paying for his model calls for the rest of my life.

Those are two different operations.

```sh
walnut export museum.nut away.nut
walnut inspect away.nut
```

In the build I'm working on, export strips out the stored provider credentials and server connections. The copy still has conversations, files and executable code. Treat it as private.

Then there's the question of what happens if I copy an agent that's halfway through sending something.

Did it send it? Is it going to try again? Do I now have two little idiots waking up at 8 a.m. to send the same email?

For now, Walnut refuses to export if there's unresolved work or an active schedule. I'm quite happy with “no” as a first implementation.

## Did it learn anything?

In [Optimizing Skills](/optimizing-skills) I complained that agents start from zero every time. In [Bash Owns the Loop](/wrappers) I went on to argue that the worker should be short-lived.

I still want both things. I want to be able to kill the worker whenever I feel like it. I also want the work we did together on Tuesday to make Friday cheaper.

[Ishaan Sehgal makes the case for keeping the log](https://www.youtube.com/watch?v=UPwGaM2MKHY). I want to keep the little programs that come out of those conversations, too.

There's a bit in [swyx's essay on AI systems engineering](https://latent.space/p/aisys/) about giving a system access to feedback and the ability to change its own structure. The museum is about the smallest example I can think of where I can actually check whether that happened.

Here's the experiment I want to run next. Give three curators the same catalog and the same model. One gets the catalog alone. One also gets my written correction. The third gets the correction and a procedure the agent wrote after I corrected it.

Give them a bunch of objects they haven't seen. Slip in the same object twice. Include two genuinely different objects that look alike. Leave a few descriptions deliberately incomplete.

Count how often they merge two different objects. Also count how often they need me. I can get the first number down to zero by having the bloody thing ask me about every single key.

If a sentence works just as well as a program, I'll take the sentence. It's a lot easier to maintain.

But if the program wins, I'd like to keep it. I paid for it. Probably several times.

And that's the part of personal computing I'm interested in again. Somewhere on my laptop there should be a file full of all the little things I've taught my computer to do for me over the years.

I'd like to take that file to my next computer.
