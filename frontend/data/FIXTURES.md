# Catalog fixture status

This is demo data, not a verified retail catalog. All prices, conditions,
accessories, and availability are fictional. Do not use it as purchasing advice.

`products.ts` is the single product fixture source; `inventory-units.ts` is the
single unit fixture source. Product IDs connect the two. When Python is added,
expose or migrate these fixtures through one catalog contract rather than
maintaining separately edited Python copies.

The four storage listings and two monitors come from the user-supplied Fake Store
API sample. Their names/specifications remain unverified; no manufacturer source
has been checked. Capacities use decimal GB (2 TB = 2000 GB). Marketing promises,
ratings, and warranty claims have not been imported. Clothing and jewelry are
excluded.

The three original learning listings retain their original IDs with demo labels.
The game, air fryer, and power bank specifications are illustrative fictional
values. Four audio products and a USB-C hub are entirely fictional, including
their specification values. Water resistance alone does not establish workout
fit; microphone presence does not establish call quality.

Images use `{ url, alt }` records. Empty arrays mean no image is supplied yet.
TVs have a type definition but no fixture yet. Unknown specification fields are
omitted rather than converted to false/zero.

The fixtures include available, reserved, and sold units; different new/used prices;
different accessories; and an appliance with no available unit.

Before the final demo, replace or verify real-model specifications used for
recommendations and record source URLs and verification dates. Product starting
prices must be derived only from available units. React cards do not display unit
pricing yet.
