WITH flights_clean AS (
  SELECT DISTINCT * FROM flights WHERE arr_delay IS NOT NULL
)
SELECT
  origin || '-' || dest AS route,
  ROUND(AVG(arr_delay), 2) AS average_arrival_delay,
  COUNT(*) AS completed_flights
FROM flights_clean
WHERE flight_date BETWEEN '2025-11-26' AND '2025-11-30'
  AND cancelled = 0
  AND diverted = 0
GROUP BY origin, dest
HAVING COUNT(*) >= 50
ORDER BY average_arrival_delay DESC, route ASC
LIMIT 1;
