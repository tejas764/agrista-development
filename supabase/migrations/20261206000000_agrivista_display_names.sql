-- Only update the original seeded labels. Preserve administrator-authored copy.
UPDATE public.feature_flags
SET label = 'AgriVista AI'
WHERE key = 'mitra_ai' AND label = 'Mitra AI';

UPDATE public.feature_flags
SET label = 'AgriVista Link'
WHERE key = 'link' AND label = 'Mitra Link';

UPDATE public.app_config
SET value = jsonb_set(value, '{title}', to_jsonb('AgriVista updated'::text))
WHERE key = 'app_version' AND value->>'title' = 'Market Mitra updated';

UPDATE public.app_config
SET value = jsonb_set(value, '{body}', to_jsonb('AgriVista AI can read answers aloud and notify you about market and weather changes.'::text))
WHERE key = 'app_version'
  AND value->>'body' = 'Mitra now speaks with natural voices and can alert you about market and weather changes.';
