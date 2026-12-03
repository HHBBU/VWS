export const module1Guide = `# Veloce Wear Simulation: Module 1 Student Guide
*Global Sourcing and Procurement · 55 points · Learning Objective 13.1*

**How to use this guide.** Read the Veloce Wear Introduction first; it explains the company, the three modules and how they connect. Then read this guide before you open Module 1. Each step tells you where to look (Investigate), what to weigh (Think About This) and what to enter (Your Decision). You have **4 practice runs**, and each one shows your score and KPIs. Your **final submission** is graded and locks the module. Due dates are per the dates posted in D2L.

## The Decision This Module

**Veloce Wear** is a fictional premium fast-fashion brand. It designs in Porto, Portugal, cuts, sews, finishes and packs there, and sells through 420 stores in Europe, the USA and Canada, and Asia-Pacific. Like Zara, it wins by getting new designs into stores quickly, without giving up quality or its sustainability commitments. Its mission: *Deliver new designs fast while meeting strict quality and sustainability standards.*

You are a **Global Sourcing Analyst**. Sofia Costa, the Chief Supply Chain Officer, needs a sourcing plan for next month's collection of two products: **SKU A, the Trend Tee** (cotton) and **SKU B, the Core Jogger** (nylon). Porto will not schedule production until the materials are secured.

**The decision:** how much cotton and nylon to buy, from which suppliers, by which transport mode and with how much delivery assurance. **What is at stake:** a total landed cost of roughly €30,000 to €40,000 and whether Porto's production starts on time. **The trade-off:** the cheapest material comes from far away, with long and unreliable lead times and weaker quality and sustainability scores. Nearby suppliers are faster, more reliable and greener, but they cost more per kilogram. No supplier wins on every criterion, so your plan has to choose what to give up.

> **Why it matters next**
>
> - Your forecast becomes Module 2's demand, and your suppliers' reliability decides how often Module 2's factory loses a day to late material. A weak sourcing plan here shows up as a production problem there.

## How You Are Graded

The simulation scores your final submission out of 55 points in five categories. Each category's exact thresholds are in the Full Rubric near the end of this guide.

**Table 1. Module 1 scoring categories**

| Category | Points | What earns the points |
|---|---|---|
| 1. Forecasting and planning | 15 | A forecast close to actual Month 31 demand, with a method that fits each product's pattern |
| 2. Supplier selection (four-criteria score) | 12 | A portfolio that balances lead time, reliability, sustainability and cost |
| 3. Cost and reliability trade-offs | 12 | Low total landed cost and high on-time reliability |
| 4. Mission alignment | 8 | High average quality and sustainability |
| 5. Validity and justification | 8 | Complete material coverage with no errors (5) and a written justification (3) |
| Total | 55 |  |

## Step 1: Forecast Month 31 Demand

The simulation shows **30 months of sales history** for both products (Table 2). Your first decision is a forecast for **Month 31** for each SKU and a **forecasting method** for each. The two products behave differently, so they may need different methods.

**Table 2. Monthly demand history (units)**

| Month | SKU A Trend Tee | SKU B Core Jogger |
|---|---|---|
| 1 | 8,100 | 9,150 |
| 2 | 8,450 | 8,750 |
| 3 | 8,700 | 8,900 |
| 4 | 9,050 | 9,200 |
| 5 | 9,200 | 9,000 |
| 6 | 9,600 | 8,750 |
| 7 | 9,750 | 9,250 |
| 8 | 10,100 | 9,050 |
| 9 | 10,350 | 8,850 |
| 10 | 10,650 | 9,300 |
| 11 | 10,900 | 9,000 |
| 12 | 11,200 | 8,800 |
| 13 | 11,450 | 9,150 |
| 14 | 11,750 | 8,950 |
| 15 | 12,050 | 9,200 |
| 16 | 12,350 | 9,050 |
| 17 | 12,650 | 8,900 |
| 18 | 12,900 | 9,250 |
| 19 | 13,200 | 8,850 |
| 20 | 13,500 | 9,150 |
| 21 | 13,850 | 8,950 |
| 22 | 14,150 | 9,100 |
| 23 | 14,450 | 8,800 |
| 24 | 14,800 | 9,200 |
| 25 | 15,050 | 9,000 |
| 26 | 15,350 | 8,850 |
| 27 | 15,650 | 8,800 |
| 28 | 16,050 | 9,000 |
| 29 | 16,350 | 9,200 |
| 30 | 16,700 | 9,000 |

**Table 3. Forecasting methods in the simulation**

| Method | Fits demand that | How it works |
|---|---|---|
| Linear regression | Rises or falls by a steady amount each month | Fits a straight line through all 30 months and extends it to Month 31 |
| Moving average (4-month) | Moves up and down around a steady level | Averages the last four months |
| Exponential smoothing | Shifts, with recent months mattering most | Weights recent months more heavily than older ones |

> **Investigate**
>
> - Open Module 1 and look at the history chart and table for each SKU. Does demand climb, fall or move within a band?
> - Compare the first months with the last months. How much has each SKU changed?

> **Think About This**
>
> - A moving average trails a trend: if demand climbs every month, the average of the last four months is already behind. Which SKU does that hurt?
> - If you over-forecast, you buy material you do not need; if you under-forecast, Porto runs short. Which error costs Veloce Wear more for a fast-fashion collection?
> - The **Market Intelligence Report** costs €10,000 and narrows how far actual demand can stray from the trend (SKU A from 10% to 7%, SKU B from 6% to 4%). It can lift your forecasting points, but it adds €10,000 to the landed cost that Categories 2 and 3 score. Is the trade worth it?

> **Your Decision**
>
> - Open the **M1 Forecast** sheet of the **Veloce Wear Planning Workbook** (student template, in D2L). It holds the history and a How note for each method. Build each method's Month 31 forecast yourself in the cells marked (your formula), compare them, and record which method fits each product. Then calculate the kilograms to buy.
> - Enter **Forecast A** and **Forecast B** in units, and choose a **method for each SKU**.
> - Decide whether to buy the Market Intelligence Report.
> - After a practice run, check **Forecast Error** in the KPI panel.

> **How the simulation scores the forecast**
>
> - Actual Month 31 demand is drawn around what the 30-month history supports, with a random spread of about 10% for SKU A and 6% for SKU B. The simulation draws **20 possible Month 31s** and averages your error over all of them, so one unusual month cannot decide your score. A forecast you push away from the history to save money raises your error.
> - Forecast error is the gap between actual demand and your forecast, as a percentage of your forecast, averaged over the two SKUs and the 20 months. Because demand varies, even a forecast that fits the history well shows some error; the report narrows that variation.
> - Each run draws new months and new delivery events, so the same plan can score a point or two differently from run to run.

## Step 2: Check Your Material Requirements

Porto buys fabric by the kilogram, not garments. The simulation converts your forecasts into kilograms using each product's bill of materials and a scrap allowance (Table 4), and shows the result under your forecasts as **Calculated Material Requirements**. Calculate it yourself in the workbook's M1 Forecast sheet too, as a check on your understanding.

**Table 4. Bill of materials and scrap allowance**

| Product | Material | Fabric per unit | Scrap allowance |
|---|---|---|---|
| SKU A Trend Tee | Cotton | 0.23 kg | 6% |
| SKU B Core Jogger | Nylon | 0.42 kg | 8% |

> **Your Decision**
>
> - Your supplier lines must add up to **at least 100%** of each requirement. Coverage below 100% for either material costs 1 validity point; below 95% costs 2 more.
> - The figure shown is already rounded up. If you split a material across suppliers, make the lines add up to at least that figure; one kilogram short is below 100%.

## Step 3: Build Your Supplier Portfolio

Eight qualified suppliers can sell you **either material** (Table 5). Four are **nearshore** (Portugal and Turkey) and ship by truck or rail; four are **offshore** (Vietnam and Mexico) and ship by ocean or air. Quality and sustainability are scored out of 5.

**Table 5. Qualified suppliers**

| Supplier | Country | Cotton €/kg | Nylon €/kg | Lead time (days) | On-time rate | Quality | Sustainability |
|---|---|---|---|---|---|---|---|
| PT1 Lusitex Premium | Portugal | 3.55 | 5.10 | 5 | 97% | 4.6 | 4.4 |
| PT2 PortoWeave Organic | Portugal | 3.85 | 5.25 | 6 | 96% | 4.7 | 4.8 |
| TR1 Anatolia Mills | Turkey | 3.20 | 4.95 | 8 | 94% | 4.0 | 3.8 |
| TR2 Bosporus Textiles | Turkey | 3.35 | 5.05 | 9 | 95% | 4.2 | 4.1 |
| VN1 Saigon Spinners | Vietnam | 2.85 | 4.70 | 28 | 88% | 3.6 | 3.2 |
| VN2 Hanoi EcoWeave | Vietnam | 3.05 | 4.85 | 30 | 90% | 3.8 | 4.0 |
| MX1 Monterrey KnitWorks | Mexico | 3.10 | 4.60 | 24 | 91% | 3.7 | 3.5 |
| MX2 Yucatan SustainTex | Mexico | 3.25 | 4.75 | 26 | 92% | 3.9 | 4.2 |

**Table 6. Supplier certifications**

| Supplier | Certifications |
|---|---|
| PT1, TR2, VN2 | ISO 9001, ISO 14001, OEKO-TEX |
| PT2 | ISO 9001, ISO 14001, GOTS, OEKO-TEX |
| TR1, MX2 | ISO 9001, ISO 14001 |
| VN1, MX1 | ISO 9001 |

Certifications are shown for context: ISO 9001 covers quality management, ISO 14001 environmental management, OEKO-TEX tests textiles for harmful substances and GOTS certifies organic fibre. The simulation does not score certifications directly.

**How the portfolio is measured.** Lead time, on-time rate, quality and sustainability are each averaged across your lines, **weighted by kilograms**: a line carrying most of the material counts most. The four-criteria score in Category 2 weighs **reliability 30%, responsiveness (lead time) 25%, sustainability 25% and cost 20%**.

**Number of suppliers.** The reliability criterion gives full credit for **2 to 4 different suppliers**, less for 5 or more and less still for one. Buying cotton and nylon from the same supplier counts as one supplier.

**Volume discounts** apply per line: cotton 2% from 20,000 kg and 4% from 50,000 kg; nylon 2% from 10,000 kg and 4% from 25,000 kg. This collection needs only a few thousand kilograms of each material, so a discount would mean buying far more than you need.

> **Think About This**
>
> - Which single supplier is cheapest? What does it give up on lead time, on-time rate, quality and sustainability?
> - A 4.2 average is the top band for both quality and sustainability. Which suppliers can keep your weighted averages there?
> - Splitting a material across two suppliers spreads the risk. Does a second line also raise your cost or lower your averages?

> **Your Decision**
>
> - Add one line per supplier and material: supplier, material and kilograms.
> - Before you spend a practice run, price the plan in the **M1 Supplier Plan** sheet of the workbook. Its How table tells you what each column needs; build the landed cost, the weighted averages and your coverage yourself, then compare them with Table 9.
> - Check the four-criteria trade-off with the **bubble chart** in Module 1 (cotton cost per kg against quality, with bubble size for sustainability).

## Step 4: Choose Transport and Delivery Assurance

Each line also needs a **transport mode** and an **assurance package**. Nearshore suppliers ship by truck or rail; offshore suppliers ship by ocean or air.

**Table 7. Transport modes**

| Mode | For | Cost per kg | Transit (days) | On-time bonus | CO2 index per kg |
|---|---|---|---|---|---|
| Truck | Nearshore | €0.18 | 2 to 5 | None | 2 |
| Rail | Nearshore | €0.12 | 4 to 8 | +1 point | 1 |
| Ocean | Offshore | €0.08 | 18 to 35 | None | 3 |
| Air | Offshore | €0.95 | 4 to 9 | +2 points | 9 |

**Table 8. Assurance packages**

| Package | Material price | On-time bonus |
|---|---|---|
| Standard | No premium | None |
| Priority | +3% | +4 points |
| Premium | +6% | +8 points |

A line's on-time rate is the supplier's rate plus the transport and assurance bonuses, capped at 99%. For example, TR2 (95%) shipped by rail (+1) with Priority (+4) delivers on time 99% of the time, while VN1 (88%) by ocean with Standard stays at 88%.

The lead-time score uses the **supplier's** lead time in Table 5; the transport mode changes cost, the on-time rate and CO2, not that score. The **CO2 index** (kilograms times the mode's index) appears in your KPIs but is not scored; you report it in your justification.

> **Think About This**
>
> - Rail is both cheaper and more reliable than truck for nearshore suppliers. When would truck still make sense?
> - Air rescues an offshore supplier's reliability, but at about twelve times the ocean cost and three times its CO2. When is that worth paying?
> - Is Priority assurance on an already reliable supplier money well spent, or does it matter more on a weaker one?

## Step 5: Set the Number of Batches

Each line can arrive in **1, 2 or 4 batches**. Every batch adds a **€200 ordering cost**, and every batch is a separate delivery with its own chance of arriving late; each late batch costs a **€500 penalty**. In this simulation more batches never make a delivery more reliable.

> **Your Decision**
>
> - Choose the number of batches for each line. If you choose more than one, explain in your justification what Veloce Wear gains in return.

## Step 6: Read Your KPIs and Iterate

Your **total landed cost** is material (after assurance premiums and any discounts), plus transport, plus €200 per batch, plus €500 per late batch, plus €10,000 if you bought the report. The KPI panel also shows weighted lead time, on-time rate, quality, sustainability, CO2, forecast error and late deliveries.

**Table 9. KPI levels that earn full points**

| KPI | Full points at | Category |
|---|---|---|
| Forecast error | 5% or less | 1 |
| Weighted lead time | Under 8 days | 2 |
| Weighted on-time rate | 96% or higher | 2 and 3 |
| Total landed cost | Under €30,000 | 2 and 3 |
| Weighted quality | 4.2 or higher | 4 |
| Weighted sustainability | 4.2 or higher | 2 and 4 |
| Material coverage | 100% or more of each material | 5 |

No plan earns full points on every line of Table 9; that is the trade-off. A strong plan typically scores about 49 to 52. Use your practice runs to see which criterion each change helps and which it hurts, then keep the plan whose trade-off you can defend.

## Step 7: Write Your Justification

Your justification is part of your submission and is graded. The simulation awards up to 3 points by length (500 characters or more for full points), and your instructor then regrades it. These points can go up or down: a short justification that covers all three required parts can earn full points, and one that is AI-written or leaves out a part loses points.

> **Your justification must include**
>
> - **Your numbers:** your forecasts and methods, total landed cost, weighted on-time rate, quality, sustainability and CO2, taken from your KPI panel.
> - **Your trade-off:** which criterion you gave up for which, and why that fits Veloce Wear's mission.
> - **The link forward:** how your forecast and supplier reliability will affect production in Module 2.

**AI use.** You may use AI only to check grammar and sentence clarity. AI may not choose your decisions, write your justification or supply any number. End your justification with one line stating whether and how you used AI.

## Full Rubric

These are the exact rules the simulation uses. Weighted averages are weighted by kilograms.

**Table 10. Category 1: Forecasting and planning (15 points)**

| Average forecast error | Points |
|---|---|
| 5% or less | 15 |
| Over 5% to 10% | 12 |
| Over 10% to 15% | 9 |
| Over 15% | 6 |
| Bonus: either SKU uses linear regression or exponential smoothing | +1 (maximum 15) |

**Table 11. Category 2: Supplier selection, four-criteria score (12 points)**

| Criterion (weight) | Measure | Bands (points) |
|---|---|---|
| Responsiveness (25%) | Weighted supplier lead time | Under 8 days 3.0; 8 to 18 days 1.8; over 18 days 0.6 |
| Reliability (30%) | Half from number of different suppliers, half from weighted on-time rate | Suppliers: 2 to 4 full, 5 or more 75%, 1 supplier 58%. On-time: 96%+ full, 94%+ 83%, 92%+ 50%, lower 33%. Maximum 3.6 |
| Sustainability (25%) | Weighted sustainability | 4.2+ 3.0; 4.0+ 2.1; 3.5+ 1.2; lower 0.6 |
| Cost (20%) | Total landed cost | Under €30,000 2.4; under €35,000 1.8; under €40,000 1.2; higher 0.5 |
| Category score | Sum of the four, rounded | Maximum 12 |

**Table 12. Category 3: Cost and reliability trade-offs (12 points)**

| Measure | Bands (points) |
|---|---|
| Total landed cost (6) | Under €30,000 6; under €35,000 5; under €40,000 4; higher 2 |
| Weighted on-time rate (6) | 96%+ 6; 94%+ 5; 92%+ 3; lower 2 |

**Table 13. Category 4: Mission alignment (8 points)**

| Measure | Bands (points) |
|---|---|
| Weighted quality (4) | 4.2+ 4; 4.0+ 3; 3.5+ 2; lower 1 |
| Weighted sustainability (4) | 4.2+ 4; 4.0+ 3; 3.5+ 2; lower 1 |

**Table 14. Category 5: Validity and justification (8 points)**

| Part | Rule |
|---|---|
| Validity (5) | Starts at 5. Minus 1 for each problem flagged: a material below 100% coverage, an invalid supplier, material or transport mode, a missing forecast. Minus 2 more if either material is below 95%. Minimum 0 |
| Justification (3) | 500 characters or more 3; 300 or more 2; 150 or more 1. Your instructor regrades these points, up or down (Step 7) |

Your score counts as **points**: Module 1 is worth 55 of the simulation's 165 points.

## Before You Submit

- Each SKU has a forecast and its own method, and you can say why that method fits its history.
- Cotton and nylon are each covered at 100% or more, rounded up.
- You used 2 to 4 different suppliers, and every line has a transport mode, an assurance package and a number of batches.
- You compared at least two different portfolios in your practice runs.
- Your justification has your numbers, your trade-off and the link to Module 2, and ends with your AI-use line.
- You have read your last practice run's KPIs and know which criterion you gave up.

## How Module 1 Feeds Modules 2 and 3

**Table 15. What carries forward**

| Module 1 result | Where it is used | Effect |
|---|---|---|
| Forecast A and B | Module 2 production planning | Becomes Module 2's demand: forecast ÷ 30 units a day over an eight-week plan |
| Weighted on-time rate | Module 2 production | A lower rate means more days when late material cuts Porto's output |
| Weighted lead time | Module 2 context panel | Shown as the material lead time Porto plans around |
| Forecast A and B | Module 3 distribution | Sets the demand your distribution network must serve |

## Key Terms

**Table 16. Key terms**

| Term | Meaning in Module 1 |
|---|---|
| Total landed cost | Everything paid to get material to Porto: material, assurance premium, transport, batch ordering, late penalties and the report |
| Bill of materials (BOM) | The fabric each unit needs: 0.23 kg of cotton per Trend Tee, 0.42 kg of nylon per Core Jogger |
| Scrap allowance | Extra material bought to cover cutting losses: 6% for cotton, 8% for nylon |
| Coverage | Kilograms bought as a percentage of kilograms required, for each material |
| Forecast error | The gap between actual demand and the forecast, as a percentage of the forecast, averaged over 20 simulated months |
| Nearshore / offshore | Suppliers close to Porto (Portugal, Turkey) versus far away (Vietnam, Mexico) |
| On-time rate (reliability) | The chance a delivery arrives on time: supplier rate plus transport and assurance bonuses, capped at 99% |
| Weighted average | An average in which each line counts in proportion to its kilograms |
| Assurance package | A price premium paid to a supplier for more reliable delivery |
| Batch | One delivery of a line's material; each adds €200 and its own risk of a €500 late penalty |
| Multi-criteria decision analysis (MCDA) | Scoring options on several weighted criteria at once; Category 2 uses four |
| CO2 index | Kilograms shipped times the transport mode's emissions index; reported, not scored |
| Market Intelligence Report | A €10,000 study that narrows the spread of actual demand |

---
*Dr. Hasan Uvet, Associate Professor of SCM, Georgia Gwinnett College.*
`;
