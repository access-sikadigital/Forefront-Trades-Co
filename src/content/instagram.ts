/**
 * "From our Instagram" grid (client, 1 Dec 2026). Hand-picked, not a live feed:
 * each tile is a project photo already on the site, linked to the Instagram post
 * of the same kind of room. Update by hand when new posts go up.
 */
const ig = (id: string) => `https://www.instagram.com/forefronttradesco/p/${id}/`;
const p = (path: string, alt: string) => ({ src: `/images/projects/${path}`, alt });

export const instagram = {
  handle: "forefronttradesco",
  url: "https://www.instagram.com/forefronttradesco/",
  bio: "Renovations and extensions across Melbourne. Kitchens, bathrooms, laundries and extensions.",
  posts: [
    { href: ig("DgY94UyFk54"), image: p("footscray/kitchen-island-run.jpg", "White island kitchen with gas cooktop, Footscray") },
    { href: ig("DfwaU5QnxVb"), image: p("footscray/bathroom-bath-double-vanity.jpg", "Bathroom with freestanding bath and double vanity, Footscray") },
    { href: ig("Df06nusFNKg"), image: p("footscray/walk-in-robe.jpg", "Walk-in robe with built-in shelving, Footscray") },
    { href: ig("DfWBNs9Dd02"), image: p("footscray/kitchen-dining.jpg", "Open-plan kitchen and dining, Footscray") },
    { href: ig("DfosPtxFHlQ"), image: p("altona/vanity.jpg", "Bathroom vanity with lighting, Altona") },
    { href: ig("DfHNw0qkSNT"), image: p("footscray/kitchen-sink-run.jpg", "Shaker cabinetry with brass tapware, Footscray") },
    { href: ig("De86eTRFO9A"), image: p("bentleigh/vanity.jpg", "Bathroom vanity and basin, Bentleigh") },
    { href: "https://www.instagram.com/forefronttradesco/reel/DetdtsalAto/", image: p("craigieburn/theatre.jpg", "Theatre room in a full renovation and extension, Craigieburn") },
  ],
};
