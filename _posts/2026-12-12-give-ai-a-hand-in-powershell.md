---
layout: post
title: "Give AI a Hand in PowerShell"
date: 2026-12-12 09:00:00 -0500
categories: powershell ai agents
tags: [PowerShell, AI, PSAISuite, PSFreehand, Agents]
description: "PSAISuite gives PowerShell apps a consistent way to talk to models and handle their tool calls. PSFreehand shows what you can build when your app owns the loop."
image: /images/posts/give-ai-a-hand-in-powershell.png
---

![A developer works at a PowerShell terminal as a robotic hand offers a tool.]({{ '/images/posts/give-ai-a-hand-in-powershell.png' | relative_url }})

PowerShell is where I go to get work done: inspect files, query services, shape data, and connect systems. AI gets more useful when it can work with those same capabilities—and when I decide how it gets to use them.

I've been building [PSAISuite](https://github.com/dfinke/psaisuite) for a while. It gives PowerShell a shared interface to models from different providers. That still matters, but the interesting question for me now is what happens after a model asks to use a tool.

## Give the model a way to act

A model can answer from the prompt alone. Or it can ask to call a function, such as a PowerShell command, and use the result in a later turn. The application around the model decides what that request means and what happens next.

PSAISuite's `Invoke-ModelTurn` handles one provider request. It returns the model's text and any requested function calls to your code. It doesn't execute those calls or impose an agent loop. Built-in adapters currently cover OpenAI Responses, Anthropic Messages, and Google Gemini GenerateContent; you can register another adapter as your needs evolve.

That boundary is useful. Your app can decide how to execute tools, carry conversation history forward, limit what the model can see, and stop or continue the interaction. PSAISuite takes care of translating the model turn across provider APIs, while the application keeps its own shape.

## Put the loop in PowerShell

[PSFreehand](https://github.com/dfinke/PSFreehand) is where I'm exploring that idea. It's a native PowerShell 7 agent loop built on PSAISuite's model-turn interface. The model gets a PowerShell command tool and chooses its workflow; the loop keeps the conversation moving and records an editable transcript.

The point is not to hide PowerShell behind a new framework. The agent works through the shell and its commands, and the project stays close to the environment where I already do the work. The transcript is a file you can inspect and edit. The command loop is PowerShell code you can read.

`New-AgentHarness` is still part of PSAISuite when you want a convenient, built-in way to run a prompt or an interactive tool-using session. PSFreehand gives me a separate place to experiment with a more PowerShell-native loop and its working context.

## Keep the hand on the controls

A tool call is a request from a model, not a permission boundary. In PSFreehand's standard command-line mode, requested commands run in a fresh PowerShell process with the current user's permissions. The tool is not sandboxed. Give an agent only the environment and access you are prepared to let it use, and review the commands and results as you develop your workflow.

The useful design question is not only which model to call. It's also which capabilities to expose, what context to keep, and which parts of the interaction your application should own. PSAISuite provides a consistent model-turn boundary; projects like PSFreehand can build the experience that makes sense on top of it.

## Try the small version

Install PSAISuite and PSFreehand from the PowerShell Gallery:

```powershell
Install-Module PSAISuite -MinimumVersion 0.14.0
Install-Module PSFreehand
Import-Module PSFreehand
```

Ask it to inspect a project with the model and provider you have configured:

```powershell
Invoke-PSFreehand 'Inspect this repository and summarize its purpose' -Model openai:gpt-6-luna
```

Or start an interactive session by running `Invoke-PSFreehand` without a task. The model and provider determine which credentials and tool-calling features are available. PSFreehand requires PowerShell 7 and PSAISuite 0.14.0 or newer.

To use PSAISuite for a single model turn in your own code, pass messages and handle the returned output yourself:

```powershell
$turn = Invoke-ModelTurn -Model openai:gpt-6-luna -Messages @(
    @{ role = 'user'; content = 'What should I inspect first in this project?' }
)

$turn.Output
```

That one call leaves the next move to you. Add tools, decide how to run them, and choose what to send back to the model.

- [PSAISuite source and provider guides](https://github.com/dfinke/psaisuite)
- [PSAISuite on the PowerShell Gallery](https://www.powershellgallery.com/packages/PSAISuite)
- [PSFreehand source and instructions](https://github.com/dfinke/PSFreehand)
- [PSFreehand on the PowerShell Gallery](https://www.powershellgallery.com/packages/PSFreehand)
- [PSAISuite: One PowerShell Interface for Many AI Models]({{ '/powershell/ai/automation/2026/11/09/psaisuite-one-powershell-interface-many-ai-models.html' | relative_url }})
