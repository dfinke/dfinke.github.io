---
layout: post
title: "What If the Best AI Agent for PowerShell Had One Tool?"
date: 2026-12-12 11:00:00 -0500
categories: powershell ai agents
tags: [PowerShell, AI, Freehand, PSFreehand, PSAISuite]
description: "Microsoft Research's Freehand paper prompted me to try a lighter agent harness in PowerShell: one command surface, model-managed context, and room to work."
image: /images/posts/ai-agent-powershell-workbench.png
---

![A PowerShell prompt opening into data, a reusable script, and a report.]({{ '/images/posts/ai-agent-powershell-workbench.png' | relative_url }})

What if an AI agent did not need a separate tool for every kind of work? What if it could use a capable shell, keep track of its own working context, and decide what to do next?

That question pulled me into [Freehand](https://github.com/microsoft/FreeHand), a Microsoft Research project and paper about giving a model room to act instead of surrounding it with a long list of preset steps. The [paper](https://arxiv.org/abs/2612.02442) describes a deliberately small harness: a shell, an editable transcript the model can manage, and a meter for usage and time.

The interesting idea is not that less structure is always better. The authors report strong results for their tested frontier models, while more guided harnesses can help smaller models. The useful question is where the harness helps the model and where it starts making decisions on the model's behalf.

## Why PowerShell fits

PowerShell is already a workbench. It can inspect files and services, transform structured objects through the pipeline, call APIs, and turn a sequence of commands into a script someone can run again. It connects the agent to an environment many administrators and developers already know.

That makes the shell a broad tool. Instead of building a special integration for every task, the agent can combine the commands and modules available in the current workspace. It can inspect the result of one command and decide what to do with it next.

I saw the value in a real data task. I gave the agent a folder of CSV files and asked it to analyze them, look for correlations and issues, and produce a reusable audit script. It read the data, did the analysis, wrote the script, and explained the findings. I ran the script and got an audit CSV. The useful result was not just an answer in the chat. It was a small piece of automation I could use again.

## A small harness, with PowerShell at the center

[PSFreehand](https://github.com/dfinke/PSFreehand) is my PowerShell 7 implementation inspired by that approach. The model gets one general PowerShell command tool. The conversation lives in an editable transcript, and the loop reports usage and timing as it works.

PowerShell makes the action surface familiar and inspectable. The model can explore with commands, write a script when a task deserves one, and work with the same files and modules I use myself. The transcript is a file, so its working context can be examined and edited instead of being hidden inside a separate memory system.

The other useful piece is model choice. PSFreehand uses [PSAISuite](https://github.com/dfinke/PSAISuite) for model turns. The built-in adapters currently cover OpenAI, Anthropic, and Google Gemini, so the harness is not tied to one model provider. PSAISuite also has a registration path for additional model-turn adapters; a provider is available in PSFreehand when an adapter is registered for it.

That makes it practical to try the same style of harness with different providers and models, using the credentials and access you already have. It also keeps the agent loop focused on running a task rather than owning every provider's API details.

## Let the model work, and keep the work visible

The Freehand idea is a useful counterweight to the urge to add another planner, wrapper, and tool for every new task. A good shell already has breadth. A file-based transcript makes context visible. A usage meter helps make the cost and time legible. Then the model can choose how to put those pieces together.

This does not make command execution harmless. PSFreehand runs PowerShell with the current user's permissions; it is not a sandbox. I use it in a workspace I trust and review what it does.

For PowerShell users, the opportunity is straightforward: give a capable model access to the environment where real work already happens, and let it turn a prompt into commands, analysis, and reusable automation. That is what I want to keep exploring with PSFreehand.

- [Microsoft Research Freehand on GitHub](https://github.com/microsoft/FreeHand)
- [The Freehand paper](https://arxiv.org/abs/2612.02442)
- [PSFreehand source and instructions](https://github.com/dfinke/PSFreehand)
- [PSAISuite source and provider guides](https://github.com/dfinke/PSAISuite)
