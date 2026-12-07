---
"@lifi/types": minor
---

Add optional `fillUnknownReason` to `BatchStatusCall`: `AMBIGUOUS_FILL` marks a call of a bundle whose fill can't be told apart from another call's, so it stays `PENDING`.
