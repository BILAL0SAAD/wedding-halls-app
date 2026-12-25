<div align="center">

# 💐 Wedding Halls

**A bilingual React Native app for finding, comparing and booking wedding venues — in English and Arabic, with full RTL support.**

[![Expo](https://img.shields.io/badge/Expo-54-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![NativeWind](https://img.shields.io/badge/NativeWind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://www.nativewind.dev)
[![Zustand](https://img.shields.io/badge/Zustand-State-443E38?style=for-the-badge)](https://zustand-demo.pmnd.rs/)

</div>

---

### Getting in

<table>
<tr>
<td align="center"><img src="assets/screenshots/onboarding.png" width="195"/><br/><sub><b>Onboarding</b><br/>carousel · language toggle</sub></td>
<td align="center"><img src="assets/screenshots/welcome.png" width="195"/><br/><sub><b>Welcome</b></sub></td>
<td align="center"><img src="assets/screenshots/login.png" width="195"/><br/><sub><b>Sign in</b><br/>phone · social</sub></td>
<td align="center"><img src="assets/screenshots/signup.png" width="195"/><br/><sub><b>Register</b></sub></td>
</tr>
</table>

### Finding and booking a venue

<table>
<tr>
<td align="center"><img src="assets/screenshots/halls.png" width="195"/><br/><sub><b>Browse</b><br/>search · filter · sort</sub></td>
<td align="center"><img src="assets/screenshots/detail.png" width="195"/><br/><sub><b>Venue detail</b><br/>gallery · amenities</sub></td>
<td align="center"><img src="assets/screenshots/booking.png" width="195"/><br/><sub><b>Book a date</b><br/>packages · pricing</sub></td>
<td align="center"><img src="assets/screenshots/profile.png" width="195"/><br/><sub><b>Your bookings</b><br/>history · saved</sub></td>
</tr>
</table>

---

## Overview

Planning a wedding in the Levant usually means phoning a dozen halls to ask the same four questions: how many people, what date, what's included, how much. This app puts that in one place — browse venues, filter by style and budget, compare what each package includes, and reserve a date.

The entire interface runs in **English and Arabic**, with layout direction, text alignment and iconography all flipping correctly for RTL.

---

## Features

| | Feature | Detail |
|---|---|---|
| 🔐 | **Auth flow** | Onboarding carousel, sign-up, login, email verification, forgot and reset password |
| 🏛️ | **Venue browsing** | Search by name or city, filter by style, sort by price or rating |
| 📄 | **Venue detail** | Swipeable gallery with pagination, capacity and location facts, amenity list, sticky booking bar |
| 📅 | **Booking flow** | 30-day date picker, guest stepper bounded by the hall's real capacity, three tiered packages, special requests, itemised price breakdown |
| ❤️ | **Favourites** | Save venues, persisted between launches |
| 👤 | **Profile** | Booking history with cancellation, saved venues, live language switch |
| 🌍 | **Bilingual + RTL** | i18next with full Arabic translations; every screen mirrors correctly |
| 💾 | **Offline state** | Zustand with AsyncStorage persistence |

---

## Architecture

```mermaid
graph TD
    A[app/_layout] --> B{Session}
    B -->|new| C[onboarding]
    B -->|signed out| D["(auth)"]
    B -->|signed in| E["(tabs)"]

    D --> D1[login · signup]
    D --> D2[verify · forgot · reset]

    E --> F[index — home]
    E --> G[halls — browse]
    E --> H[profile]

    G --> I["hall/[id] — detail"]
    F --> I
    H --> I
    I --> J["booking/[id] — reserve"]
    J --> H

    K[(Zustand + AsyncStorage)] --- H
    K --- I
    K --- J

    L[src/data/halls.ts] --> G
    L --> I
    L --> J
```

### State

A single Zustand store persisted through AsyncStorage holds favourites and bookings, so both survive an app restart:

```ts
toggleFavorite(hallId)
isFavorite(hallId)
addBooking({ hallId, date, guests, packageId, totalPrice })
setBookingStatus(bookingId, status)
```

### Pricing

Each venue has a base price. Packages apply a multiplier — Basic ×1, Standard ×1.35, Premium ×1.8 — and a 5% service fee is added on top. The booking screen itemises all three lines before confirmation.

---

## Project structure

```
├── app/                       Expo Router
│   ├── (auth)/                login · signup · verify
│   │                          forgot-password · reset-password
│   ├── (tabs)/                index · halls · profile
│   ├── hall/[id].tsx          venue detail
│   ├── booking/[id].tsx       booking flow
│   ├── onboarding.tsx
│   └── welcome.tsx
├── src/
│   ├── components/
│   │   ├── halls/HallCard.tsx
│   │   ├── onboarding/
│   │   └── ui/                Button · Input
│   ├── config/                theme · i18n
│   ├── data/halls.ts          venue catalogue
│   ├── locales/               en.json · ar.json
│   ├── store/useAppStore.ts   Zustand + AsyncStorage
│   └── types/hall.ts          Hall · Booking · Package
└── assets/images/
```

---

## Data

The venue catalogue in `src/data/halls.ts` is **sample data** — eight venues across Damascus, Aleppo, Homs and Latakia, written to match the shape a real API would return. `getHalls()` is already async, so replacing it with a network call shouldn't require changes in any screen.

---

## Running locally

**Prerequisites:** Node.js 20+ and the Expo CLI.

```bash
git clone https://github.com/BILAL0SAAD/wedding-halls-app.git
cd wedding-halls-app
npm install
npx expo start
```

Then press `a` for Android, `i` for iOS, or scan the QR code with Expo Go.

```bash
npm run typecheck   # tsc --noEmit
npm run lint
```

---

## Design

A blush-pink palette defined once in `src/config/theme.ts` and mirrored into `tailwind.config.js`, so NativeWind classes and inline styles stay in step.

| | |
|---|---|
| Primary | `#FBC9D2` blush pink |
| Secondary | `#D4A5A5` dusty rose |
| Accent | `#B37F9A` mauve |

---

<div align="center">

Built by **[MHD Bilal Saad](https://github.com/BILAL0SAAD)**

</div>
