window.REPORTS = [
 {
  "title": "Which airlines and airports should students be warned about for winter break?",
  "at": "2026-12-14T11:38:00.088Z",
  "body": "# Winter Break Flight Warning\r\n\r\n**Travel period covered:** Thanksgiving 2025, November 26-30\r\n\r\nStudents should be warned about **Envoy Air, SkyWest Airlines, and JetBlue Airways**. Among airlines with at least 1,000 scheduled flights, Envoy had the highest cancellation rate at **8.98%** across 3,807 scheduled flights, followed by SkyWest at **6.78%** across 10,553 and JetBlue at **5.34%** across 3,368. Envoy also had the lowest on-time rate at **62.91%**; JetBlue was 64.25% and SkyWest 66.70%.\r\n\r\nStudents should also take extra care with flights through **Chicago O'Hare (ORD)** and **Chicago Midway (MDW)**. ORD had a **18.41%** cancellation rate across 4,492 scheduled departures, and MDW had **13.98%** across 944.\r\n\r\nThese figures use distinct flight rows, with cancellations and diversions included in scheduled-flight denominators. On-time means `arr_delay < 15` for completed flights, divided by all scheduled flights.\r\n\r\n## SQL used\r\n\r\n```sql\r\nWITH f AS (\r\n  SELECT DISTINCT * FROM flights\r\n)\r\nSELECT a.airline_name,\r\n       COUNT(*) AS scheduled_flights,\r\n       ROUND(100.0 * SUM(f.cancelled) / COUNT(*), 2) AS cancellation_rate_pct,\r\n       ROUND(100.0 * SUM(\r\n         CASE WHEN f.cancelled = 0 AND f.diverted = 0\r\n                   AND f.arr_delay IS NOT NULL AND f.arr_delay < 15\r\n              THEN 1 ELSE 0 END\r\n       ) / COUNT(*), 2) AS on_time_rate_pct\r\nFROM f\r\nJOIN airlines a ON a.airline_code = f.airline_code\r\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\r\nGROUP BY a.airline_code, a.airline_name\r\nHAVING COUNT(*) >= 1000\r\nORDER BY cancellation_rate_pct DESC, on_time_rate_pct ASC;\r\n```\r\n\r\n```sql\r\nWITH f AS (\r\n  SELECT DISTINCT * FROM flights\r\n)\r\nSELECT f.origin AS airport_code,\r\n       p.city,\r\n       COUNT(*) AS scheduled_departures,\r\n       ROUND(100.0 * SUM(f.cancelled) / COUNT(*), 2) AS cancellation_rate_pct\r\nFROM f\r\nLEFT JOIN airports p ON p.code = f.origin\r\nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'\r\nGROUP BY f.origin, p.city\r\nHAVING COUNT(*) >= 500\r\nORDER BY cancellation_rate_pct DESC, scheduled_departures DESC;\r\n```\r\n",
  "chart": {
   "title": "On-time rate by airline",
   "unit": "%",
   "labels": [
    "Envoy Air",
    "JetBlue Airways",
    "Allegiant Air",
    "American Airlines",
    "SkyWest Airlines",
    "PSA Airlines",
    "Republic Airways",
    "Spirit Airlines",
    "United Airlines",
    "Frontier Airlines",
    "Southwest Airlines",
    "Hawaiian Airlines",
    "Delta Air Lines",
    "Alaska Airlines"
   ],
   "values": [
    62.91,
    64.25,
    65.27,
    66.38,
    66.7,
    67.25,
    68.46,
    69.74,
    70.14,
    71.51,
    73.39,
    77.29,
    78.57,
    79.57
   ]
  }
 }
];
