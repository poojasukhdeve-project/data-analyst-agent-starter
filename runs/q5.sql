WITH flights_clean AS (
  SELECT DISTINCT * FROM flights
)
SELECT origin, COUNT(*) AS scheduled_departures
FROM flights_clean
WHERE flight_date BETWEEN '2025-11-26' AND '2025-11-30'
GROUP BY origin
ORDER BY scheduled_departures DESC, origin ASC
LIMIT 1;
