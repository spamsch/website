---
title: "Mercedes-Benz PLM.AI: The Integration Work Behind AI-Ready Product Data"
description: "Mercedes-Benz is building an AI-native backbone for product development. I work on the integration architecture and the AI approach, where it gets decided whether AI has data it can trust."
draft: false
external: false
date: 2026-12-29
order: 0
tags:
  - project
  - ai/ml
  - enterprise-architecture
---

Make one part of a car lighter and you change its cost, its crash behaviour, the software around it and the way it is built. Mercedes-Benz wants AI agents to look at all of that at once. For that to work, the facts have to be connected first.

That is the idea behind PLM.AI, which Mercedes-Benz [announced in October 2026](https://group.mercedes-benz.com/technology/digitalisation/artificial-intelligence/plm-ai.html): one backbone for product data across development, procurement, production, sales and after-sales. The company is investing around half a billion euros and expects development time to fall by up to 30 percent. CONTACT Software provides the core PLM layer, Siemens the design, simulation and digital validation side. Mercedes-Benz defines the target architecture, the data models and the governance itself.

I work on the integration architecture, and I design the AI approach that builds on it.

## Why integration decides what AI can do

An AI agent reads whatever it is given. If two systems disagree about a part, it will pick one and sound certain. A person who has worked there for fifteen years knows which system to believe. The agent doesn't, unless somebody has written it down and built it in.

So the questions I care about most on work like this sound almost clerical:

- **Who owns this fact?** Every piece of product data needs one system with the authority to change it. Everything else holds a copy and should know that it does.
- **What does it mean on the other side?** Two systems can use the same word for different things. The translation belongs in one visible place, where it can be tested.
- **What happens while old and new run together?** Large companies don't switch over on a Sunday night. For a long time both worlds are live, and the people using the data shouldn't need to know which one answered.
- **When does the workaround end?** Temporary interfaces have a way of celebrating their tenth birthday. I want an end date on each one before it is built.

None of this looks good in a demo. It does settle whether the demo survives contact with the company.

## What I bring to it

I've spent most of my career where a new platform meets systems nobody can switch off: [SAP landscapes](/blog/sap-clean-core-reality-check), [a tennis tour that needs its rankings every Monday](/blog/wta-baseline-modernization), [ships' emails that no parser could agree on](/blog/shell-eta-exchange). The scale at Mercedes-Benz is different. The questions are familiar.

The programme is still running, so this is a description of the work and not a results page. The figures above are Mercedes-Benz's own published expectations. The views on integration are mine.
