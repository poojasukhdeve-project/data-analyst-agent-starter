WITH flights_clean AS (
  SELECT DISTINCT * FROM flights WHERE arr_delay IS NOT NULL
)
SELECT ROUND(
  100.0 * SUM(CASE WHEN arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*),
  2
) AS on_time_pct
FROM flights_clean
WHERE flight_date BETWEEN '2025-11-26' AND '2025-11-30'
  AND cancelled = 0
  AND diverted = 0;
