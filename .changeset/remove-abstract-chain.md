---
"@lifi/types": major
---

Remove the deprecated chain Abstract (`ABS`, 2741) from `ChainKey` and `ChainId`. The chain shut down on 2026-12-15.
No coin key goes with it: every coin Abstract had (`ETH`, `USDT`, `USDCe`, `WETH`) is on other chains too.
