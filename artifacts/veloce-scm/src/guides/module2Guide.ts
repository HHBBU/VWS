export const module2Guide = `# Veloce Wear Simulation: Module 2 Student Guide
*Operations Planning and Manufacturing · 55 points · Learning Objective 13.2*

**How to use this guide.** Finish Module 1 first: your forecast and your suppliers' on-time rate carry into this module. Each step tells you where to look (Investigate), what to weigh (Think About This) and what to enter (Your Decision). You have **4 practice runs**, and each one shows your score and KPIs. Your **final submission** is graded and locks the module. Due dates are per the dates posted in D2L.

## The Decision This Module

The material is on its way. Now Porto has to make the collection. You are the **Production Planner** at Veloce Wear's Porto factory, and Sofia Costa needs an **eight-week (56-day) production plan** for the Trend Tee and the Core Jogger, with the capacity, policies and improvements to deliver it.

**The decision:** how many units of each product to make each week, how much capacity to run, how to batch production and how much stock to hold, and whether to invest in the factory's bottleneck, in training or in lean methods. **What is at stake:** a service level of 98% or better and an eight-week operating cost of roughly €90,000 to €130,000. **The trade-off:** more capacity and more stock protect service but cost money every day; less of either saves money but risks stockouts. An investment pays only if it fixes what actually limits output.

> **Why it matters next**
>
> - Your service level carries into Module 3: the lower it is, the less predictable your distribution lead times become.

## How You Are Graded

The simulation scores your final submission out of 55 points in five categories. The exact rules are in the Full Rubric near the end of this guide.

**Table 1. Module 2 scoring categories**

| Category | Points | What earns the points |
|---|---|---|
| 1. Performance | 20 | Service level (10) and total cost against your capacity mode's target (10) |
| 2. Sales and operations plan | 10 | An eight-week plan close to expected demand |
| 3. Bottleneck and capacity decision | 10 | Finding the work center that limits output and choosing the right improvement |
| 4. Lean, quality and layout | 10 | Training, layout, flow and lean choices |
| 5. Justification | 5 | A written justification with your numbers, your trade-off and an MRP example |
| Total | 55 |  |

## Step 1: Read Your Starting Point

Module 2 opens with a banner of your Module 1 results. Two of them drive this module.

**Table 2. What Module 1 sets for Module 2**

| Module 1 result | Effect in Module 2 |
|---|---|
| Forecast A and B | Daily demand = forecast ÷ 30. Example: a forecast of 15,000 means about 500 units a day, 3,500 a week. Actual daily demand varies around that level, by about 15% for SKU A and 10% for SKU B. |
| Weighted on-time rate | Each day there is a chance that late material cuts that day's output in half. At 97% on time, about 3 days in 100 are disrupted; at 90%, about 10. |
| Weighted lead time | Shown for planning; use it in your MRP example (Step 8). |

> **Your Decision**
>
> - Enter your two forecasts in the **M2 Production Plan** sheet of the **Veloce Wear Planning Workbook** (student template, in D2L) and calculate your daily, weekly and eight-week demand there.

## Step 2: Build the Eight-Week Plan

Your **sales and operations plan (S&OP)** is the number of units of each product you schedule each week, for eight weeks. The factory spreads each week's plan evenly over its seven days.

> **Investigate**
>
> - In the workbook, compare your weekly demand with the plan the simulation pre-fills. Is the pre-filled plan above or below your demand?

> **Think About This**
>
> - Category 2 compares your eight-week total with expected demand: within 5% earns full points. Why might a planner still choose a plan that rises or falls week to week?
> - Producing more than demand builds stock you pay to hold, and anything left above your safety stock at the end is marked down. Producing less means stockouts. Which costs more per unit (Table 5)?

> **Your Decision**
>
> - Enter eight weekly quantities for SKU A and for SKU B in the simulation's S&OP planner, and the same numbers in the workbook.
> - In the workbook, calculate your plan as a percentage of eight-week demand and check that it is **within 5%**, and that every week is **within weekly capacity**.

## Step 3: Choose the Capacity Mode

**Table 3. Capacity modes**

| Mode | Output per day | Cost per day | Cost target for Category 1 |
|---|---|---|---|
| Standard | 800 units | €480 | €105,000 |
| Overtime | 1,050 units | €680 | €115,000 |
| Two-shift | 1,500 units | €990 | €135,000 |

Output per day is the most the plant can make before any bottleneck upgrade (Step 5). The cost score compares your **total cost** with the **target for the mode you chose**: at or below 105% of the target earns full cost points.

> **Think About This**
>
> - Your daily demand is the sum of both products. Can Standard mode keep up with it without help?
> - Overtime costs €200 a day more than Standard, about €11,200 over the 56 days. Is there a one-time investment that buys the same output for less (Step 5)?

## Step 4: Set Lot Size, Priority and Safety Stock

**Table 4. Lot-size options**

| Lot size | Changeovers per week | Production lost to changeovers |
|---|---|---|
| Small | 14 | 8% |
| Medium | 7 | 4% |
| Large | 3 | 2% |

Each changeover costs **€800**, adjusted by your layout and flow choice (Step 6), for eight weeks. Smaller lots switch products more often, which costs money and output.

**Table 5. Inventory costs in the simulation**

| Cost | Amount | When it applies |
|---|---|---|
| Holding | €0.15 per unit per day | Every unit in stock at the end of each day |
| Stockout | €5 per unit | Every unit of demand you cannot fill |
| Markdown | €12 per unit | Ending stock above your safety-stock level on day 56 |

**Safety stock** sets the buffer you start with: 3, 6 or 9 days of average demand. A bigger buffer protects against slow days but costs holding every day and markdown at the end.

The **priority rule** decides which product gets capacity on a day when the plan exceeds output: a proportional split, SKU A first or SKU B first. It changes nothing on days within capacity.

> **Your Decision**
>
> - Choose a lot size, a priority rule and a safety-stock level. Say in your justification why each fits a fast-fashion collection.

## Step 5: Find and Fix the Bottleneck

Every unit passes through four work centers. The **bottleneck** is the one your plan loads most heavily; it limits what the whole plant can make. Table 6 gives the minutes each unit needs and the minutes each work center has on a standard shift.

**Table 6. Work-center data**

| Work center | Minutes per unit, SKU A | Minutes per unit, SKU B | Minutes available per day |
|---|---|---|---|
| Cutting | 0.8 | 1.1 | 1,500 |
| Dyeing | 0.7 | 1.0 | 1,400 |
| Sewing | 3.2 | 4.8 | 3,100 |
| Packaging | 0.5 | 0.7 | 1,100 |

In the workbook, calculate each work center's **load**: the minutes your eight-week plan needs divided by the minutes available over 56 standard days. Load above 100% means the plan needs more than the work center has.

**Table 7. Improvement options**

| Option | Cost | Output gain on that work center |
|---|---|---|
| No improvement | €0 | None |
| Modify cutting / buy cutting table | €18,000 / €42,000 | +20% / +45% |
| Modify dyeing / buy dye line | €26,000 / €65,000 | +20% / +45% |
| Modify sewing / buy sewing module | €22,000 / €95,000 | +20% / +50% |
| Modify packaging / buy packing line | €14,000 / €30,000 | +20% / +45% |

An upgrade raises the plant's daily output **only if it is on the most loaded work center**; upgrading any other work center adds cost and no output. The cost counts in your total cost once.

> **Think About This**
>
> - Which work center does your plan load most? By how much is it over or under 100%?
> - Is the smaller upgrade enough to bring that load under control, or do you need the larger one? What does the larger one cost you if the smaller one would do?

> **Your Decision**
>
> - Choose one improvement option. After a practice run, check **True Bottleneck**, the work-center loads and **Weekly Output Capacity** in your results.

## Step 6: Training, Layout and Lean

**Table 8. Training options**

| Option | Cost | Effect in the simulation |
|---|---|---|
| None | €0 | None |
| Six Sigma Green Belt team training | €7,500 | Scrap 20% lower; production lost to changeovers about 10% lower |
| Six Sigma Black Belt improvement project | €16,000 | Scrap 35% lower; production lost to changeovers about 18% lower |

**Table 9. Layout and flow combinations**

| Layout + flow | Changeover cost |
|---|---|
| Functional layout + cellular flow | 20% lower |
| Product layout + cellular flow | 10% lower |
| Functional layout + batch flow | Unchanged |
| Product layout + batch flow | 10% higher |

**Table 10. Lean options**

| Option | Cost | Effect in the simulation |
|---|---|---|
| None | €0 | None |
| 5S and visual management | €3,000 | Holding cost 3% lower |
| Poka-yoke devices | €6,500 | Quality at the source; no cost effect is modeled |
| Andon lights | €4,500 | Recovers part of the output lost on disrupted days |
| Poka-yoke and andon bundle | €10,000 | Both of the above, plus holding cost 3% lower |
| Lean flow package (kanban, standard work, visual control) | €12,000 | Holding cost 25% lower; recovers a little output on disrupted days |

The **Scrap/Rework Cost** KPI shows what defects cost at your training level. It is reported for your analysis and is not added to total cost. Category 4 awards points for these choices (Table 15).

> **Think About This**
>
> - Which of these choices change your costs, and which only earn Category 4 points? Is each one worth its price to Veloce Wear, not just to your score?

## Step 7: Read Your KPIs and Iterate

**Total cost** is capacity cost (cost per day × 56) plus holding, changeovers, stockouts and markdown, plus every investment you chose (bottleneck, training, lean). **Service level** is the share of demand filled from stock.

**Table 11. KPI levels that earn full points**

| KPI | Full points at | Category |
|---|---|---|
| Service level | 98% or higher | 1 |
| Total cost against your mode's target | 105% of target or less | 1 |
| Eight-week plan against demand | Within 5% | 2 |
| Bottleneck | Right work center, right-sized fix | 3 |
| Capacity utilization | Shown for analysis; not scored |  |

A strong plan typically scores about 52 to 55. Use your practice runs to change one decision at a time and watch which KPI moves.

## Step 8: Write Your Justification

Your justification is part of your submission and is graded. The simulation awards up to 5 points by length (500 characters or more for full points), and your instructor then regrades it. These points can go up or down: a short justification that covers all three required parts can earn full points, and one that is AI-written or leaves out a part loses points.

> **Your justification must include**
>
> - **Your numbers:** your weekly plan against demand, capacity mode, service level, total cost against target and the bottleneck's load, from your KPI panel and the workbook.
> - **Your trade-off:** what you gave up for what (capacity against stock, investment against daily cost), and why it fits a fast-fashion collection.
> - **One MRP example per product:** when production needs the material and when the order must be released, using your Module 1 lead time. Example: if week 3 needs 2,000 Core Joggers and nylon takes 6 days, the nylon order is released 6 days before week 3 starts.

**AI use.** You may use AI only to check grammar and sentence clarity. AI may not choose your decisions, write your justification or supply any number. End your justification with one line stating whether and how you used AI.

## Full Rubric

These are the exact rules the simulation uses.

**Table 12. Category 1: Performance (20 points)**

| Measure | Bands (points) |
|---|---|
| Service level (10) | 98%+ 10; 95%+ 8; 92%+ 7; lower 5 |
| Total cost ÷ your mode's target (10) | 105% or less 10; 110% or less 8; 115% or less 7; higher 5 |

**Table 13. Category 2: Sales and operations plan (10 points)**

| Eight-week plan ÷ expected demand | Points |
|---|---|
| 95% to 105% | 10 |
| 90% to 110% | 8 |
| Further away | 6 |

**Table 14. Category 3: Bottleneck and capacity decision (10 points)**

| Your choice | Points |
|---|---|
| Upgrade on the most loaded work center | 10 |
| Larger upgrade (+45% or +50%) on it while its load is 125% or less | 7 |
| Upgrade on another work center loaded within 10% of the most loaded one | 6 |
| Upgrade on any other work center | 3 |
| No improvement, most loaded work center at 90% or less | 10 |
| No improvement, most loaded work center above 90% up to 100% | 6 |
| No improvement, most loaded work center above 100% | 2 |

Category 3 uses your plan and the standard-shift minutes in Table 6, whatever capacity mode you choose; the workbook's load column uses the same calculation.

**Table 15. Category 4: Lean, quality and layout (10 points, maximum 10)**

| Choice | Points |
|---|---|
| Functional layout | 2 |
| Cellular flow | 2 |
| Any training | 3 (no training: 1 if service level is 95% or higher, otherwise 0) |
| Lean option | Poka-yoke, bundle or lean flow 3; andon 2; 5S 1; none 0 |

**Table 16. Category 5: Justification (5 points)**

| Length | Points |
|---|---|
| 500 characters or more | 5 |
| 300 or more | 4 |
| Shorter | 2 |

Your instructor regrades the justification points, up or down (Step 8). Your score counts as **points**: Module 2 is worth 55 of the simulation's 165 points.

## Before You Submit

- Your eight-week plan is within 5% of expected demand, and no week exceeds weekly output capacity.
- You know which work center is the bottleneck and why your improvement choice fits its load.
- Your capacity mode and investments are the cheapest combination you found that still reaches 98% service.
- You can say what each training, layout and lean choice changes, and why it is worth its cost.
- Your justification has your numbers, your trade-off and one MRP example per product, and ends with your AI-use line.

## How Module 2 Feeds Module 3

**Table 17. What carries forward**

| Module 2 result | Effect in Module 3 |
|---|---|
| Service level | Below 100%, distribution lead times stretch and become less predictable; the lower the service level, the bigger the stretch |
| Your Module 1 forecast | Still sets the demand your distribution network must serve |

## Key Terms

**Table 18. Key terms**

| Term | Meaning in Module 2 |
|---|---|
| Sales and operations plan (S&OP) | The weekly production quantities for each product over the eight weeks |
| Capacity mode | How many hours the plant runs: Standard, Overtime or Two-shift |
| Bottleneck | The work center your plan loads most; it limits the whole plant's output |
| Load (utilization) | Minutes a plan needs at a work center divided by the minutes it has |
| Standard minutes per unit | The time one unit needs at a work center |
| Lot size | How much of one product is made before switching to the other |
| Changeover | Switching a line from one product to the other; costs money and output |
| Safety stock | Days of average demand held as a buffer against variation |
| Service level | The share of demand filled from stock |
| Markdown | The cost of selling excess stock at a discount after the season |
| Material requirements planning (MRP) | Working back from when production needs material to when it must be ordered |
| Poka-yoke | Mistake-proofing devices that stop defects at the source |
| Andon | Signal lights that let workers stop and fix a problem quickly |
| Cellular flow | Small dedicated cells that move a product from step to step without waiting in batches |

---
*Dr. Hasan Uvet, Associate Professor of SCM, Georgia Gwinnett College.*
`;
