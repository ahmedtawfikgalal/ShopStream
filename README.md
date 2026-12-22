# ShopStream

**Ahmed Tawfik Galal - Front End Track Graduation Project**

[LinkedIn](https://www.linkedin.com/in/ahmed-tawfik-1a2870173/)

E-commerce store and admin panel, built with React, React Router and React Bootstrap.

> **Status:** in progress.

## Run it locally

```bash
git clone https://github.com/ahmedtawfikgalal/ShopStream.git
cd ShopStream
npm install
cp .env.example .env
npm run dev
```

## Good to know

- This is a graduation project, not a real shop.
- The data comes from [DummyJSON](https://dummyjson.com), a practice API. It does not save changes.
- Checkout is for practice only. No real payment is made.

## CI and AI code review

Every pull request gets two independent checks:

- **CI** runs lint and build.
- **AI review** reads the change and reports possible bugs. I fix them myself: the AI never changes code.

```
Pull request ─► review (Gemini, read-only) ─► publish (plain script) ─► GitHub issues + AI gate
                          ▲                                                    │
                          └──────────── I push a fix or comment ◄──────────────┘
```

| Finding | GitHub issue | Blocks the merge |
| --- | --- | --- |
| Critical or high | Yes | Yes |
| Medium | Yes | No |
| Low, or not sure | Comment only | No |

**How it stays safe**

- The job with the AI key cannot write to GitHub. The job that writes has no AI and no AI key.
- The scripts run from `main`, and the code of the pull request is only read, never run.
- The script drops findings that quote code that is not in the file.
- An issue closes as fixed only if the code changed and the AI quotes the code that proves it.
- `/dismiss` and a reason gives me the final word when the AI is wrong.

**Limits:** the AI can miss bugs or report false ones, and the free model is sometimes busy. A green gate means "no known critical or high issues", not "no bugs".

The rules of the reviewer are in [`contract.md`](.github/ai-review/contract.md).
