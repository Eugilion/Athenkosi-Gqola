# Quality-Control Rules

| ID | Dimension | Test | Exception handling |
|---|---|---|---|
| QC-01 | Completeness | Required fields are populated | Flag blanks; obtain values from authorised source |
| QC-02 | Uniqueness | Order ID is unique | Flag duplicates; investigate before merging/deleting |
| QC-03 | Validity | Email contains @ and a domain suffix | Flag invalid values; confirm with source |
| QC-04 | Validity | Phone is 10 digits beginning with 0 after normalisation | Normalise valid +27 format; flag other values |
| QC-05 | Consistency | Region matches approved province labels | Map formatting variants to controlled labels |
| QC-06 | Validity | Quantity is a positive whole number | Flag missing, text or non-positive values |
| QC-07 | Validity | Unit price is numeric and positive | Verify against approved price list |
| QC-08 | Consistency | Payment status is Paid, Pending or Refunded | Map case variants; investigate other values |
| QC-09 | Consistency | Delivery status is Delivered, Processing, Dispatched or Cancelled | Map case variants; investigate other values |
| QC-10 | Accuracy | Values agree with source records | Compare with authoritative source; internal checks alone cannot prove accuracy |
