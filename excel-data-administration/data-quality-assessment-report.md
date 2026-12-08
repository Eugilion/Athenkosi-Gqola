# Data Quality Assessment Report

## Executive summary
This review covers **100 synthetic order records** created for a simulated office-supplies business. It demonstrates a repeatable data quality workflow; it is not a real client engagement or audit.

| Measure | Result |
|---|---:|
| Source records | 100 |
| Issue-log entries | 47 |
| Formatting exceptions corrected | 34 |
| Unresolved exceptions | 11 |
| Duplicate-ID records requiring review | 2 |
| High severity | 6 |
| Medium severity | 7 |
| Low severity | 34 |

An issue-log entry is an exception, not necessarily a unique affected record. One row can have multiple issues.

## Controls applied
1. Required-field completeness checks.
2. Unique order identifier checks.
3. Basic email format checks.
4. Phone format validation and safe normalisation.
5. Approved region, product and status values.
6. Positive whole-number quantity checks.
7. Numeric and positive unit-price checks.
8. Duplicate identification without automatic deletion.
9. Exception logging with severity, recommended action and disposition.
10. Data dictionary and documented methodology.

## Treatment principles
- Safe formatting inconsistencies were standardised.
- Missing or invalid substantive values were not guessed. They remain unresolved for authorised source verification.
- Duplicate order identifiers were retained and flagged for review.
- Internal consistency checks do not prove factual accuracy. Accuracy requires comparison with an authoritative source.

## Recommended operational actions
- Resolve high-severity exceptions before using the register for fulfilment or financial reporting.
- Confirm duplicate IDs against original order documentation.
- Obtain missing contact details only from authorised records.
- Validate prices against the approved product price list.
- Restrict access to customer records and retain only information needed for the business purpose.
- Repeat quality checks after every import or update.

## Limitations
All records are synthetic. The dataset cannot demonstrate real-world source accuracy, operational performance or regulatory compliance.

## Portfolio disclosure
Self-directed simulated project created to demonstrate data capture, cleaning, validation, exception handling, documentation and reporting. No real customer information or paid client work is represented.
