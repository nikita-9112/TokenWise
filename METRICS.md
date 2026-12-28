# TokenWise --- Product Metrics

## 1. North Star Metric

**Weekly Completed Workload Estimates**

Definition: the number of distinct workload estimates successfully
completed by users during a calendar week.

A completed estimate means the user has supplied valid workload inputs
and the application has returned a cost-estimation result. Count
distinct completed estimate/report IDs, not page views or repeated
refreshes of the same result.

### Why this metric?

TokenWise is intended to help users understand and compare the cost of
LLM workloads. A completed estimate is a stronger signal of delivered
product value than a visit or signup alone. This metric does not, by
itself, prove retention, willingness to pay, or business success.

## 2. Supporting metrics

### Activation rate

**Definition:** users who complete their first workload estimate ÷ users
who begin the estimate flow, measured over the same cohort and time
window.

**Why it matters:** indicates whether users can move from trying the
product to receiving a useful result.

### AI-assisted intake completion rate

**Definition:** AI-assisted intake attempts that produce a valid,
reviewable workload draft ÷ total AI-assisted intake attempts.

**Why it matters:** identifies friction or reliability issues in the
optional assisted workflow. Manual entry should remain available and
should not be treated as a failure.

### Repeat estimate rate

**Definition:** users who complete another estimate within 7 days of
their first completed estimate ÷ users who completed their first
estimate and had a full 7-day observation window.

**Why it matters:** provides an early indication that users return to
compare workloads or revise assumptions.

## 3. Event instrumentation plan

Instrument the following events with timestamps and non-sensitive
identifiers:

  -----------------------------------------------------------------------
  Event                   When it fires           Useful properties
  ----------------------- ----------------------- -----------------------
  `estimate_started`      User begins a new       anonymous/user ID,
                          estimate                entry method

  `estimate_completed`    Valid estimate result   estimate ID, task type,
                          is generated            provider count

  `intake_started`        AI-assisted intake      request ID
                          begins                  

  `intake_completed`      Intake returns a valid  request ID,
                          draft                   success/failure

  `report_saved`          Report is saved         report ID
                          successfully            

  `report_shared`         Shareable report is     report ID
                          created                 
  -----------------------------------------------------------------------

Do not send API keys, OAuth tokens, raw secrets, or unnecessary personal
data to analytics. Document event definitions consistently so counts
remain comparable.

## 4. Initial review cadence

Review the North Star Metric weekly. Review activation, intake
completion, and repeat estimate rate by acquisition channel and user
cohort when sufficient data exists. During early testing, focus on
qualitative failure reasons and small-sample trends rather than claiming
statistical certainty.

## 5. Initial hypotheses and decision rules

-   If users start estimates but do not complete them, inspect
    validation errors, confusing fields, and the workload-entry
    experience.
-   If AI-assisted intake completion is low, inspect failures and
    improve the workflow without removing manual entry.
-   If users complete one estimate but do not return, interview them to
    learn whether the result solved a one-time need or whether a repeat
    workflow is missing.
-   If users share reports, investigate whether collaboration and review
    are important use cases.

Do not set performance targets or claim achieved results until a
baseline has been measured. Record the date range, sample size, and
calculation method with every reported metric.

**Current status:** This document defines the measurement plan. It does
not claim live analytics results, active users, retention, or traction.
