# My Football History

The site is `index.html` plus two files:

- `data/football.json` holds every match, line-up, goal, card, ground and fixture. It is the site's database.
- `js/app.js` draws all the pages from that file. Season lists, head-to-heads, player pages, records, statistics, ground progress and the match links are all worked out from it, so nothing on the pages is typed in by hand.

## Updating the site with new matches

1. Add the new match to the Football KPI workbook as usual (Visit Log, plus Goal Events, Card Events, Player Minutes and Opposition Appearances, or the Youth & Other sheets).
2. Save the workbook in Excel so its formula values are up to date.
3. From this folder, run:

   ```
   pip install openpyxl        # first time only
   python scripts/build_data.py "path/to/Football KPI.xlsx"
   ```

4. Commit and push `data/football.json`. GitHub Pages republishes within a minute or two.

The script prints the number of matches and the latest one, so you can check it picked up the new game.

## Notes

- The workbook itself is not stored here, because this repository is public.
- Opposition starters' substitution minutes are not in the workbook. The script keeps the ones already in `data/football.json`, so they are not lost on a rebuild.
- Own goals are shown on the match card but not counted in a player's goal total.
- To preview locally, run `python -m http.server` in this folder and open http://localhost:8000. Opening `index.html` directly from disk will not load the data.

## In Memoriam tab

The list of people comes from the workbook's **Player Memorials** sheet, which gives the date of death and the first source. Dates of birth and a second source are kept by hand in `data/memorial-extra.json`, because the workbook doesn't hold them. When someone is added to Player Memorials, add a matching entry to that file. The build script then works out their age and the last game you saw them in, whether they played, managed or refereed it.

## Next matches

The Overview's "Next 5 matches" list comes from `data/fixtures.json`, which you can edit on GitHub without running anything.

- `coventry` holds Coventry's fixtures.
- To add any other game you plan to go to, copy the `_example` entry into the `extra` list and fill it in. It will appear in date order.
- Games drop off the list once their date has passed, or once the match has been logged from the workbook.
