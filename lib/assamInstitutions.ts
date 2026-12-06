/**
 * Institutions in Assam for the "Institution name" search box.
 *
 * Sources (read 5 Dec 2026): Wikipedia "List of institutions of higher education in Assam" and
 * "List of accredited colleges in Assam"; Directorate of Technical Education, Assam
 * (dte.assam.gov.in, section B: engineering colleges and polytechnics).
 * Only names found in those lists are included. Each is stored as "Name, Town" under a type.
 *
 * GAPS: schools, ITIs, coaching centres and other learning centres are NOT listed (no clean public
 * list was found). For those types the form asks for the name in a text box. Add a list for a type
 * by adding it to INSTITUTIONS_BY_TYPE below (for example from UDISE+ for schools, or the NCVT MIS
 * ITI list for Assam). The form then shows a dropdown for that type automatically.
 *
 * This is only a convenience list for typing faster. Appearing here does not mean the institution
 * is a partner of, or recognised by, AGRIKUL.
 */
type Group = { type: string; names: string[] };

const GROUPS: Group[] = [
  { type: "University", names: [
    "Indian Institute of Technology Guwahati, Guwahati", "Indian Institute of Management Guwahati, Guwahati", "All India Institute of Medical Sciences Guwahati, Guwahati",
    "Indian Statistical Institute Tezpur, Tezpur", "Indian Institute of Information Technology Guwahati, Guwahati", "National Institute of Design Assam, Jorhat",
    "National Institute of Technology Silchar, Silchar", "National Institute of Pharmaceutical Education and Research Guwahati, Guwahati", "National Forensic Sciences University Guwahati Campus, Guwahati",
    "Assam University, Silchar", "Tezpur University, Tezpur", "Central Institute of Technology Kokrajhar, Kokrajhar", "Tata Institute of Social Sciences, Guwahati",
    "Assam Agricultural University, Jorhat", "Assam Science and Technology University, Guwahati", "Assam Women's University, Jorhat", "Assam Skill University, Mangaldai",
    "Assam Veterinary and Fishery University, Khanapara", "Birangana Sati Sadhani Rajyik Vishwavidyalaya, Golaghat", "Bodoland University, Kokrajhar", "Bhattadev University, Pathsala",
    "Cotton University, Guwahati", "Dibrugarh University, Dibrugarh", "Gauhati University, Guwahati", "Krishna Kanta Handique State Open University, Guwahati",
    "Kumar Bhaskar Varma Sanskrit and Ancient Studies University, Nalbari", "Madhabdev University, Narayanpur", "Majuli University of Culture, Majuli",
    "National Law University and Judicial Academy, Assam, Guwahati", "Rabindranath Tagore University, Hojai", "Srimanta Sankaradeva University of Health Sciences, Guwahati",
    "Sri Sri Aniruddhadeva Sports University, Chabua", "Bongaigaon University, Bongaigaon", "Gurucharan University, Silchar", "Jagannath Barooah University, Jorhat",
    "North Lakhimpur University, North Lakhimpur", "Nagaon University, Nagaon", "Sibsagar University, Sivasagar", "Kokrajhar University, Kokrajhar",
    "Assam Rajiv Gandhi University of Cooperative Management, Sivasagar", "Assam Don Bosco University, Guwahati", "Assam Down Town University, Guwahati", "Auniati University, Jorhat",
    "EdTech Skill University, Tinsukia", "Girijananda Chowdhury University, Guwahati", "Kaziranga University, Jorhat", "Krishnaguru Adhyatmik Vishvavidyalaya, Barpeta",
    "Mahapurusha Srimanta Sankaradeva Viswavidyalaya, Nagaon", "Royal Global University, Guwahati", "Pragjyotishpur University, Guwahati", "Swami Vivekanand University, Kokrajhar" ] },
  { type: "Medical college", names: [
    "Assam Medical College, Dibrugarh", "Dhubri Medical College and Hospital, Dhubri", "Diphu Medical College and Hospital, Diphu", "Fakhruddin Ali Ahmed Medical College and Hospital, Barpeta",
    "Gauhati Medical College and Hospital, Guwahati", "Jorhat Medical College and Hospital, Jorhat", "Lakhimpur Medical College and Hospital, North Lakhimpur", "Kokrajhar Medical College and Hospital, Kokrajhar",
    "Nagaon Medical College and Hospital, Nagaon", "Nalbari Medical College and Hospital, Nalbari", "Silchar Medical College and Hospital, Silchar", "Tezpur Medical College and Hospital, Tezpur",
    "Tinsukia Medical College & Hospital, Makum", "Pragjyotishpur Medical College & Hospital, Guwahati", "ESIC Medical College & Hospital, Beltola, Guwahati", "Bongaigaon Medical College & Hospital, Bongaigaon" ] },
  { type: "Engineering college", names: [
    "Assam Engineering College, Guwahati", "Jorhat Engineering College, Jorhat", "Barak Valley Engineering College, Karimganj", "Bineswar Brahma Engineering College, Kokrajhar",
    "Dhemaji Engineering College, Dhemaji", "Golaghat Engineering College, Golaghat", "Jorhat Institute of Science & Technology, Jorhat", "Dibrugarh University Institute of Engineering and Technology, Dibrugarh",
    "Girijananda Chowdhury Institute of Management and Technology, Guwahati", "Don Bosco College of Engineering and Technology, Guwahati", "Assam Engineering Institute, Guwahati", "Assam Textile Institute, Guwahati" ] },
  { type: "Polytechnic", names: [
    "Baksa Polytechnic, Baksa", "Barpeta Polytechnic, Barpeta", "Bongaigaon Polytechnic, Bongaigaon", "Chirang Polytechnic, Bijni", "Dhemaji Polytechnic, Dhemaji", "Dibrugarh Polytechnic, Lahowal",
    "Diphu Polytechnic, Diphu", "Girls' Polytechnic, Guwahati", "Goalpara Polytechnic, Goalpara", "Golaghat Polytechnic, Furkating", "H.R.H. Prince of Wales Institute, Jorhat",
    "Hailakandi Polytechnic, Hailakandi", "Kamrup Polytechnic, Baihata Chariali", "Karimganj Polytechnic, Karimganj", "Lakhimpur Polytechnic, Bihpuria", "Morigaon Polytechnic, Morigaon",
    "Nalbari Polytechnic, Nalbari", "Nowgong Polytechnic, Nagaon", "Residential Girls' Polytechnic, Kachugaon", "Sibsagar Polytechnic, Demow", "Silchar Polytechnic, Silchar",
    "Sonitpur Polytechnic, Sonitpur", "Tinsukia Polytechnic, Makum", "Udalguri Polytechnic, Udalguri" ] },
  { type: "Law college", names: [
    "D.H.S.K. Law College, Dibrugarh", "Dr. Rohini Kanta Barua Law College, Dibrugarh", "Golaghat Law College, Golaghat", "Jorhat Law College, Jorhat", "NERIM Law College, Guwahati",
    "North Lakhimpur Law College, North Lakhimpur", "Tinsukia Law College, Tinsukia", "S.I.P.E. Law College, Dibrugarh", "Dhemaji Law College, Dhemaji", "Bongaigaon Law College, Bongaigaon",
    "BRM Government Law College, Guwahati", "Dhubri Law College, Dhubri", "Dispur Law College, Dispur", "Goalpara Law College, Goalpara", "JB Law College, Guwahati", "Kokrajhar Law College, Kokrajhar",
    "Morigaon Law College, Morigaon", "Nalbari Law College, Nalbari", "NEF Law College, Guwahati", "Nowgong Law College, Nagaon", "Tezpur Law College, Tezpur", "Mangaldai Law College, Mangaldai", "Karimganj Law College, Karimganj" ] },
  { type: "College", names: [
    "Arya Vidyapeeth College (Autonomous), Guwahati", "B. Borooah College, Guwahati", "Digboi College, Tinsukia", "Abhayapuri College, Bongaigaon", "Amguri College, Amguri", "Anandaram Dhekial Phookan College, Nagaon",
    "B. H. B. College, Barpeta", "Bahona College, Jorhat", "Bajali College, Barpeta", "Barpeta Girls' College, Barpeta", "Bengtol College, Chirang", "B. N. College, Dhubri", "Bihpuria College, Bihpuria",
    "Bijni College, Bijni", "Bilasipara College, Bilasipara", "Birjhora Mahavidyalaya, Bongaigaon", "Borholla College, Jorhat", "Birjhora Kanya Mahavidyalaya, Bongaigaon", "Cachar College, Silchar",
    "CKB College, Jorhat", "CKB Commerce College, Jorhat", "Cotton College, Guwahati", "D. H. S. K. Commerce College, Dibrugarh", "Dakha Devi Rasiwasia College, Chabua", "Darrang College, Tezpur",
    "DCB Girls' College, Jorhat", "Dergaon Kamal Dowerah College, Dergaon", "Dhemaji College, Dhemaji", "Dhemaji Commerce College, Dhemaji", "Dhakuakhana College, Dhakuakhana", "Dhemaji Girls College, Dhemaji",
    "Dibrugarh City College, Dibrugarh", "Dibrugarh Hanumanbax Surajmall Kanoi College, Dibrugarh", "Dibru College, Dibrugarh", "Dimoria College, Khetri", "Diphu Government College, Diphu",
    "Dispur College, Guwahati", "DoomDooma College, Doomdooma", "Dr. Nobin Bordoloi College, Dhekiajuli", "Dudhnoi College, Goalpara", "Duliajan College, Duliajan", "Gargaon College, Simaluguri",
    "Gauhati Commerce College, Guwahati", "Goalpara College, Goalpara", "Gogamukh College, Gogamukh", "Golaghat Commerce College, Golaghat", "Goreswar College, Goreswar", "Guwahati College, Guwahati",
    "Haflong Government College, Haflong", "Handique Girls College, Guwahati", "Hatsingimari College, Hatsingimari", "Hemo Prova Borbora Girls' College, Golaghat", "J.D.S.G. College, Bokakhat",
    "Jagiroad College, Jagiroad", "Jhanji Hemnath Sarma College, Jhanji", "Jorhat College, Jorhat", "Jorhat Kendriya Mahavidyalaya, Jorhat", "Karmashree Hiteswar Saikia College, Guwahati",
    "K.C. Das Commerce College, Guwahati", "K.K. Handique Govt. Sanskrit College, Guwahati", "K. R. B. Girl's College, Guwahati", "Kakojan College, Jorhat", "Kaliabor College, Kuwaritol",
    "Kamargaon College, Bokakhat", "Kampur College, Kampur", "Karimganj College, Karimganj", "Kokrajhar Government College, Kokrajhar", "Lakhimpur Commerce College, North Lakhimpur",
    "Lakhimpur Girls' College, North Lakhimpur", "Lakhimpur Kendriya Mahavidyalaya, North Lakhimpur", "Lakhipur College, Lakhipur", "Lalit Chandra Bharali College, Guwahati",
    "Lokanayak Omeo Kumar Das College, Dhekiajuli", "Lumding College, Lumding", "Madhab Chandra Das College, Sonai", "Madhab Choudhury College, Barpeta", "Mahendra Narayan Choudhury Balika Mahavidyalaya, Nalbari",
    "Majuli College, Majuli", "Mankachar College, Mankachar", "Manohari Devi Kanoi Girls College, Dibrugarh", "Mariani College, Mariani", "Melamora College, Golaghat", "Margherita College, Margherita",
    "Moran College, Moranhat", "Moridhal College, Dhemaji", "Murkongselek College, Jonai", "Nabajyoti College, Kalgachia", "Nabin Chandra College, Badarpur", "Nagaon GNDG Commerce College, Nagaon",
    "Nalbari College, Nalbari", "Namrup College, Namrup", "Nanda Nath Saikia College, Titabar", "Narangi Anchalik Mahavidyalaya, Guwahati", "Nilambazar College, Karimganj", "North Bank College, Ghilamara",
    "North Gauhati College, Guwahati", "Nowgong Girls' College, Nagaon", "Pandu College, Guwahati", "Pragjyotish College, Guwahati", "Pramathesh Barua College, Gauripur", "Pub Kamrup College, Baihata Chariali",
    "Rabindra Sadan Girls' College, Karimganj", "Radha Govinda Baruah College, Guwahati", "Ram Krishna Nagar College, Karimganj", "Rangapara College, Rangapara", "Rangia College, Rangia", "Sadiya College, Sadiya",
    "Sankaradeva Mahavidyalaya, Lakhimpur", "Sarupathar College, Sarupathar", "S. B. Deorah College, Guwahati", "Science College, Kokrajhar", "Sibsagar Commerce College, Sivasagar", "Sibsagar Girls' College, Sivasagar",
    "Silapathar College, Silapathar", "Silapathar Commerce College, Silapathar", "Silapathar Town College, Silapathar", "Sissi Borgaon College, Dhemaji", "Sonari College, Sonari", "Sonapur College, Sonapur",
    "South Salmara College, South Salmara", "Suren Das College, Hajo", "Srikishan Sarda College, Hailakandi", "Swadeshi College of Commerce, Guwahati", "Tangla College, Tangla", "Tezpur College, Tezpur",
    "Tihu College, Tihu", "Tinsukia College, Tinsukia", "Tinsukia Commerce College, Tinsukia", "Tyagbir Hem Baruah College, Jamugurihat", "Upendra Nath Brahma College, Kajalgaon", "West Goalpara College, Goalpara",
    "Women's College, Tinsukia" ] },
];

export const INSTITUTION_COUNTS: Record<string, number> = Object.fromEntries(GROUPS.map((g) => [g.type, g.names.length]));

/** Institution types asked first on the forms. Types without a list ask for the name in a text box. */
export const INSTITUTION_TYPES = ["School", "College", "University", "Polytechnic", "ITI or vocational institute", "Coaching centre", "Other learning centre"];

const sorted = (a: string[]) => [...a].sort((x, y) => x.localeCompare(y, "en"));
const names = (t: string) => GROUPS.find((g) => g.type === t)?.names ?? [];

/** Institutions of each form type. "College" covers general, medical, engineering and law colleges (sub-type shown in brackets). */
export const INSTITUTIONS_BY_TYPE: Record<string, string[]> = {
  College: sorted([...names("College"), ...["Medical college", "Engineering college", "Law college"].flatMap((t) => names(t).map((n) => `${n} (${t})`))]),
  University: sorted(names("University")),
  Polytechnic: sorted(names("Polytechnic")),
};

/** State universities in Assam that a college may be affiliated to (all taken from the University list above). */
export const AFFILIATING_UNIVERSITIES: string[] = sorted([
  "Gauhati University, Guwahati", "Dibrugarh University, Dibrugarh", "Assam University, Silchar", "Bodoland University, Kokrajhar", "Cotton University, Guwahati",
  "Bhattadev University, Pathsala", "Madhabdev University, Narayanpur", "Birangana Sati Sadhani Rajyik Vishwavidyalaya, Golaghat", "Bongaigaon University, Bongaigaon",
  "Gurucharan University, Silchar", "Jagannath Barooah University, Jorhat", "North Lakhimpur University, North Lakhimpur", "Nagaon University, Nagaon",
  "Sibsagar University, Sivasagar", "Kokrajhar University, Kokrajhar", "Rabindranath Tagore University, Hojai", "Srimanta Sankaradeva University of Health Sciences, Guwahati",
  "Assam Science and Technology University, Guwahati", "Assam Agricultural University, Jorhat", "Kumar Bhaskar Varma Sanskrit and Ancient Studies University, Nalbari",
  "Krishna Kanta Handique State Open University, Guwahati",
]);

/** Sorted by name; each entry reads "Name, Town (Type)". */
export const ASSAM_INSTITUTIONS: string[] = GROUPS.flatMap((g) => g.names.map((n) => `${n} (${g.type})`)).sort((a, b) => a.localeCompare(b, "en"));
