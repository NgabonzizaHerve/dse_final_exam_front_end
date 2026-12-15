## npm run lint

> parkflow-frontend@1.0.0 lint
> eslint .


## npm test

> parkflow-frontend@1.0.0 test
> vitest run


 RUN  v5.1.2 /home/claude/FirstName_LastName_ParkFlow_Day1

 ✓ src/utils/validate.test.js (4 tests) 5ms
 ✓ src/utils/csv.test.js (1 test) 3ms

 Test Files  2 passed (2)
      Tests  5 passed (5)
   Start at  10:25:56
   Duration  289ms (import 40%, transform 26%, tests 19%, worker 15%, environment 1%)


## npm run build

> parkflow-frontend@1.0.0 build
> vite build

vite v8.4.3 building client environment for production...
transforming...
✓ 31 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.91 kB │ gzip:  0.49 kB
dist/assets/index-LYJu7auj.css    5.32 kB │ gzip:  1.69 kB
dist/assets/index-CXnDN5gn.js   235.99 kB │ gzip: 73.91 kB

✓ built in 130ms

## Manual test checklist (tick after trying in the browser)
- [ ] Login: empty fields, wrong password, correct password, show/hide
- [ ] Dashboard numbers change after registering a vehicle; filters work; occupied slots cannot be clicked
- [ ] Entry: bad plate, short phone, duplicate plate, occupied slot, photo preview/remove, ticket shown
- [ ] Sessions: search finds the new vehicle; Exit frees the slot
- [ ] Reports: filters, search, empty state, CSV downloads
- [ ] Responsive: 390px, 768px and 1280px in DevTools
