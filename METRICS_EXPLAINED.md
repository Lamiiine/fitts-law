# Fitts's Law Metrics Explained

## Overview

This document explains the three key metrics calculated for each trial: **ID**, **IDe**, and **Throughput**.

## The Metrics

### 1. ID (Index of Difficulty)

**Formula:** `ID = log₂(Distance / Width + 1)`

**What it measures:** The theoretical difficulty of a pointing task based on:
- **Distance**: How far you need to move (in pixels)
- **Width**: How wide the target is (in pixels)

**When it's calculated:** Immediately when each trial is completed

**Example:**
- Distance = 200 pixels
- Width = 50 pixels  
- ID = log₂(200/50 + 1) = log₂(5) = **2.32 bits**

**Interpretation:**
- Higher ID = More difficult task
- Doubling the distance or halving the width increases difficulty
- Measured in **bits** (information theoretic units)

---

### 2. IDe (Effective Index of Difficulty)

**Formula:** `IDe = log₂(De / We + 1)`

Where:
- **De** = Effective distance (actual distance moved, averaged across trials)
- **We** = Effective width (4.133 × standard deviation of hit positions)

**What it measures:** The *actual* difficulty based on measured performance, not just the target specifications.

**When it's calculated:** After multiple trials are completed (requires at least 3 trials in a group to calculate variance)

**Why it's different from ID:**
- ID assumes perfect aiming at the target center
- IDe accounts for actual performance variability
- If participants are very accurate, We will be smaller than W, making IDe larger than ID
- If participants are less accurate, We will be larger, making IDe smaller

**Example:**
- Effective Distance (De) = 198 pixels (actual average movement)
- Effective Width (We) = 45 pixels (based on hit distribution)
- IDe = log₂(198/45 + 1) = **2.48 bits**

**Interpretation:**
- IDe reflects the true task difficulty for *this specific user*
- Better for comparing performance across different input devices
- Accounts for speed-accuracy tradeoff

---

### 3. Throughput (TP)

**Formula:** `Throughput = IDe / Time × 1000`

**What it measures:** Information processing rate - how efficiently you can complete pointing tasks

**Units:** bits per second (bits/s)

**When it's calculated:** After IDe is calculated (requires multiple trials)

**Example:**
- IDe = 2.48 bits
- Time = 567 ms
- Throughput = 2.48 / 0.567 = **4.37 bits/s**

**Interpretation:**
- **Higher is better** - more efficient pointing
- Typical values:
  - Mouse: 3.7 - 4.9 bits/s
  - Touchpad: 3.0 - 4.5 bits/s  
  - Touch screen: 2.5 - 4.0 bits/s
  - Eye tracking: 2.0 - 3.5 bits/s
- Throughput is the **gold standard** metric for comparing input devices
- Device-independent (accounts for both speed and accuracy)

---

## Why Some Values Might Be Empty

### ID is empty:
- ❌ The trial was an outlier (took > 2000ms) and was excluded
- ❌ Bug in the code (should always be calculated)

### IDe and Throughput are empty:
- ⚠️ Not enough trials yet (need at least 3 trials with same distance/width combination)
- ⚠️ High variability (calculation requires stable performance)
- ⚠️ `updatePlots()` hasn't been called yet

**After the fix:** All three metrics should now be populated for every trial!

---

## Fitts's Law

The fundamental equation:

**MT = a + b × ID**

Where:
- **MT** = Movement Time
- **a** = Reaction time intercept (constant)
- **b** = Slope (constant)
- **ID** = Index of Difficulty

**What it means:**
- Movement time increases linearly with ID
- The relationship is remarkably consistent across different:
  - Input devices
  - Target sizes
  - Target distances
  - User skill levels

**Using your data:**

To verify Fitts's Law with your collected data:

1. Plot Time (ms) vs. ID
2. Fit a linear regression line
3. Check R² value (should be > 0.95 for good data)
4. The slope (b) tells you how much time increases per bit of difficulty
5. The intercept (a) tells you the base reaction time

---

## Understanding the Effective Width (We)

The effective width is calculated as:

**We = 4.133 × σ**

Where σ (sigma) is the standard deviation of hit positions.

**Why 4.133?**
- This constant comes from assuming hits follow a normal distribution
- 4.133σ covers **96%** of hits (roughly ±2σ from the mean)
- This is the ISO 9241-9 standard for measuring pointing device performance

**Example:**

If participants click with these X offsets from target center:
- [-2, 1, 3, -1, 0, 2, -3, 1] pixels

Then:
- σ = 2.0 pixels (standard deviation)
- We = 4.133 × 2.0 = **8.27 pixels**

---

## For Analysis

### Comparing Devices

To compare Mouse vs Touchpad:

```
Average Throughput (Mouse) vs Average Throughput (Touchpad)
```

Higher throughput = better performance

### Verifying Fitts's Law

Linear regression of Time vs ID:
- R² > 0.95 indicates good fit
- Slope (b) = sensitivity to task difficulty
- Intercept (a) = base reaction time

### Speed-Accuracy Tradeoff

Compare:
- **Speed**: Lower Time (ms)
- **Accuracy**: Smaller We (effective width)

Users who move faster but are less accurate may have similar throughput to those who move slower but more accurately.

---

## References

- Fitts, P. M. (1954). "The information capacity of the human motor system in controlling the amplitude of movement"
- MacKenzie, I. S. (1992). "Fitts' law as a research and design tool in human-computer interaction"
- ISO 9241-9:2000 - Ergonomic requirements for office work with visual display terminals

