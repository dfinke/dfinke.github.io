---
layout: post
title: "PowerShell Robotics Lab: Robots, Mazes, and Turtle Graphics"
date: 2026-12-26 18:47:00 -0500
categories: powershell ai robotics
tags: [PowerShell, AI, Robotics, Logo, Turtle Graphics]
description: "Explore four simulated robot worlds, drive missions from PowerShell, and draw with Logo-style turtle graphics."
image: /images/posts/powershell-robotics-lab-turtle.png
---

![A turquoise turtle graphics rosette drawn in the PowerShell Robotics Lab dashboard.]({{ '/images/posts/powershell-robotics-lab-turtle.png' | relative_url }})

I know virtually nothing about robotics. So naturally, I built a robotics simulator.

OpenAI had reset my usage limits, and another reset was coming the following afternoon. I had a considerable amount of compute available and absolutely no idea what to build. I asked GPT-6.3 Astra for some ideas, and one suggestion caught my attention: build a robotics simulator.

What the hell, let's give it a shot.

A little while later, I had four simulated environments, autonomous navigation, simulated lidar, collision detection, battery management, and a PowerShell module to control it. Watching the robot move around reminded me of Seymour Papert's Logo and turtle graphics, so I asked Astra to add that vocabulary too.

The result is [PowerShell Robotics Lab](https://github.com/dfinke/PowerShellRoboticsLab): a browser-based playground where you can run robot missions, drive with PowerShell, and draw with a turtle. I didn't write the implementation by hand; I used AI to build it and explored the result as it came together.

You can [try the standalone preview](https://snowy-mirage-kt8a.here.now/) in your browser. Choose a world and press **Run mission**. The built-in pilot uses observations to explore and navigate; you don't need an AI model or an account to run it.

## Four worlds, four missions

The lab has four environments, each with a different job for the robot:

- **Warehouse:** collect packages and return them to the charging dock.
- **Maze:** find the exit through corridors the robot has to explore.
- **Mars:** collect samples and return to base, accounting for terrain that uses more battery.
- **Swarm:** watch three robots work in separate zones while sharing what they discover.

You can run a mission, step through it, change the speed, or drive manually. The dashboard shows the robot's position, battery, travel, and impacts as the mission unfolds. You can also turn on **Robot view** to focus on what has been discovered instead of looking at the whole map.

One of my favorite things to try is taking away the lidar during a run. The long-range readings become limited, but proximity sensors are still available. How does that change what the robot can see and how it moves? The lab makes it easy to ask that question and watch what happens.

The simulation uses a grid: each cell represents a metre, and robots move in whole cells and turn in quarter turns. It's a place to experiment with navigation, sensors, and commands, not a model of real-world robot physics.

## Drive a robot with PowerShell

The standalone preview is a good place to explore. To control the simulator from PowerShell, run the local project with PowerShell 7 and a compatible Node.js runtime. From the project directory:

```powershell
Import-Module ./RoboticsLab.psm1 -Force -DisableNameChecking
Start-RobotSimulator
Connect-Robot
Reset-RobotWorld Warehouse

Move-Robot -Distance 5
Turn-Robot -Degrees 90
Move-Robot
Get-RobotStatus
```

The module starts the local bridge if necessary and opens the dashboard. As you issue commands, you can watch the robot respond in the browser. `Get-RobotStatus` brings useful telemetry back to the prompt, including position, battery, and impacts.

You can also ask the built-in pilot to run a mission from PowerShell:

```powershell
Start-RobotMission -DelayMs 160
Export-RobotMission ./warehouse.jsonl
```

The exported mission can be loaded for replay in the dashboard. The project also includes examples of custom policies if you want to try a different approach. Pause the browser pilot before taking manual control: connected tabs and PowerShell share the same simulated world.

## From robots to turtle graphics

Watching a little robot move around a screen brought Logo back to mind. If you've used turtle graphics, the idea is wonderfully direct: move forward, turn, and leave a line behind you. A few commands can make a surprising pattern.

The lab has a turtle canvas with an editor and examples in the browser. With the local bridge running, you can also draw from PowerShell:

```powershell
Start-Turtle

Repeat 36 {
    Repeat 4 {
        Forward 4
        Right 90
    }
    Right 10
}
```

That's a square, repeated with a small turn between each one. Add `PenColor`, `PenWidth`, `PenUp`, and `PenDown` to change how the turtle draws. `Save PNG` in the dashboard keeps an image of the canvas.

Because `Repeat` accepts a PowerShell script block, you can put the commands into your own functions and combine them with the rest of PowerShell. The browser editor supports a smaller Logo-style command language; general PowerShell functions and expressions run in PowerShell.

## One vocabulary, two places to explore

The same simple vocabulary can drive a robot through a world:

```powershell
$null = Reset-RobotWorld Warehouse
PenDown
Forward 4
Backward 1
Right 90
if (ObstacleAhead) { Left 90 }
PenUp
Home
```

There are differences that make sense for each environment. On the turtle canvas, movement can be fractional and turns can use any angle. In the robot worlds, movement uses whole metres and turns use multiples of 90 degrees. The robot stops on contact; `Home` follows a route through observed free cells to the dock. On the canvas, `Home` returns directly to the origin.

For a demo, I can move between them in the same PowerShell session:

```powershell
# Select a robot world.
$null = Reset-RobotWorld Warehouse

# Return to turtle graphics in the existing dashboard tab.
Start-Turtle -NoBrowser
```

`Start-Turtle` clears the canvas for a fresh drawing. The browser view button changes what you see, while these PowerShell commands select where the PowerShell drawing commands go.

## Try it yourself

Start with the [standalone preview](https://snowy-mirage-kt8a.here.now/): run a mission, switch worlds, and try the turtle examples. If you want to drive from the prompt or explore the code, visit the [PowerShell Robotics Lab repository](https://github.com/dfinke/PowerShellRoboticsLab) for the project and setup instructions.

There are plenty of directions to explore from here: write a navigation policy, experiment with sensor faults, compare maze layouts, or make a turtle pattern of your own. The project includes 400 seeded mission runs with replay checks, along with contact and charging tests.

I started with no robotics project in mind. Now I have a little lab where I can ask a question, run a command, and watch what happens. That's a pretty good afternoon of building.
