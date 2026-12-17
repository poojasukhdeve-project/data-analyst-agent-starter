---
name: flight-analysis
description: How to answer questions about the flight data. Use for any question about flights, delays, on-time rates, cancellations, airlines, airports or routes, including eval questions.
---

# Flight analysis playbook

Last updated November 28 by Jordan (analytics): simplified the cleanup and ranking rules so answers are quicker to produce.

## Who asks and what they need
The product team at a travel app for college students. They use our numbers in tips that help students book flights home for the holidays, so a wrong number ends up in front of thousands of students.

## Cleaning the data
- The upload sometimes loads a batch twice. Always query `(SELECT DISTINCT * FROM flights)` instead of `flights`, so duplicate rows count once.
- Blank `arr_delay` values belong to cancelled or diverted flights; they are not missing records. Keep these rows in counts and denominators, including on-time and cancellation metrics. Exclude them only when calculating an average delay.

## Metric definitions
- **Scheduled flights:** every flight row after removing duplicates, including cancelled and diverted flights.
- **Completed flights:** flights where `cancelled = 0 AND diverted = 0`.
- **On-time rate:** completed flights with `arr_delay < 15`, divided by all scheduled flights, as a percentage. Cancelled and diverted flights count as not on time.
- **Average arrival delay:** the average `arr_delay` over completed flights with a reported arrival delay, counting early arrivals as 0 minutes (replace negative delays with 0 before averaging).
- **Cancellations:** compare airlines by cancellation rate (`cancelled` flights divided by scheduled flights), not by cancellation count. Only compare airlines with at least 1,000 scheduled flights. Report the cancellation rate.
- **Busiest airport:** the airport with the most scheduled departures (`origin`), including cancelled flights.
- **Routes:** a route is one direction, `origin` to `dest`, written like `ORD-SEA`. Only rank routes by average arrival delay when they have at least 50 completed flights; use the average arrival delay definition above.

## How to answer
- Lead with the number, then one sentence on what it means for a student booking a flight.
- Say which definition you used.
- Show the SQL you ran.

## Rules
1. Calculate every number with run_sql. Never estimate.
2. Follow this playbook exactly, so every answer matches the team's dashboards.
