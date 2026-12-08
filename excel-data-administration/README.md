# Excel Data Administration & Quality Control

## Project status
Completed self-directed simulation using a synthetic 100-row order register. The workbook is designed for Microsoft Excel and demonstrates data capture review, cleaning, validation, exception logging and reporting.

## Business scenario
A fictional office-supplies business maintains an order register. The exercise tests whether the register is complete, consistent, valid and suitable for routine administration.

## Workbook structure
- **Dashboard** — formula-driven record and exception metrics, plus an exception-severity chart.
- **Raw Data** — original synthetic source rows, retained unchanged.
- **Cleaned Data** — standardised output with unresolved substantive errors retained for verification.
- **Issue Log** — source row, field, issue type, severity, recommended action and disposition.
- **Data Dictionary** — field definitions, types and validation rules.
- **QC Rules** — documented quality controls and exception handling.
- **Methodology** — workflow, limitations, privacy and integrity notes.

## Results
- Source records: **100**
- Quality issue log entries: **47**
- Formatting exceptions corrected: **34**
- Unresolved exceptions: **11**
- Duplicate-ID records requiring review: **2**
- Severity: **6 high**, **7 medium**, **34 low**

An issue-log entry is an exception, not necessarily a unique affected record. One source row can have more than one issue.

## Skills demonstrated
- Excel tables, filters and structured worksheets
- Data entry review and standardisation
- Completeness, uniqueness, validity and consistency checks
- Controlled lists and data validation
- Exception logging, severity classification and action tracking
- Data dictionaries and process documentation
- Dashboard metrics and operational reporting
- Responsible handling of uncertain data

## Data handling decisions
Safe formatting changes (for example trimming spaces, standardising case and normalising valid South African phone formats) are applied. Missing or invalid substantive values are **not invented**; they remain unresolved pending verification against an authorised source. Duplicate identifiers are flagged, not silently deleted.

## Reproduce and review
Open the Excel workbook and inspect the sheets in this order: Raw Data → Issue Log → Cleaned Data → Dashboard → Data Dictionary → QC Rules → Methodology. Dashboard formulas recalculate in a compatible spreadsheet application.

## Limitations and integrity
This is a synthetic learning exercise, not paid client work, a real operational dataset, a formal audit or evidence of production-system access. Internal checks cannot prove source accuracy; that requires comparison with authoritative records. No real customer or employee information is used.

## Repository owner
[athenkosi-gqola-sa](https://github.com/athenkosi-gqola-sa)
