# Portfolio Photo Slots (`assets/photos/`)

Drop real photos into `~/Desktop/portfolio-photos/` (or directly into this folder) using the filenames below, then run:

```bash
python3 scripts/sync_photos.py
```

The script automatically resizes images to web-friendly width (max 1600px), strips EXIF GPS metadata for privacy, converts `.heic`/`.png`/`.jpg` to clean `.jpg`, and places them here. The site automatically swaps each editorial card to the real photo with lightbox zoom.

| Slot filename | Section / Card | Recommended photo | Privacy check |
|---|---|---|---|
| `field-kmac-onsite.jpg` | Field Wall #1 (wide) + KMAC card | Running an on-site KMAC training session (microphone, venue setup, briefing) | Blur or avoid client logos (KEA/KECO) & close-up trainee faces |
| `field-travel-setup.jpg` | Field Wall #2 | Nationwide travel / regional venue setup (Ulsan, Busan, Daejeon, Jeonju, KINTEX) | No confidential client documents or plant interior shots |
| `field-volunteer-youth.jpg` | Field Wall #3 + People Ops card | Seoul Youth Volunteer Corps 22-week workshop or team group shot | Blur children's faces or use back-view / team-only cut |
| `field-jimff-ops.jpg` | Field Wall #4 | Jecheon International Music & Film Festival (JIMFF) staff / shuttle ops cut | Avoid close-up bystander faces |
| `field-hr-academy.jpg` | Field Wall #5 | Next-Gen HR Academy presentation, facilitator session, or Cohort 38 interviews | Avoid confidential applicant sheets |
| `field-gpbl-irvine.jpg` | Field Wall #6 (wide) | Global PBL Irvine team presentation or campus collaboration | Public-safe group / presentation shot |
