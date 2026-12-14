## Application rules

- Keep the requested scrolling studio experience at `/`, with same-page section navigation, so all primary journeys stay on the full editorial page.
- Define studio design tokens and visual treatments in `src/styles.css`; use shared Button variants for interactive controls to keep styling consistent.
- Keep hero artwork on a fixed equal-cell grid with proportional corners and one entrance animation; individual tile scaling breaks geometric alignment.
- Keep portfolio content and filtering in the browser-safe studio data module, and label showcase concepts as concepts to avoid implying verified client results.
- Submit inquiries through a validated public server function that inserts private records only; no public inquiry reads are permitted because requests contain personal information.
- Wire owner email notifications only after sender-domain verification; saved submissions remain the durable source of truth when email is not configured.
