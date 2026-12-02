# TradingView Feed Label Hider

A small Manifest V3 Chromium extension that hides the English **Get primary feed** and **Indicative data** labels on TradingView chart headers. Compatible with Comet, Brave and Chrome.

This is cosmetic only: it does not change market data, exchange subscriptions, prices, or feed entitlements. A small feed icon may remain.

## Install

1. Download this repository using Code > Download ZIP and extract it to a permanent folder.
2. Open chrome://extensions (or brave://extensions).
3. Enable Developer mode and choose Load unpacked.
4. Select the folder containing manifest.json.
5. Refresh your TradingView chart tabs.

Keep that folder: the browser loads the extension from it. To update, replace the source, click Reload on the extension card, then refresh TradingView. To restore the labels, disable the extension and refresh.

## Files

- manifest.json: restricts the extension to HTTPS TradingView chart URLs, including regional subdomains.
- content.js: matches exact English labels and marks their containers to be hidden; observes DOM updates for dynamically rendered charts and symbol changes.
- hide.css: hides only marked elements.
- INSTALL.txt: quick installation instructions.

No remote code, network requests, tracking, background service, or storage. DOM changes are scanned on animation frames. Very busy pages may benefit from future scan optimization. It avoids hiding a header containing unrelated text, a canvas, input, or table.

## Validation and limitations

JavaScript syntax checked with node --check. Installed and live-verified in Comet; labels disappeared while the chart, exchange and market-open status remained. Installed and enabled in Brave; a separate Brave live-chart test has not been performed. TradingView UI changes or other interface languages may require maintenance.

## Troubleshooting

If labels remain, refresh the chart, confirm the extension is enabled, verify the URL contains /chart/, and confirm the interface is English. After changing source, reload both the extension and the chart. Existing open tabs need a refresh after installation.

Not affiliated with TradingView or any browser vendor. No license has been selected.
