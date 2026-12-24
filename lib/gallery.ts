/** One real photo: files are /public/images/gallery/<file>-600.webp and -1200.webp. `tall` marks portrait photos. */
export type Shot = { file: string; alt: string; tall?: boolean };

/** Photos from student farm sessions, in the order shown on the Gallery page. */
export const GALLERY: { title: string; shots: Shot[] }[] = [
  { title: "In the vegetable beds", shots: [
    { file: "beds-weeding", alt: "Two students crouching beside a bed of young greens under a bamboo frame" },
    { file: "radish-harvest", alt: "A student holding a freshly pulled radish, with three classmates smiling behind" },
    { file: "greens-field", alt: "Students working along a wide bed of leafy greens while adults look on" },
    { file: "beds-shade", alt: "Three students bending over a bed of seedlings under a bamboo frame" },
  ] },
  { title: "Filling and watering seedling bags", shots: [
    { file: "bag-demonstration", alt: "A man showing a group of students how to fill a seedling bag with soil" },
    { file: "bag-filling-circle", alt: "Students sitting around a mound of soil, filling black seedling bags" },
    { file: "soil-smiles", alt: "Students filling seedling bags together, two of them smiling at the camera" },
    { file: "bags-placing", alt: "Students setting out rows of seedling bags beside a building with a green roof", tall: true },
    { file: "watering-close", alt: "A student watering rows of seedling bags with a green watering can" },
    { file: "bag-filling-one", alt: "A student filling a seedling bag with soil beside a vegetable bed" },
    { file: "bitter-gourd-team", alt: "A group of students behind rows of filled bags, with a sign reading Bitter Gourd", tall: true },
    { file: "soil-circle", alt: "Students in a circle filling seedling bags from a mound of soil" },
    { file: "soil-boys", alt: "Students gathered around a mound of soil while two men guide them", tall: true },
    { file: "bags-carrying", alt: "Students carrying and lining up filled seedling bags" },
    { file: "seed-packet", alt: "A man and two students beside long rows of filled seedling bags", tall: true },
    { file: "bag-filling-close", alt: "A close view of students filling seedling bags by hand" },
    { file: "bags-walking", alt: "A student carrying a seedling bag past classmates who are lining up more" },
    { file: "bags-setting", alt: "A student placing a filled bag at the end of a row", tall: true },
    { file: "watering-can", alt: "A student with a watering can beside rows of seedling bags" },
    { file: "bags-rows", alt: "Students crouching around rows of seedling bags as a man looks on", tall: true },
    { file: "soil-group", alt: "Students sitting around a mound of soil next to a vegetable bed" },
    { file: "bags-lines", alt: "Students walking between rows of seedling bags" },
    { file: "watering-boys", alt: "Two students watering seedling bags beside a building", tall: true },
  ] },
  { title: "Talks and group sessions", shots: [
    { file: "talk-trainer", alt: "A man speaking to a row of seated students in an open field" },
    { file: "talk-open-air", alt: "A student standing to speak while classmates listen outdoors" },
    { file: "talk-boys", alt: "Students seated in rows on green chairs during an outdoor session" },
    { file: "talk-row", alt: "Students seated in a long row, listening to a man speak" },
    { file: "talk-behind", alt: "Students seen from behind, facing a man seated in front of a field" },
    { file: "talk-wide", alt: "A wide view of students and adults seated outdoors under a cloudy sky", tall: true },
    { file: "field-briefing", alt: "Adults talking with a group of students at the edge of a field" },
    { file: "talk-building", alt: "Students seated outdoors in front of a man, beside a building with a green roof" },
    { file: "visitors", alt: "Adults standing together outside a building while students sit nearby" },
  ] },
];
