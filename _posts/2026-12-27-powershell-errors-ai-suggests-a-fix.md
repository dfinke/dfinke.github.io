---
layout: post
title: "PowerShell Errors? AI Suggests a Fix Without You Asking"
date: 2026-12-27 20:58:00 -0500
categories: powershell ai
tags: [PowerShell, AI, PSAutoFix, PSAISuite]
description: "PSAutoFix brings AI-assisted error diagnosis into the PowerShell prompt, with suggestions you can run, edit, copy, or dismiss."
image: /images/posts/psautofix-video.png
---

[![PSAutoFix video thumbnail: PowerShell fixes, in flow.]({{ '/images/posts/psautofix-video.png' | relative_url }})](https://youtu.be/Tq5P43qsKjg)

[Watch the PSAutoFix demo](https://youtu.be/Tq5P43qsKjg)

I spend a lot of time at a PowerShell prompt. Sooner or later, I mistype a cmdlet, reach for a property that isn't there, or send a pipeline a value it can't convert.

Usually the next steps are familiar. Read the error. Figure out what happened. Press the up arrow, edit the command, and try again. Sometimes I copy the error into an AI chat for help.

I wondered what that experience would feel like if the help showed up at the prompt, right after the error, without my having to ask.

That experiment became [PSAutoFix](https://github.com/dfinke/PSAutoFix).

## A typo and a single keystroke

Start PSAutoFix in a PowerShell session:

```powershell
Start-PSAutoFix
```

Then make a mistake:

```powershell
Get-ChlidItem -Name sa*csv
```

PowerShell reports that it can't find `Get-ChlidItem`. PSAutoFix picks up the failure, sends the command and error details to the selected model, and displays its inferred intent and a suggested command.

In my demo, it recognized that I wanted the names of files matching `sa*csv` and suggested:

```powershell
Get-ChildItem -Name sa*csv
```

The spelling changed. The `-Name` parameter and wildcard stayed in place. I pressed **R**, and the corrected command ran in the same console.

I could also have pressed **E** to edit it, **C** to copy it, or Enter to dismiss it. The decision stays with me.

## When the red text isn't the whole story

A typo is easy to understand. I also wanted to see what would happen when a single pipeline produced several different errors:

```powershell
'100','N/A','42.5','unknown','5000000000' | ForEach-Object { [int]$_ }
```

Some values convert, while others fail. PSAutoFix groups the errors from that command into one request and asks the model to consider them together.

An early suggestion eliminated the errors by removing the integer conversion. The command ran, but it no longer did what I had asked it to do. That was a useful reminder that a clean prompt doesn't necessarily mean the problem is solved.

I changed PSAutoFix's instructions to ask the model to infer the intent and preserve the important operations. In the demo, it kept the `[int]` conversion, returned the valid results, and reported the failed conversions. The inferred intent appears above the suggestion so I can check whether the model understood the job before I run anything.

Suggestions can vary, and a convincing explanation doesn't guarantee the command is right. That review step matters, especially when a command changes files or systems.

## Why bring the model to the prompt?

The small interruption is the interesting part to me. When a command fails, I'm already looking at the shell. The command and error are right there. Getting a possible next step in that same moment can save a trip to another window and help me stay with the work.

PSAutoFix uses [PSAISuite](https://github.com/dfinke/PSAISuite) for model calls. The default is `openai:gpt-6-luna`, and you can choose another supported model with `-Model`. Use `-Mode Suggest` if you want to see advice without the action menu.

While it's enabled, failed commands and their error details are sent to the selected provider. A basic filter catches some sensitive patterns, but it can't reliably identify every secret. I stop PSAutoFix before working with private data. Model requests can also incur costs.

This is an early preview. Error detection is best effort, and some errors inside functions or scripts may not be caught. PSAutoFix offers suggestions based on the context it has. It doesn't investigate your filesystem to find missing information.

## Try it

After the module is published to the PowerShell Gallery, install and start it in PowerShell 7.2 or later:

```powershell
Install-Module PSAutoFix -Scope CurrentUser
Start-PSAutoFix
```

The default model needs an OpenAI API key in `OPENAI_API_KEY` or `OpenAIKey`. When you're finished, run:

```powershell
Stop-PSAutoFix
```

Take a look at the [PSAutoFix repository](https://github.com/dfinke/PSAutoFix) for the code and examples, and [watch the short demo](https://youtu.be/Tq5P43qsKjg) to see the flow in action.

The project is an experiment in making the help I reach for available a little closer to the work I'm already doing. I'm curious to see which kinds of errors it helps with—and which ones need more context.
