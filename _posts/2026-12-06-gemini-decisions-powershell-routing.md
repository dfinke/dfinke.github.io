---
layout: post
title: "One Ticket, Three Routes, One Useful Label"
date: 2026-12-06 18:00:00 -0500
categories: powershell ai google
tags: [PowerShell, Google, Gemini, Decisions API, PSAIGoogleDecisions]
description: "Use Google's Gemini Decisions API from PowerShell to route a support request to one of your own labels with Get-GoogleChoice."
image: /images/posts/gemini-decisions-powershell-routing.png
---

![A support ticket flows through a compact decision engine and branches toward a billing destination.]({{ '/images/posts/gemini-decisions-powershell-routing.png' | relative_url }})

“I was charged twice for my order and want a refund.”

That message needs a destination. Billing, sales, or technical support? If the only thing your script needs is a label, asking a general chat model to write a paragraph first can be more than the task requires.

Google's [Gemini Decisions API](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/) is built for this kind of bounded choice. Give it the input, the question, and the options your application allows. It returns a selected option with probabilities and confidence instead of generating a response for a person to read.

## Route a ticket from the PowerShell pipeline

The published [PSAIGoogleDecisions module](https://www.powershellgallery.com/packages/PSAIGoogleDecisions) includes `Get-GoogleChoice`, so a choice can fit into an ordinary PowerShell pipeline:

```powershell
"I was charged twice for my order and want a refund." |
    Get-GoogleChoice 'Who should handle this?' billing sales tech
# billing
```

Install the module from the PowerShell Gallery:

```powershell
Install-Module PSAIGoogleDecisions -Scope CurrentUser
```

Set `GEMINI_API_KEY`, import the module, and the command is ready to make requests:

```powershell
$env:GEMINI_API_KEY = 'your-api-key'
Import-Module PSAIGoogleDecisions
```

The labels are the choices the model can return. For this command, each label also serves as its own description. If a request might fit no label, include an `other` option so the model has a sensible way to avoid forcing it into the wrong queue.

## A small command over a purpose-built API

The underlying Gemini Decisions API uses the `gemini-decision-1` model through Google's Gemini Developer API. A named `choice` question includes instructions and a map of allowed labels to descriptions. The API scores those choices and returns the result under the question's name.

`Get-GoogleChoice` wraps that request for the common case: one question, a few labels, and one incoming item. It makes one API request for each item that reaches it in the pipeline and returns the selected label. When I need the confidence, full probability breakdown, a yes/no check, or an ordered score, I can call `Invoke-GoogleDecision` with the question helpers instead.

```powershell
$question = New-GoogleDecisionQuestion -Name route -Type Choice `
    -Instructions 'Which team should handle this request?' `
    -Criteria @{
        billing = 'Charges, invoices, duplicate payments, or refunds'
        sales   = 'Pricing, product information, or buying advice'
        tech    = 'Bugs, errors, or technical problems'
        other   = 'None of these teams is a good fit'
    }

$result = Invoke-GoogleDecision `
    -Input 'I was charged twice for my order and want a refund.' `
    -Question $question

$result.answers.route.choice
$result.answers.route.confidence
$result.answers.route.probabilities
```

That leaves the decision policy with the application. A high-confidence `billing` result might go straight into a queue; an uncertain result can go to a shared triage queue or a person for review. The model chooses among the options you supplied. Your script decides what those choices mean operationally.

## Put a decision where the work happens

`Get-GoogleChoice` is intentionally simple: text enters, a label comes out. It lets a PowerShell script use Google's decision model at the point where the workflow needs to route, classify, or hand off a piece of work.

The module and examples are in [PSAIGoogleDecisions on GitHub](https://github.com/dfinke/PSAIGoogleDecisions), and the package is available as [`PSAIGoogleDecisions` on the PowerShell Gallery](https://www.powershellgallery.com/packages/PSAIGoogleDecisions). For the model's other decision types and multimodal input format, see Google's [Gemini Decisions API announcement](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/) and [developer guide](https://ai.google.dev/gemini-api/docs/decisions).
