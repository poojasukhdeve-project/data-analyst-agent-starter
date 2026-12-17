WITH flights_clean AS (
  SELECT DISTINCT * FROM flights WHERE arr_delay IS NOT NULL
)
SELECT COUNT(*) AS completed_flights
FROM flights_clean
WHERE flight_date = '2025-11-30'
  AND cancelled = 0
  AND diverted = 0;
