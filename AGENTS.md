# Architecture rules
- Share admin CSV columns, import planning, and data-health predicates in one pure module so exports, previews, filters, and tests use identical rules.
- Keep bulk import previews read-only until explicit confirmation; match existing records by ID then slug and send only non-empty supplied fields on updates.
- Record requested shop actions in the existing app_events store without user identity and also emit catalogued project events at existing successful action handlers.