export const module3Guide = `# Veloce Wear Simulation: Module 3 Student Guide
*Distribution Network and Inventory Policy · 55 points · Learning Objective 13.3*

**How to use this guide.** Finish Modules 1 and 2 first: your forecast sets Module 3's demand and your Module 2 service level affects its lead times. Each step tells you where to look (Investigate), what to weigh (Think About This) and what to enter (Your Decision). You have **4 practice runs**, and each one shows your score and KPIs. Your **final submission** is graded and locks the module. Due dates are per the dates posted in D2L.

## The Decision This Module

The collection is made. Now it has to reach 420 stores on three continents. You are Veloce Wear's **Distribution Planner**, and Sofia Costa needs a distribution network and an inventory policy for the next **90 days**.

**The decision:** where to hold stock (Porto only, or Porto plus regional distribution centers), how to ship to customers, and when and how much to reorder. **What is at stake:** a fill rate of 94% or better and a 90-day distribution cost of roughly €190,000 to €720,000, depending on the network. **The trade-off:** more distribution centers bring stock closer to customers and shorten lead times, but each one costs tens of thousands of euros a week. Faster shipping costs more and emits more carbon. Too little stock means lost sales; too much means holding costs and end-of-season markdowns.

> **This is the last module**
>
> - Module 3 closes the chain you built: your Module 1 forecast sets its demand, and your Module 2 service level sets how predictable its lead times are.

## How You Are Graded

The simulation scores your final submission out of 55 points in four categories. The exact rules are in the Full Rubric near the end of this guide.

**Table 1. Module 3 scoring categories**

| Category | Points | What earns the points |
|---|---|---|
| 1. Performance | 30 | Fill rate (20) and total cost against your network's target (10) |
| 2. Inventory math | 15 | Order quantity (6), reorder point (5) and safety stock (4) close to the formula-based reference |
| 3. Policy quality and reasoning | 8 | Network choice for the fill rate you achieve (5) and a written justification (3) |
| 4. Validity | 2 | A reorder point and order quantity that make sense |
| Total | 55 |  |

## Step 1: Read Your Starting Point

**Table 2. What Modules 1 and 2 set for Module 3**

| Earlier result | Effect in Module 3 |
|---|---|
| Forecasts A and B (Module 1) | Daily demand for both products together = (forecast A + forecast B) ÷ 30. Actual demand varies from day to day around that level. |
| Service level (Module 2) | Below 100%, replenishment lead times stretch: the longest possible lead time grows by 2% for each point of service below 100%. |

Module 3 plans **one combined stock** of both products. You set one reorder point and one order quantity for the two together.

> **Your Decision**
>
> - Enter your two forecasts in the **M3 Inventory Policy** sheet of the **Veloce Wear Planning Workbook** (student template, in D2L) and calculate your daily and annual demand there.

## Step 2: Choose the Distribution Network

**Table 3. Network options**

| Network | Distribution centers | DC cost per week | Replenishment lead time | Transport per unit ordered | CO2 per unit ordered | Cost target for Category 1 |
|---|---|---|---|---|---|---|
| Centralized | Porto only | €0 | 5 to 10 days | €0.18 | 1.5 kg | €200,000 |
| Hybrid | Porto + North America | €22,000 | 3 to 7 days | €0.22 | 1.0 kg | €480,000 |
| Decentralized | Porto + North America + Asia-Pacific | €40,000 | 1 to 4 days | €0.24 | 0.8 kg | €695,000 |

Each replenishment order arrives after a random lead time within the network's range. The cost score compares your total cost with the **target for the network you chose**, so every network can earn full cost points; what differs is the cost Veloce Wear actually pays and what it buys.

> **Think About This**
>
> - Over 90 days, what do the distribution centers alone cost in the hybrid and decentralized networks? What does Veloce Wear get for that money?
> - Shorter lead times need less stock to protect against the wait. How does the network change the reorder point you need?
> - The KPI panel also shows **profit margin**. Which network gives Veloce Wear the best margin, and is that the network you would recommend to Sofia? Why or why not?

## Step 3: Choose the Shipping Service Mode

**Table 4. Service modes**

| Mode | Shipping cost per unit sold | Carbon on replenishment |
|---|---|---|
| Standard ground | €0.75 | 1.0 × the network's CO2 |
| Mixed strategy | €0.90 | 1.5 × |
| Express air | €1.10 | 2.5 × |

The service mode is how orders ship to customers. In this simulation it changes **shipping cost** and **carbon** only; your replenishment lead time comes from the network (Table 3). Carbon is taxed at €0.05 per kg and counted in total cost.

> **Think About This**
>
> - Express ships faster to customers in the real world, but here it changes neither your fill rate nor your lead time. When would a planner still pay for it, and how would you defend that to Sofia?

## Step 4: Set the Order Quantity (Q)

Each time stock falls to the reorder point, the network orders **Q** units. Large orders mean fewer orders but more stock on hand; small orders mean the reverse. The **economic order quantity (EOQ)** balances the two.

**Table 5. Inputs for the order quantity**

| Input | Value |
|---|---|
| Annual demand | Daily demand × 365 |
| Cost per order | €200 |
| Annual holding cost per unit | €3.60 for SKU A, €6.00 for SKU B; use the average weighted by your two forecasts |

> **Your Decision**
>
> - Calculate the EOQ for one combined order in the workbook's M3 sheet; its How column gives each step. Enter that Q or a value you can defend.
> - Plan one combined order. Adding a separate EOQ for each product gives a number about 40% too high.

## Step 5: Set Safety Stock and the Reorder Point (ROP)

The **reorder point** is the stock level that triggers a new order. It must cover demand during the lead time, plus **safety stock** for days when demand runs high or the order arrives late.

**Table 6. Inputs for safety stock and the reorder point**

| Input | Value |
|---|---|
| Lead time | The midpoint of your network's range: centralized 7.5 days, hybrid 5, decentralized 2.5 |
| Daily demand variation | Veloce Wear plans with a standard deviation of 15% of average daily demand |
| Service-level factor (Z) | From the service level you choose in the simulation: 90% is Z = 1.28, 95% is 1.65, 99% is 2.33 |
| Lead-time demand | Daily demand × lead time |
| Safety stock | Z × daily standard deviation × square root of the lead time |
| Reorder point | Lead-time demand + safety stock |

> **Your Decision**
>
> - Choose your network and service level in the workbook, then calculate lead-time demand, safety stock and the reorder point there. Enter the ROP in the simulation.
> - Recalculate whenever you change the network: the lead time, and so the reorder point, changes with it.

> **Think About This**
>
> - A higher service level adds safety stock. What does it buy in fill rate, and what does it cost in holding and markdown? Use two practice runs to find out.

## Step 6: Read Your KPIs and Iterate

**Total cost** over 90 days is holding (€0.10 per unit per day), transport per unit ordered, distribution-center cost, shipping per unit sold, stockouts (€8 per unit), carbon tax (€0.05 per kg) and markdown: stock left on day 90 is sold at 40% off. **Fill rate** is the share of demand filled from stock. You start the 90 days with ROP + Q units in stock.

After each practice run, the results show the **reference EOQ and ROP** the simulation scored you against, and how close your values were. Use them to check your workbook, not to replace your reasoning.

**Table 7. KPI levels that earn full points**

| KPI | Full points at | Category |
|---|---|---|
| Fill rate | 94% or higher | 1 |
| Total cost against your network's target | 105% of target or less | 1 |
| Order quantity against the reference EOQ | Within 15% | 2 |
| Reorder point against the reference ROP | Within 15% | 2 |
| Safety stock in your ROP | At least 80% of the reference | 2 |
| Fill rate with a regional network | 90% or higher | 3 |
| Carbon and profit margin | Shown for analysis; not scored |  |

A strong plan typically scores about 52 to 55 in any of the three networks.

## Step 7: Write Your Justification

Your justification is part of your submission and is graded. The simulation awards up to 3 points by length (400 characters or more for full points), and your instructor then regrades it. These points can go up or down: a short justification that covers all three required parts can earn full points, and one that is AI-written or leaves out a part loses points.

> **Your justification must include**
>
> - **Your numbers:** your network, service mode, Q and ROP (and how you got them), fill rate, total cost against target, carbon and profit margin.
> - **Your trade-off:** what the network and service mode cost against what they buy in lead time, fill rate and carbon, and why it fits Veloce Wear.
> - **The link back:** how your Module 1 forecast and Module 2 service level shaped this plan.

**AI use.** You may use AI only to check grammar and sentence clarity. AI may not choose your decisions, write your justification or supply any number. End your justification with one line stating whether and how you used AI.

## Full Rubric

These are the exact rules the simulation uses. The reference values use the average daily demand in your run, the midpoint lead time of your network, an annual holding cost weighted by your forecasts, €200 per order and Z = 1.28.

**Table 8. Category 1: Performance (30 points)**

| Measure | Bands (points) |
|---|---|
| Fill rate (20) | 94%+ 20; 90%+ 17; 85%+ 14; 80%+ 10; lower 5 |
| Total cost ÷ your network's target (10) | 105% or less 10; 110% or less 8; 115% or less 7; 125% or less 5; higher 3 |

**Table 9. Category 2: Inventory math (15 points)**

| Measure | Bands (points) |
|---|---|
| Q ÷ reference EOQ (6) | 0.85 to 1.15 6; 0.70 to 1.30 4; 0.50 to 1.50 2; outside 0 |
| ROP ÷ reference ROP (5) | 0.85 to 1.15 5; 0.70 to 1.30 3; 0.50 to 1.50 2; outside 0 |
| Safety stock in your ROP (4) | Your ROP minus lead-time demand: at least 80% of the reference safety stock 4; at least 40% 2; above 0 1; none 0 |

**Table 10. Category 3: Policy quality and reasoning (8 points)**

| Measure | Bands (points) |
|---|---|
| Network (5) | Fill rate 90%+ with hybrid or decentralized 5; 90%+ with centralized 4; below 85% with centralized 2; otherwise 3 |
| Justification (3) | 400 characters or more 3; 250 or more 2; 100 or more 1; shorter 0. Your instructor regrades these points, up or down (Step 7) |

**Table 11. Category 4: Validity (2 points)**

| Rule | Points |
|---|---|
| ROP and Q both above zero, Q at most 50,000 | 2 |
| ROP or Q is zero | Minus 1 |
| Q above 50,000 | Minus 0.5 |

Your score counts as **points**: Module 3 is worth 55 of the simulation's 165 points.

## Before You Submit

- Your ROP uses the lead time of the network you chose, not another one.
- Your Q is one combined order quantity for both products.
- Your ROP includes safety stock, not just lead-time demand.
- You compared at least two networks or service modes in your practice runs and can say what each cost and bought.
- Your justification has your numbers, your trade-off and the link back to Modules 1 and 2, and ends with your AI-use line.

## Key Terms

**Table 12. Key terms**

| Term | Meaning in Module 3 |
|---|---|
| Distribution center (DC) | A regional warehouse that holds stock close to customers |
| Centralized / decentralized network | Stock held in one place (Porto) versus in several regional DCs |
| Replenishment lead time | Days from placing an order to receiving it |
| Fill rate | The share of demand filled from stock |
| Economic order quantity (EOQ) | The order size that balances ordering cost against holding cost |
| Reorder point (ROP) | The stock level that triggers a new order |
| Lead-time demand | Expected demand while an order is on its way |
| Safety stock | Extra stock that protects against high demand or late arrivals |
| Service-level factor (Z) | How many standard deviations of protection the safety stock gives |
| Inventory position | Stock on hand plus orders on the way; the simulation reorders when it falls to the ROP |
| Markdown | Selling leftover stock at 40% off at the end of the 90 days |
| Carbon tax | €0.05 per kg of CO2, counted in total cost |
| Profit margin | Revenue minus total cost, as a share of revenue |

---
*Dr. Hasan Uvet, Associate Professor of SCM, Georgia Gwinnett College.*
`;
