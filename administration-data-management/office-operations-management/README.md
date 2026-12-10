# ADM-004 — Office Operations Management

## Project status

Starter project published. The inventory, procurement and supplier register templates are ready for a synthetic-data walkthrough.

## Scenario

A fictional office needs basic controls to monitor office supplies, record purchasing requests and maintain a structured supplier directory.

## Deliverables

- `inventory-register.csv` — item quantities, reorder thresholds and storage locations.
- `procurement-tracker.csv` — request, approval, order and delivery status.
- `supplier-register.csv` — supplier contact and service information.

## Skills demonstrated

- Inventory record maintenance
- Reorder monitoring
- Procurement workflow tracking
- Supplier information management
- Status reporting and follow-up
- Basic operational controls

## Suggested workflow

1. Record each stock item using a unique item ID.
2. Update stock movements using approved source documents.
3. Flag items at or below their reorder threshold.
4. Record a purchase request and its approval status.
5. Track quotation, order and delivery milestones.
6. Confirm receipt before closing the request.
7. Review supplier details periodically.
8. Prepare a short monthly exception and outstanding-order report.

## Controls

- Separate request, approval and receipt fields.
- Do not mark an order as received until delivery is confirmed.
- Preserve a record of changes to stock quantities.
- Restrict supplier banking and personal information to approved systems.
- Use fictional supplier details in this public project.

## Practical verification checklist

- [ ] Add five fictional inventory items.
- [ ] Identify two items that meet their reorder threshold.
- [ ] Create two fictional procurement requests.
- [ ] Update one request through approval, ordering and receipt.
- [ ] Create a supplier register with fictional details.
- [ ] Produce a short outstanding-orders summary.
