# Placeholders to fill in

Search the files for `[` and `{{` to find each one.

## Booking links (Jane)
- `[JANE_URL]`: main "Book a session" link
- `[JANE_CONSULT_URL]`: free 15-minute consult booking
- `[JANE_URL_CHRISTINA]`, `[JANE_URL_MEGAN]`, `[JANE_URL_SALLY]`, `[JANE_URL_STUDENT]`: booking link for each clinician

## Fees (index.html, fees.html)
- Individual / couples-family / 80-min fee for each clinician: `[FEE_C_*]`, `[FEE_M_*]`, `[FEE_S_*]`
- Student clinician fee `$[X]`, `[STUDENT_NAME]`, `[PROGRAM]`, `[SUPERVISOR_NAME, credentials]`, current wait `[X] weeks`
- Sliding scale range `$[MIN]–$[MAX]`, `[SLIDING_SCALE_CRITERIA]`, how often spots are reviewed
- `[PAYMENT_METHODS]`, cancellation notice hours, `[CANCELLATION_FEE]`, `[DIRECT_BILLING]` (or delete that sentence)

## Credentials and trust
- Registration numbers: `[REG_C]` (OCSWSSW), `[REG_M]` (CRPO), `[REG_S]` (OCSWSSW)
- Who completed AEDP Level 2: `[CLINICIAN]` in "Why clients choose us"
- Modalities for each clinician, and each "Works best with…" line (`[WHO_*]`)
- Google rating: `[RATING]`, `[COUNT]`, `[GOOGLE_REVIEWS_URL]`. Hide the block until reviews exist.

## Practice details (NAP and schema)
- `[STREET_ADDRESS]`, `[POSTAL_CODE]`, `[HOURS]`, `[OPENS]`/`[CLOSES]` in the JSON-LD
- `[GOOGLE_BUSINESS_PROFILE_URL]`, `[PSYCHOLOGY_TODAY_URL]` (sameAs; delete any you don't have)
- "Most new clients start within `[X] days`" (3 places). Use a number you can back up.

## Alberta flag (index.html hero)
- The hidden `<span class="flag" hidden>` only shows once a clinician is registered in Alberta. Fill in `[CLINICIAN]`, `[AB_REGULATOR]`, `[AB_REG_NO]`, then remove `hidden`. Also add Alberta to `areaServed` in the schema.

## Niche cards and pages
- `[CLINICIAN]` on each of the 4 culture cards
- Copy `therapy/south-asian-women.html` for: mixed-identity, high-pressure-professionals, students. Replace every `{{…}}`. The example copy is written for South Asian women; have the clinician check it.

## Images (assets/img/)
- `team/christina.jpg`, `megan.jpg`, `sally.jpg`, `daria.jpg`: real headshots, square, at least 288×288, under 60 KB each (WebP or optimised JPEG). Check that the alt text matches each photo.
- `og.jpg`: 1200×630 share image (a photo of the practice or a calm abstract).
- The abstract "art" panels are pure CSS, with no stock photos. Swap in real office photos if you like.

## Concern-card links
- The 8 concern cards and "See all areas" point to URLs like `/anxiety-therapy-toronto/`. Match these to your existing page slugs, or add 301 redirects.
