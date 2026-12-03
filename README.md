# Project 3 - Chrome DevTools

This project copies the current Kiwi game from Project 2 and adds a Chrome DevTools practice section below it.

## Run locally

Open the folder in VS Code and use Live Server, or run `python serve.py` and open `http://127.0.0.1:8383/` in Chrome. Use HTTP so the missing-image demonstration returns a real 404. Press F12 to open DevTools.

## Demonstrations

- **Log examples** writes info, warning, error, table, group, and CSS-styled messages to Console.
- **Request missing image (404)** requests an intentionally absent file.
- **Trigger TypeError** attempts to call a method on `undefined`.
- **Run slow handler** keeps one click handler busy for about 450 ms. Enable Verbose in Console to see Chrome's violation message.
- **Run buggy example** preserves the string-concatenation error for reproduction.
- **Run preview** uses the corrected numeric calculation in `debug-case.js`.

The game starts at 90 happiness and drains at 1 point per second, matching the current Project 2 source. The practice controls do not change the game's pet stats.

## Documentation

The PDF is [assets/Project3_DevTools_Report.pdf](assets/Project3_DevTools_Report.pdf). Its labeled screenshots are stored in `assets/screenshots/`. The saved buggy version is `assets/debug-case.before.js`. The fixed version is `debug-case.js`.

The report demonstrates Console filters, a line-of-code breakpoint, paused Scope and Watch values, the Console drawer, and verification of the saved fix after reloading. This Chrome build no longer supports direct live editing, so the persisted file was reloaded to verify the fix.

## Official references

- [Log messages in the Console](https://developer.chrome.com/docs/devtools/console/log/)
- [Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript/)
- [Console logging companion demo](https://chrome.dev/devtools-console-log/)
- [JavaScript debugging companion demo](https://googlechrome.github.io/devtools-samples/debug-js/get-started)

Publish this folder in a new GitHub repository for Project 3. The original Project 2 folder is kept separate.
