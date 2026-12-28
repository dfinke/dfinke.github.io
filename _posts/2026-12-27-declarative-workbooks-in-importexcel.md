---
layout: post
title: "A First Look at Declarative Workbooks in ImportExcel"
date: 2026-12-27 10:17:00 -0500
categories: powershell excel
tags: [PowerShell, Excel, ImportExcel]
description: "A first look at describing Excel workbooks with PowerShell hashtables in ImportExcel."
image: /images/posts/importexcel-declarative-workbook.png
---

I've started experimenting with a different way to create Excel workbooks in
PowerShell. The idea is to describe the workbook you want in a hashtable and
let `New-Workbook` take care of creating it.

Here's the first example. It reads sales data from a CSV, creates a named
table, formats the price column as currency, and adds a column chart showing
units by state.

```powershell
$book = @{
    Sheets = @(
        @{
            Name  = 'Sales'
            Data  = (Import-Csv ./sales.csv)
            Table = 'SalesTable'

            Formats = @{
                Price = 'Currency'
            }

            Charts = @(
                @{
                    Type = 'Column'
                    X    = 'State'
                    Y    = 'Units'
                }
            )
        }
    )
}

$book | New-Workbook ./sales.xlsx
```

Here's the spreadsheet from that example.

![Sales worksheet with a formatted table and a column chart of units by state]({{ '/images/posts/importexcel-declarative-workbook.png' | relative_url }})

I like being able to see the shape of the workbook in one place. The sheet,
data, table, formatting, and chart all have names in the declaration. You can
keep the definition in a script, change it, and run it again.

## Try it locally

The experiment is on the
[feature/declarative-workbooks branch](https://github.com/dfinke/ImportExcel/tree/feature/declarative-workbooks).
Clone the repository and load the module from that branch.

```powershell
git clone https://github.com/dfinke/ImportExcel.git
Set-Location ImportExcel
git switch --track origin/feature/declarative-workbooks
Import-Module ./ImportExcel.psd1 -Force
```

For the code above, save the [sample sales.csv]({{ '/assets/importexcel-declarative-workbooks/sales.csv' | relative_url }}) in the
repository directory and run the code from there. You can also run the
[progressive examples](https://github.com/dfinke/ImportExcel/tree/feature/declarative-workbooks/Examples/DeclarativeWorkbooks),
starting with `01-Basic.ps1`. Those examples include their own data.

## This is just the beginning

I'll keep exploring this approach into 2027. I'm especially interested in how
the declaration feels to someone using PowerShell day to day. Which parts read
naturally? What would you change, and what would you want to describe next?

I'm following the conversation in
[GitHub Discussion #1754](https://github.com/dfinke/ImportExcel/discussions/1754).
If you try the branch, I'd love to hear your feedback there.
