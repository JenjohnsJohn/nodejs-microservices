# nodejs-microservices

Combine a required catalog lookup with optional ratings.

## Run and test

Use a clean checkout. CI runs the same commands.

```sh
node --test
```

## Example

Call `await product("tea", async () => "Tea", async () => 4)` to get a successful response with a score of four. A failed ratings service degrades to null. A failed catalog yields 503.

## Limitations

Supply trusted asynchronous adapters that enforce timeouts. Omit optional scores only when the caller can tolerate stale or absent data.

[Contribute](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT](LICENSE)
