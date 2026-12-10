// Site imagery and video, hosted in the Sovereign Cove H site's Wix Media Manager.
const wix = (file: string) => `https://static.wixstatic.com/media/${file}`;

export const media = {
  heroBeach: wix("1119da_4f69064214d444ee8cabe989069f1e16~mv2.png"),
  aboutHero: wix("1119da_3d285f63893b497fa5fe28eb3c38a273~mv2.png"),
  aboutLocation: wix("1119da_844e9246d2b044ab8f0c09e32f54f132~mv2.webp"),
  aboutExperience: wix("1119da_3a0463ff2afd46a69771fe27dc16b1eb~mv2.png"),
  aboutExclusivity: wix("1119da_5be0f48882014820b9a6a569d97fe23e~mv2.png"),
  // Two teal Adirondack chairs on the beach (replaced the earlier chairs photo, Dec 2026).
  discoverHero: "/images/estate-beach-chairs.jpg",
  discoverLuxury: wix("1119da_3c3c278c8e96454a967270c821cd367f~mv2.png"),
  // Same teal chairs photo as the Estate page top (replaced the portrait beach photo, Dec 2026).
  discoverSecurity: "/images/estate-beach-chairs.jpg",
  discoverService: wix("1119da_ff4501485bd1441ea3093e80cc263c4a~mv2.png"),
  queriesFiller: wix("1119da_cca26600e4da4047a08875dab254b496~mv2.jpg"),
  homeVideo: "https://video.wixstatic.com/video/1119da_9077447eb54a4d17903e96f49635acca/file",
};
