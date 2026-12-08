# Data Dictionary

| Field | Definition | Type | Validation |
|---|---|---|---|
| Order ID | Unique order reference | Text | Required and unique |
| Customer Name | Customer/account name | Text | Required; trim repeated spaces |
| Email | Customer contact email | Text | Required; basic email format |
| Phone | Customer contact number | Text | Required; 10-digit local format after normalisation |
| Order Date | Date order was placed | Date | Required; valid date |
| Region | Delivery region | Text | Approved South African province label |
| Product | Ordered product/service | Text | Required; approved product catalogue |
| Quantity | Number of units ordered | Whole number | Greater than zero |
| Unit Price (ZAR) | Price per unit in rand | Decimal | Numeric and greater than zero |
| Payment Status | Payment state | Text | Paid, Pending, Refunded |
| Delivery Status | Fulfilment state | Text | Delivered, Processing, Dispatched, Cancelled |

## Important handling rules
- Do not invent missing customer, order, date or financial values.
- Validate substantive corrections against authorised source records.
- Standardise formatting only where meaning is unambiguous.
- Flag duplicate Order IDs for investigation; do not automatically delete records.
