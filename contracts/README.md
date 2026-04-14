# CheckIn contract (Base)

Solidity `CheckIn.sol`: one `checkIn()` per UTC calendar day per address, `msg.value` must be zero, optional streak when consecutive days.

## Test

```bash
forge test
```

## Deploy (example)

Set `BASE_RPC_URL` and private key via Foundry env / `cast wallet`, then:

```bash
forge create src/CheckIn.sol:CheckIn --rpc-url "$BASE_RPC_URL" --private-key "$PK"
```

Copy the deployed address into `NEXT_PUBLIC_CHECK_IN_CONTRACT_ADDRESS` for the `web/` app (Vercel project env).
