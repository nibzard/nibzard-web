---
title: "Coding a Whole Law in Catala and L4"
description: "All 50 statements of one law run in Catala and in L4. Neither links a power to the rules made under it."
tldr: "An agent wrote all 50 statements of a 2002 law in Catala and in L4. The two give the same value on 113 test cases and 635 grid points. The statements differ in where their inputs come from. Neither language links a minister's power to the rules made under it."
date: 2026-12-09
tags: [LAW, RULES-AS-CODE, CATALA, L4, AGENTS]
draft: false
author: "Nikola Balić"
topics: [Rules as code, legal formalization, Catala, L4, delegated legislation]
entities: [Catala, L4, LegalRuleML, Akoma Ntoso, OpenFisca, Narodne novine]
answers_questions:
  - Can a programming language hold a whole law, including the parts without numbers?
  - What part of a law has no form in current law-as-code tools?
---

My agent said Catala and Lean 4 hold only the parts of a law that compute, such as rates and deadlines. I said every sentence of a law can be code.

We tried [one law from 2002](https://narodne-novine.nn.hr/eli/sluzbeni/2002/136/2196). It has 50 statements. The agent wrote all 50 in Catala 1.3.2, and then in L4 1.6.113.

- 45 are functions, 3 are constants, and 2 describe an input.
- Catala gives the expected value on 111 test cases.
- L4 gives the same value as Catala on 113 test cases and on a grid of 635 input combinations.
- A script checks that each statement is quoted next to its code. A person must check that the code means what the text means.

This is Article 13, paragraph 1 in the file:

````text
## Article 13.*

A taxpayer who is a producer under Article 4,
paragraph 1 of this Law shall be fined for a
misdemeanour from 500.00 to 50,000.00 kuna if they
do not calculate the special tax, do not pay it,
do not pay it within the prescribed time limit,
or do not pay it in the prescribed way.

```catala
declaration scope ProducerOffence:
  input is_producer content boolean
  input did_not_calculate content boolean
  input did_not_pay content boolean
  input paid_after_the_deadline content boolean
  input paid_in_a_wrong_way content boolean
  internal any_breach content boolean
  output offence condition

scope ProducerOffence:
  definition any_breach equals
    did_not_calculate or did_not_pay
    or paid_after_the_deadline or paid_in_a_wrong_way
  rule offence under condition
    is_producer and any_breach
    consequence fulfilled

## The fine. The Act sets a range. The amount in
## the range is a decision of the authority, so it
## is an input.
declaration scope ProducerFine:
  input offence content boolean
  input fine content money
  output fine_from content money
  output fine_to content money
  output fine_in_range condition

scope ProducerFine:
  definition fine_from equals $500.00
  definition fine_to equals $50,000.00
```
````

<small>* Machine translation of the Croatian original, as an example only.</small>

The statements differ in where their inputs come from. The law gives rates, tables and deadlines. The case gives dates, seats and price. A person or another law gives the rest, such as whether a declared value is realistic. The [Jersey drafting office](https://crlp-jerseyldo.github.io/about/rulesascode) calls a provision that needs human judgment "just another input point like any other".

Article 13 says "in the prescribed way". The law does not prescribe it, so this scope has no rule. `catala typecheck` says "declared but never defined".

```text
declaration scope PrescribedWayOfPayment:
  input method content PaymentMethod
  output is_prescribed content boolean
```

## What L4 adds

Catala has no form for an actor, an obligation, a permission, or text. L4 has them. This is the duty of the producer in L4, with a deadline and the fine:

```text
@ref NN 136/2002, Art. 9 (2), Art. 13 (1)
GIVEN regulation IS A Regulation
GIVETH A DEONTIC Party Action
`producer pays the tax` regulation MEANS
  PARTY Producer
  MUST `pay special tax` way PROVIDED `is a prescribed way by` regulation way
  WITHIN 30
  HENCE FULFILLED
  LEST (
    PARTY Producer
    MUST `pay fine` amount PROVIDED amount AT LEAST 500 AND amount AT MOST 50_000
    LEST BREACH BY Producer BECAUSE "no fine from 500,00 to 50.000,00 kuna is paid"
  )
```

The grid found a bug in the Catala model. For a used vehicle of a mission, two exceptions applied: a 50% increase and an exemption. Catala stopped with a conflict. L4 returned a value with no warning, because the first branch of an L4 `BRANCH` wins.

The agent changed each of the 153 constants of the L4 model by one unit, up and down. The test cases caught 150 of the 306 changes. Only the grid caught 154. The last 2 hit a trap of L4: it reads month 0 as January.

## What is missing

Article 12 lets the minister adopt regulations. Any Catala file that includes the law can add rules. Our test file stands for a regulation of the minister. Its content is made up:

````text
> Include: cijeli_zakon.catala_en

```catala
scope PrescribedWayOfPayment:
  definition is_prescribed equals
    match method with pattern
    -- BankTransfer : true
    -- CashAtTheCounter : true
    -- PostalOrder : false
```
````

In L4, a file that imports the law cannot add a rule to it, so the producer's duty takes the regulation as an input. In both languages, the agent wrote the link to Article 12 by hand. Neither language has a form for that link, so no compiler can check that the rules stay within the power.

No lawyer has reviewed the functions. The agent wrote both models from the same reading of the law, so their agreement shows only that they match each other.
