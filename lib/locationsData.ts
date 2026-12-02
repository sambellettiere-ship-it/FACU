// Per-city landing-page content. Shared between the location pages and the
// sitemap so every service area is guaranteed to be crawlable and consistent.
export interface LocationInfo {
  city: string;
  state: string;
  title: string;
  description: string;
  longText: string;
  seoTarget: string;
  highlights: string[];
}

export const locationsData: Record<string, LocationInfo> = {
  'champaign-il': {
    city: 'Champaign',
    state: 'IL',
    title: 'Garbage Can Cleaning & Pressure Washing in Champaign, IL',
    description:
      'Curbside garbage can & trash bin cleaning in Champaign, IL from $48 — no need to be home. Plus pressure washing, soft washing and dumpster cleaning for homes and businesses.',
    longText:
      'For top-tier Champaign pressure washing and professional exterior cleaning services, homeowners and business managers choose Rob & Ray at Funk Away GCS. From the lively student neighborhoods near the University of Illinois campus to quiet residential streets in Southwest Champaign, our high-temperature hot vapor washing removes grease, rust, algae, and mold from siding, driveways, decks, and fences. We also eliminate the foul stink, maggots, and harmful bacteria from your residential trash cans and commercial dumpsters, keeping your environment perfectly pleasant and sanitized.',
    seoTarget: 'Garbage Can Cleaning in Champaign',
    highlights: [
      'Eco-friendly hot water extraction',
      'Soft washing for sensitive vinyl siding',
      'Deep oil-stain concrete power washing',
      'Elimination of flies, maggots, and odors with Garbage Guard strips',
    ],
  },
  'urbana-il': {
    city: 'Urbana',
    state: 'IL',
    title: 'Garbage Can & Gutter Cleaning in Urbana, IL',
    description:
      'Garbage can cleaning at your curb in Urbana, IL from $48, plus gutter cleaning, soft-wash siding and driveway pressure washing.',
    longText:
      'Keep your property clean and beautiful with our dedicated Urbana pressure washing and exterior restoration services. Urbana’s beautiful historic homes and wood decks require gentle, expert care. Our soft-wash siding and roof cleaning technologies safely peel away black streaks and organic algae without damaging paint or finishes. Meanwhile, our high-power driveway pressure cleaning restores concrete walkways. We also sanitize residential roll-off garbage bins and commercial dumpsters across Urbana to eliminate maggots, disease-spreading pests, and foul odors.',
    seoTarget: 'Garbage Can Cleaning in Urbana',
    highlights: [
      'Gentle soft washing for historic homes',
      'Downspout flushing & gutter cleaning',
      'Wood & composite fence staining and sealing',
      'High-temperature hot vapor bin sanitization',
    ],
  },
  'savoy-il': {
    city: 'Savoy',
    state: 'IL',
    title: 'Trash Can Cleaning & Pressure Washing in Savoy, IL',
    description:
      'Trash can and recycling bin cleaning in Savoy, IL from $48, plus driveway, patio and house pressure washing for homeowners and HOAs.',
    longText:
      'In Savoy, IL, local homeowners trust Funk Away to prevent HOA violations, maintain remarkable curb appeal, and sanitize foul-smelling garbage bins. Our high-pressure hot water systems clean dirty concrete pathways, remove mold from deck surfaces, and restore vinyl siding to like-new condition. With our commercial-grade equipment and specialized pest deterrence treatments, we ensure your outdoor bins remain completely odor-free and safe from pests.',
    seoTarget: 'Trash Can Cleaning in Savoy',
    highlights: [
      'HOA-approved exterior house washing',
      'Driveway, sidewalk, and patio pressure washing',
      'Garbage can sanitizing with natural antibacterial agents',
      'Commercial dumpster pad deep cleanings',
    ],
  },
  'mahomet-il': {
    city: 'Mahomet',
    state: 'IL',
    title: 'Garbage Can Cleaning & Pressure Washing in Mahomet, IL',
    description:
      'Garbage can cleaning in Mahomet, IL from $48, plus soft-wash house and siding cleaning, deck restoration and driveway pressure washing.',
    longText:
      'Keeping Mahomet, IL properties clean, safe, and hygienic is our primary mission at Funk Away. We provide premium power washing for composite decks, wooden fences, and concrete driveways. Our low-pressure soft washing technique is perfect for Mahomet roofs, solar panels, and residential siding, removing organic stains gently. We also offer our signature garbage can cleaning subscription to rid your garage of flies and rotten odors.',
    seoTarget: 'Garbage Can Cleaning in Mahomet',
    highlights: [
      'Safe solar panel and roof cleaning',
      'Driveway and brick patio power washing',
      'Bacterial disinfection of home garbage cans',
      'Premium deck and fence staining',
    ],
  },
  'danville-il': {
    city: 'Danville',
    state: 'IL',
    title: 'Garbage Can & Dumpster Cleaning in Danville, IL',
    description:
      'Garbage can and commercial dumpster cleaning in Danville, IL, plus dumpster pad, sidewalk and storefront pressure washing.',
    longText:
      'Funk Away GCS is proud to offer Danville, Illinois homeowners and commercial enterprises unmatched exterior cleaning and heavy-duty sanitation. We specialize in high-pressure steam cleaning of dumpster pads, concrete walkways, storefront sidings, and brick building facades. Danville businesses look their absolute best and maintain peak sanitization with our customized commercial-grade bin wash services.',
    seoTarget: 'Bin & Dumpster Cleaning in Danville',
    highlights: [
      'Large commercial dumpster pad cleaning (3-8 yard or roll-off)',
      'High-volume steam and vapor power washing',
      'Walkway gum and grease spot removal',
      'Garbage guard pest protection strips',
    ],
  },
  'westville-il': {
    city: 'Westville',
    state: 'IL',
    title: 'Garbage Bin Cleaning & Pressure Washing in Westville, IL',
    description:
      'Garbage bin cleaning in Westville, IL from $48, plus pressure washing, fence and deck staining, gutters and windows.',
    longText:
      'Operating close to our roots, Funk Away provides friendly, expert Westville pressure washing and bin sanitization services. If your wooden fence is turning gray, or your concrete patio has dark mold patches, Rob & Ray will restore and stain them to perfection. We handle dirty, maggot-ridden garbage cans with high-heat vapor wash tools and optional pest guard strips to keep bugs completely out of your yard.',
    seoTarget: 'Garbage Bin Cleaning in Westville',
    highlights: [
      'Complete wood restoration & protective staining',
      'High-pressure hot steam garage bin cleaning',
      'Local family-owned customer care',
      'Gutters and windows detail cleaning',
    ],
  },
  'st-joseph-il': {
    city: 'St. Joseph',
    state: 'IL',
    title: 'Trash Bin Cleaning & Power Washing in St. Joseph, IL',
    description:
      'Trash bin cleaning in St. Joseph, IL from $48, plus power washing, soft-wash siding, gutter and window cleaning.',
    longText:
      'Funk Away is the premier choice for power washing and residential bin cleaning services in St. Joseph, Illinois. We restore dirty driveways, patios, siding, and roofs back to pristine condition using state-of-the-art power wash equipment. Our professional hot vapor sanitation completely sterilizes household waste canisters, removing bacteria, maggots, and terrible odors.',
    seoTarget: 'Trash Bin Cleaning in St. Joseph',
    highlights: [
      'High-temperature sanitization',
      'Residential window and screen clearing',
      'Low-pressure soft-wash vinyl siding cleaning',
      'Downspout and gutter clearing',
    ],
  },
  'rantoul-il': {
    city: 'Rantoul',
    state: 'IL',
    title: 'Garbage Can Cleaning & Pressure Washing in Rantoul, IL',
    description:
      'Garbage can cleaning in Rantoul, IL from $48, plus commercial dumpster sanitizing and driveway, siding and deck pressure washing.',
    longText:
      'Maintain exceptional sanitation standards and outstanding curb appeal in Rantoul, IL, with help from Rob & Ray. Our advanced mobile washing units handle stubborn mold, stains on driveways, dirty commercial dumpsters, and clogged rain gutters. We bring heavy industrial hot water power washers directly to your location, melting away grime and sterilizing surfaces in record time.',
    seoTarget: 'Garbage Can Cleaning in Rantoul',
    highlights: [
      'Fast, reliable scheduled service visits',
      'Industrial-strength power washing equipment',
      'Complete home exterior, siding, and deck cleaning',
      'Eco-friendly, biodegradable cleaning solutions',
    ],
  },
};
