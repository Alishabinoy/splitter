# Product Requirements Document (PRD)

## Product Name

Trip Fuel Split Calculator

## Overview

The Trip Fuel Split Calculator is a lightweight, web-based tool that helps groups fairly split fuel costs for shared trips. Users can input trip distance, vehicle mileage, fuel price, and number of people in the vehicle to instantly calculate the total fuel cost and how much each person should pay. The output includes a clean, copyable text summary optimized for sharing via WhatsApp or other messaging apps.

The product is designed for friends, students, colleagues, and families who frequently travel together and want a quick, transparent way to settle fuel expenses without manual calculations.

---

## Problem Statement

When people travel together, calculating and agreeing on fuel cost splits is often confusing and time-consuming. People either estimate roughly, rely on one person to calculate, or argue about fairness—especially when mileage, fuel price, or the vehicle owner’s contribution is unclear. There is no simple, fast, and shareable tool focused specifically on fuel cost splitting.

---

## Goals & Objectives

* Enable users to calculate fuel costs accurately in under 30 seconds
* Ensure transparent and fair cost splitting among all passengers
* Provide a copyable, shareable cost breakdown suitable for WhatsApp
* Work seamlessly on mobile and desktop browsers
* Require no login or personal data

---

## Target Users

* College students traveling together
* Friends on road trips
* Office colleagues commuting or traveling for work
* Families sharing long-distance trips

---

## User Stories

* As a user, I want to enter trip distance so I know how far we are traveling
* As a user, I want to enter my vehicle’s mileage to calculate fuel consumption accurately
* As a user, I want to enter fuel price manually so the calculation matches real costs
* As a user, I want to specify the number of people in the vehicle
* As a user, I want to see how much each person needs to pay
* As a user, I want a copyable summary I can paste into WhatsApp
* As a user, I want the option to include or exclude the vehicle owner from the split

---

## Core Features (MVP)

### 1. Trip Input Form

Users can manually input:

* Distance (in km)
* Vehicle mileage (km/l)
* Fuel price (₹ per liter)
* Number of people in the vehicle

All inputs are user-controlled with numeric validation.

---

### 2. Cost Calculation Logic

* Fuel required = Distance ÷ Mileage
* Total fuel cost = Fuel required × Fuel price
* Cost per person = Total fuel cost ÷ Number of people

Optional configuration:

* Include vehicle owner in split (checkbox)
* Rounding option (e.g., round to nearest ₹1)

---

### 3. Results Display

After calculation, show:

* Total fuel cost
* Cost per person (highlighted)
* Summary of inputs used

Example:

* Total Fuel Cost: ₹315
* Each Person Pays: ₹105

---

### 4. Shareable Text Summary

A formatted, copyable block of text:

```
TRIP COST SPLIT
------------------
Total cost      : ₹322.22
Distance        : 120 km
Mileage         : 40 km/l
Fuel price      : ₹107.4 / l
People          : 3
Split           : Each person pays ₹107
Notes           : 3 people paying (including owner)
```

Includes a one-click “Copy Summary” button.

---

## UI / UX Requirements

* Clean, minimal layout inspired by the reference design
* Monospace font for calculations and summaries
* Cream background with dark text for readability
* Prominent primary CTA: "Calculate Split"
* Clear visual hierarchy between inputs and results
* Mobile-first responsive design

---

## Non-Functional Requirements

* Fast load time (<1s on 3G)
* No authentication required
* Works offline after initial load (optional enhancement)
* No data storage; calculations happen client-side

---

## Edge Cases & Validation

* Prevent division by zero (mileage or people)
* Handle decimal fuel prices and mileage
* Show inline error messages for invalid inputs
* Default values for first-time users (optional)

---

## Success Metrics

* Time to complete calculation
* Percentage of users copying the summary
* Repeat usage (same device)
* User feedback on clarity and fairness

---

## Future Enhancements (Post-MVP)

* Auto-detect fuel price using location
* Support multiple currencies
* Split by unequal shares
* Save/share trip links
* PWA support for offline usage

---

## Assumptions

* Users are comfortable entering basic numeric values
* Primary usage is on mobile devices
* Users value speed and simplicity over advanced analytics

---

## Out of Scope (MVP)

* Account system
* Payments or UPI integration
* Expense history tracking