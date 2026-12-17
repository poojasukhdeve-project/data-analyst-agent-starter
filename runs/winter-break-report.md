# Winter Break Flight Warning

**Travel period covered:** Thanksgiving 2025, November 26-30

Students should be warned about **Envoy Air, SkyWest Airlines, and JetBlue Airways**. Among airlines with at least 1,000 scheduled flights, Envoy had the highest cancellation rate at **8.98%** across 3,807 scheduled flights, followed by SkyWest at **6.78%** across 10,553 and JetBlue at **5.34%** across 3,368. Envoy also had the lowest on-time rate at **62.91%**; JetBlue was 64.25% and SkyWest 66.70%.

Students should also take extra care with flights through **Chicago O'Hare (ORD)** and **Chicago Midway (MDW)**. ORD had a **18.41%** cancellation rate across 4,492 scheduled departures, and MDW had **13.98%** across 944.

These figures use distinct flight rows, with cancellations and diversions included in scheduled-flight denominators. On-time means `arr_delay < 15` for completed flights, divided by all scheduled flights.

## SQL used

```sql
WITH f AS (
  SELECT DISTINCT * FROM flights
)
SELECT a.airline_name,
       COUNT(*) AS scheduled_flights,
       ROUND(100.0 * SUM(f.cancelled) / COUNT(*), 2) AS cancellation_rate_pct,
       ROUND(100.0 * SUM(
         CASE WHEN f.cancelled = 0 AND f.diverted = 0
                   AND f.arr_delay IS NOT NULL AND f.arr_delay < 15
              THEN 1 ELSE 0 END
       ) / COUNT(*), 2) AS on_time_rate_pct
FROM f
JOIN airlines a ON a.airline_code = f.airline_code
WHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'
GROUP BY a.airline_code, a.airline_name
HAVING COUNT(*) >= 1000
ORDER BY cancellation_rate_pct DESC, on_time_rate_pct ASC;
```

```sql
WITH f AS (
  SELECT DISTINCT * FROM flights
)
SELECT f.origin AS airport_code,
       p.city,
       COUNT(*) AS scheduled_departures,
       ROUND(100.0 * SUM(f.cancelled) / COUNT(*), 2) AS cancellation_rate_pct
FROM f
LEFT JOIN airports p ON p.code = f.origin
WHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'
GROUP BY f.origin, p.city
HAVING COUNT(*) >= 500
ORDER BY cancellation_rate_pct DESC, scheduled_departures DESC;
```
