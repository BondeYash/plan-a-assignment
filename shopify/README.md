# Task 2B: Aurum & Co. (Shopify)

Built on Dawn 16.2.0. This folder has only the files I added or changed, in the same folders as the theme.

| File | Status | Purpose |
| --- | --- | --- |
| `sections/shop-by-occasion.liquid` | New | The section and its customiser settings |
| `assets/section-shop-by-occasion.css` | New | Three columns on desktop, sideways scroll on mobile |
| `snippets/free-shipping-message.liquid` | New | "Free shipping above ₹X" |
| `sections/main-product.liquid` | Changed | One line that shows the message under the price |
| `config/settings_schema.json` | Changed | Adds the "Free shipping" theme setting |

The original Dawn versions of the two changed files were committed first, so `git log -p` shows the exact edits.

## Install

1. Start from a copy of Dawn 16.2.0.
2. Copy these folders over the theme, then upload it with `shopify theme push`.
3. In the theme customiser, choose **Add section > Shop by occasion** on the home page.
4. Set the amount in **Theme settings > Free shipping**. The message stays hidden until you do.

## Decisions

- **No JavaScript:** CSS scroll snap handles the mobile scroll, so there is no script to load.
- **Fallbacks:** a card without its own image or title uses the collection's.
- **Images:** `image_url` and `image_tag` create the `srcset`, and `sizes` matches the real card width. All images load lazily.
- **Alt text:** comes from the image in Shopify, or the card title if none is set.
- **Currency symbol:** the message uses Shopify's money format, so it always matches the product price. ₹ or Rs. is chosen in the store settings.
- **Other currencies:** the message is hidden for shoppers who see another currency, because the amount would be wrong.
- **Message only:** the free shipping rate itself is set up under Shopify's shipping settings.
- **Store name:** "Aurum and Co", because Shopify does not allow "&" or "." when a store is created.

## What I would improve

Move the message text into Dawn's language files so it can be translated.

## Photos

Public domain (CC0) from rawpixel, found through Openverse.
