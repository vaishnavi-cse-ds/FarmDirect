# FarmDirect Firestore Security Specification

## 1. Data Invariants
1. **User Profile PII Isolation**: A user profile at `/users/{userId}` can only be read, created, or updated by `request.auth.uid == userId` with a verified email (`email_verified == true`). `uid` and `createdAt` are immutable after creation.
2. **Produce Lot Ownership**: A produce lot at `/produceLots/{lotId}` must always bind `ownerId == request.auth.uid` on creation. Only the owning farmer may update or delete it, and `ownerId` and `createdAt` are immutable.
3. **Order Privacy & Terminal State Locking**: An order at `/orders/{orderId}` can only be read or created by `buyerId == request.auth.uid`. Once an order reaches `status == 'delivered'`, no further updates are permitted. Monetary totals (`total`, `subtotal`, `logisticsFee`), `items`, `buyerId`, and `createdAt` cannot be mutated after placement.
4. **Price Alert Ownership**: A price alert at `/priceAlerts/{alertId}` can only be read, created, updated, or deleted by `userId == request.auth.uid`.

## 2. Dirty Dozen Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated Profile Read**: Unauthenticated `get(/users/user123)` -> DENIED.
2. **Cross-User Profile Read (PII Leak)**: Signed-in `alice` reads `get(/users/bob)` -> DENIED.
3. **Shadow Field Injection on User Profile**: `alice` creates `/users/alice` with `{ ..., isAdmin: true }` -> DENIED by `hasOnly(...)`.
4. **UID Spoofing on User Create**: `alice` creates `/users/alice` with `{ uid: "bob", ... }` -> DENIED by `data.uid == request.auth.uid`.
5. **Unverified Email Write**: Signed-in user with `email_verified: false` creates `/produceLots/lot1` -> DENIED.
6. **Produce Lot Ownership Hijack**: `bob` updates `alice`'s `/produceLots/lot1` -> DENIED by `existing().ownerId == request.auth.uid`.
7. **Oversized Description DoS**: `alice` sets `description` to 2,000 characters -> DENIED by `.size() <= 500`.
8. **Invalid Document ID Poisoning**: `alice` writes to `/produceLots/bad$id!` -> DENIED by `isValidId(lotId)`.
9. **Cross-User Order Scraping**: `bob` runs `list(/orders)` without matching `buyerId == bob` -> DENIED by `resource.data.buyerId == request.auth.uid`.
10. **Order Total Tampering on Update**: `alice` updates her order's `total` from `1575` to `1` -> DENIED by `affectedKeys().hasOnly(['status', 'updatedAt'])`.
11. **Delivered Order Reopening**: `alice` updates an order whose `existing().status == 'delivered'` back to `'placed'` -> DENIED by terminal state gate.
12. **Client Timestamp Forgery**: `alice` creates an order with backdated `createdAt` instead of `request.time` -> DENIED by `incoming().createdAt == request.time`.
