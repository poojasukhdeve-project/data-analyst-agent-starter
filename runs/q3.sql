WITH flights_clean AS (
  SELECT DISTINCT * FROM flights
)
SELECT a.airline_name, COUNT(*) AS cancellations
FROM flights_clean f
JOIN airlines a ON a.airline_code = f.airline_code
WHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'
  AND f.cancelled = 1
GROUP BY a.airline_code, a.airline_name
ORDER BY cancellations DESC, a.airline_name ASC
LIMIT 1;
