
# Browser verification: BWI to DC transport (Tue Dec 15, 2026)

Status: NOT VERIFIED. No transport page was read successfully.

## What happened
- Navigation to https://www.amtrak.com/northeast-regional-train was attempted 3 times. Each time the shared browser tab ended on a different page than requested:
  - https://www.nps.gov/wamo/planyourvisit/hours.htm (page open before my first navigate; the navigate call itself errored with "connection closed")
  - https://www.bing.com/search?q=Baila+Thursdays+La+Cosecha+tickettailor (unrelated search)
  - https://www.nps.gov/wamo/index.htm
- The browser tab list showed a single tab. The page was changing without my navigating to it, so any text read from it could not be attributed to the requested URL.
- No text from amtrak.com, mta.maryland.gov, bwiairport.com or wmata.com was read.

## Items (none verified)
1. Amtrak BWI -> Washington Union Station, tonight after 10:00 pm, times and fares: page wouldn't load (navigation overridden).
2. MARC Penn Line last southbound weekday trains from BWI Rail Station, and MARC BWI->Washington fare: not attempted after the navigation failures; page wouldn't load.
3. BWI shuttle to rail station (terminal stop, frequency): not attempted; page wouldn't load.
4. WMATA fares, late-night flat fare, passes, service hours: not attempted; page wouldn't load.

## Next step
Retry the four URLs one at a time in a fresh browser session with nothing else driving the tab. Re-verify before relying on any time or fare.
