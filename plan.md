# Shoe Cart App - Planning Notes

## What I'm building

A React Native app with two flows - Admin (manage inventory) and User (browse, cart, order). Everything local, no backend, no payment. Assignment says they care more about code quality/structure than feature completeness, so I'm not going to over-engineer this or try to cram in everything possible. Better to have 60% of features done cleanly than 100% done messy.

## Tech stack (and why)

- **React Native CLI** (not Expo) - keeping it close to what I'd use in production, and avoids any doubts about "did they just use Expo templates"
- **TypeScript** - non-negotiable for me at this point, also shows type discipline which is usually what reviewers look for
- **Redux Toolkit + redux-persist** - already my go-to combo, used this exact pattern in Suryacon ERP for offline data. Slices: `shoesSlice`, `cartSlice`, `ordersSlice`, `authSlice` (fake role login)
- **AsyncStorage** as the persist engine - simplest option, no need for SQLite here since data isn't relational/complex enough to justify it
- **React Navigation** - stack nav wrapping two separate flows (AdminStack, UserStack) switched based on role
- **React Native Paper** - JD mentions Material UI which is a web lib, doesn't apply to RN directly. Paper is the closest RN equivalent (Material Design components) - going to note this substitution explicitly in the README so it doesn't look like I missed the requirement
- **react-native-image-picker** - for shoe image upload (the "plus" feature)
- **Jest + React Native Testing Library** - for unit tests, focusing on reducers/logic first since that's higher value than snapshot testing components

## Screens

**Common**
- Role select screen (Admin / User - no real auth, just a toggle, mention this is mocked)

**Admin**
- Shoe list (with edit/delete)
- Add/Edit shoe form - brand, sizes (multi-select chips, e.g. 6-11), price, image

**User**
- Shoe catalog (grid, tap to view details)
- Shoe detail - pick size, add to cart
- Cart - qty adjust, remove, checkout button (fake buy, no payment)
- Orders - table view of all past orders

## Folder structure (planning to go with this)

```
src/
  components/       # reusable - ShoeCard, SizeChip, Button etc
  screens/
    admin/
    user/
    auth/
  navigation/
  store/
    slices/
    store.ts
  types/
  utils/
  __tests__/
```

Keeping components dumb/presentational where possible, logic in slices + selectors. Not adding a separate "services" layer since there's no API - would be overkill.

## Data model (rough)

```ts
Shoe: { id, brand, sizes: number[], price, imageUri? }
CartItem: { shoeId, size, qty }
Order: { id, items: CartItem[], total, date }
```

## What I'm skipping (and being upfront about in the doc)

- Real auth - just a role picker, storing selected role in redux
- Payment - explicitly not required
- Backend/API - explicitly not required
- Image compression / cloud upload - just storing local URI, good enough for a take-home
- Extensive form validation library (formik/yup) - doing basic manual validation instead, didn't want to add another dependency for a couple of fields

## Testing plan

Won't try to hit high coverage across the board - going to be intentional about what I test:
- cartSlice reducers (add/remove/update qty) - this is the core logic reviewers will likely poke at
- ordersSlice (placing an order clears cart correctly)
- One or two component tests (ShoeCard renders correctly, size selection works)

## Docs I need to deliver (per the requirements)

1. `README.md` - setup + run steps (yarn install, pod install, run android/ios)
2. `APPROACH.md` - architecture decisions, what I skipped and why, any issues I ran into
3. `IMPROVEMENTS.md` - what I'd add with more time: real backend integration, proper auth (JWT), search/filter on catalog, pagination, better image handling (compression + cloud storage), order status tracking, form validation lib, more test coverage, accessibility pass

## Rough build order

1. Project setup, navigation skeleton, redux store wiring
2. Admin - shoe CRUD + persist working end to end
3. User - catalog + detail + cart
4. Orders table
5. Tests
6. Polish - responsiveness check on different screen sizes, empty states, loading states
7. Record demo video
8. Write the three docs, push to GitHub, clean up commit history if needed

## Commit strategy

Not doing one giant commit at the end - assignment explicitly calls out git hygiene so want the history to actually show progression. Planning to commit as I finish each logical chunk, roughly:

1. `chore: project setup, navigation skeleton`
2. `feat: redux store + persist config`
3. `feat: admin - add/edit/delete shoe flow`
4. `feat: user - catalog and shoe detail`
5. `feat: cart add/remove/update`
6. `feat: place order + orders table`
7. `test: cart and order reducer tests`
8. `chore: responsiveness fixes, empty/loading states`
9. `docs: README, approach and improvements docs`

If a chunk takes a while I'll break it into smaller commits rather than batching it all together at the end. Point is the history should read like actual incremental work, not a single dump right before submitting.

## Things to double check before submitting

- Does it run clean on a fresh clone (yarn install → run) - test this myself before sending
- No console errors/warnings left in
- Commit history isn't one giant blob - matches the commit strategy above, not squashed at the end
- Repo is actually public
