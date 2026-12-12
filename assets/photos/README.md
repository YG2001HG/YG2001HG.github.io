# Portfolio photos (`assets/photos/`)

Every photo here is public. Before adding one: blur or crop out faces of other people (always for children), client logos, vendor marks and internal documents. Strip EXIF (the sync script does this).

```bash
python3 scripts/sync_photos.py ~/Desktop/portfolio-photos
```

The script converts to JPEG, max 1600px on the long side.

| File | Used on | Source | Privacy treatment |
|---|---|---|---|
| `kmac-podium.jpg` | Home hero, KMAC case page | 영규 upload `kmac1.jpg` | Other faces and the slide already blurred by 영규; cropped toward the podium |
| `kmac-buses.jpg` | Home KMAC card, KMAC case page | 영규 upload `kmac3.HEIC` | Plates, bus company names, taxi, venue sign logo blurred; sky trimmed |
| `kmac-session.jpg` | Home On site strip | 영규 upload `kmac6.HEIC` | All visible faces and a name badge blurred; ceiling trimmed |
| `kmac-dining.jpg` | KMAC case page | 영규 upload `kmac4.png` | No people or logos |
| `hr-presenting.jpg` | Home HR Academy card, HR Academy case page | 영규 upload `hr academy1.png` | Venue crest on the podium blurred; others shown from behind |
| `hr-session.jpg` | HR Academy case page | 영규 upload `hr academy3.jpg` | Other faces already blurred by 영규 |
| `volunteer-class-wide.jpg`, `volunteer-class.jpg` | Home community card (wide crop), community case page | 영규 upload `volunteer2.JPG` | Every child's face blurred |
| `jimff-night.jpg` | Community case page | 영규 upload `jimfree3.heic` | Car plates blurred; cropped to 4:3 |
| `jimff-timetable.jpg` | Community case page | 영규 upload `jimfree2.JPG` | Background truck blurred |

| `hr-cohort.jpg` | Home On site strip | 영규 upload `hr academy2.png` | Others' faces already blurred by 영규 |
| `volunteer-ceremony.jpg` | Home On site strip | 영규 upload `volunteer3.jpg` | Official's face blurred; others already blurred |

| `kmac-lobby.jpg` | KMAC case page | 영규 upload (lobby) | Ceiling cropped; small desk sign removed; no other people |
| `kmac-auditorium.jpg` | KMAC case page | 영규 upload | Projection slide and a few side-facing faces softly blurred (feathered Gaussian) |
| `kmac-hall.jpg` | KMAC case page | 영규 upload | Projection screen and the front audience area softly blurred (feathered Gaussian) |

Not used from the uploads: `kmac2.heic` (gift-brand boxes and a car plate fill the frame), `kmac5.png` (badge artwork carries the client program's design).

## Adding or swapping a photo

Each home card and case page points at one file. To swap, overwrite the file with the same name. To use a new JIMFF or Irvine photo, add the file here, then change the `photo` key for that card in the page (home card image, and the `case-photos` figure on the case page). Keep a photo in one card only, so nothing repeats on the home page.

Also not used: `volunteer1.JPG` (many children's faces, busy frame), `jimfree1.heic` (staff badge with barcode), `jimfree4.heic` (scenery only).
