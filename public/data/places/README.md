# Canadian place lookup

Contains information licensed under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada). Sources are Natural Resources Canada’s [Canadian Geographical Names Database](https://open.canada.ca/data/en/dataset/e27c6eba-3c5d-4051-9db2-082dc6411c2c) and Statistics Canada’s [2026 Census boundary files](https://open.canada.ca/data/en/dataset/edf21f3a-33c2-4602-9694-d6e1361692a9). Vendors.ca selected, joined and reformatted these data. The data providers do not endorse Vendors.ca or its services.

Each provincial or territorial shard is named with its two-letter postal abbreviation in lowercase. Each JSON row contains the following fields in order.

| Field | Contents |
| --- | --- |
| id | A census subdivision UID prefixed with `c-`, or a CGNDB name identifier prefixed with `g-`. |
| name | Printed official name. Bilingual municipal names retain Statistics Canada’s combined form. |
| type | Place or municipal designation. |
| region | Containing municipality, census division or descriptive location supplied by NRCan, where available. |
| lat, lon | Gazetteer coordinates in decimal degrees, rounded to four decimals. Both are null if there is no matched point. |
| aliases | Other supplied official names, syllabic forms and selected municipal lookup names. |

The gazetteer includes current community, settlement, locality and neighbourhood names. The build removes railway and postal facilities, features classified as former or abandoned, and other non-community features. The municipal layer includes rural municipalities, reserves and other municipal equivalents. Purely statistical areas such as unorganized subdivisions are used as geographic context. Municipalities and an identically named town or neighbourhood can be distinct search results. Where sources match by name, geography and designation, the resulting record keeps the census identifier. Locations and boundaries are approximate. A listing identifies a geographic area and makes no assertion about population or vending availability.

The [Town of Mount Royal](https://www.ville.mont-royal.qc.ca/en/my-town/living-in-tmr/portrait-of-my-town) and [Québec City](https://www.ville.quebec.qc.ca/en/citoyens/immigrants/index.aspx) also use English lookup names. Those aliases are attached to the official municipal identifiers.

Run `python3 scripts/build-places.py` at the repository root to refresh the files. The script requires Python 3 and network access to the public government archives. Pass `--cache /path/to/snapshots` to retain the original files or replay a saved snapshot offline. The manifest stores source dates, input hashes, counts and field order. An updated weekly gazetteer can change names, identifiers and counts across snapshots.
