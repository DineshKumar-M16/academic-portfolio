export type NavigationItem = { label: string; href: string };

export function bookSlug(title: string) {
  return title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Biography", href: "/biography" },
  { label: "Academic career", href: "/academic-career" },
  { label: "Awards", href: "/awards" },
  { label: "Books", href: "/books" },
  { label: "Publications", href: "/publications" },
  { label: "TV & radio", href: "/tv-radio" },
  { label: "Academic contributions", href: "/academic-contributions" },
  { label: "NSS & social service", href: "/nss-social-service" },
  { label: "Professional assignments", href: "/professional-assignments" },
  { label: "Training", href: "/training" },
  { label: "Press coverage", href: "/press-coverage" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const awards = [
  { title: "Best NSS Programme Officer", organization: "Bharathiar University Award", year: "2000–01" },
  { title: "Best NSS Programme Officer", organization: "Government of Tamil Nadu", year: "2002–03" },
  { title: "Best NSS University Co-ordinator", organization: "Government of Tamil Nadu", year: "2005–06" },
  { title: "Best Social Worker", organization: "District Collector Award · Republic Day celebrations", year: "2007" },
  { title: "Best Teacher Award", organization: "Tamil Nadu Institute for Educational Research and Advancement", year: "2008" },
  { title: "Achiever Award", organization: "SADHNA · Dr. Y.S. Parmar University, Himachal Pradesh", year: "2013" },
  { title: "Lifetime Achievement Award", organization: "Nehru Group of Institutions, Coimbatore", year: "2013" },
];

export const books = [
  { title: "Higher Education", year: "2009", publisher: "APH Publishing Corporation, New Delhi", isbn: "978-81-313-0648-2", cover: "book-01.jpg" },
  { title: "Research Methodology", year: "2009", publisher: "APH Publishing Corporation, New Delhi", isbn: "978-81-313-0529-4", cover: "book-02.jpg" },
  { title: "Education and Personality Development", year: "2008", publisher: "APH Publishing Corporation, New Delhi", isbn: "978-81-313-0398-6", cover: "book-03.jpg" },
  { title: "Modern Essays", year: "2008", publisher: "APH Publishing Corporation, New Delhi", isbn: "978-81-313-0311-5", cover: "book-04.jpg" },
  { title: "Perarignar Anna’s Socio-Economic Thoughts", year: "2013", publisher: "International Institute of Tamil Studies, Chennai", isbn: "", cover: "book-05.jpg" },
  { title: "Life Is a Journey, Not Race", year: "2009", publisher: "New Century Book House, Chennai", isbn: "81-234-1136-7", cover: "book-06.jpg" },
  { title: "International and National Days", year: "2007", publisher: "Arivu Pathippagam, Chennai", isbn: "979-81-88048-95-2", cover: "book-07.jpg" },
  { title: "Environmental Awareness", year: "2008", publisher: "Vijaya Pathippagam, Coimbatore", isbn: "978-81-8446135-6", cover: "book-08.jpg" },
  { title: "Life Skill Development", year: "2010", publisher: "New Century Book House, Chennai", isbn: "978-81-234-1720-9", cover: "book-09.jpg" },
  { title: "World Current Affairs", year: "2010", publisher: "Vijaya Pathippagam, Coimbatore", isbn: "81-8446-228-X", cover: "book-10.jpg" },
  { title: "Blissful Life", year: "2011", publisher: "Vijaya Pathippagam, Coimbatore", isbn: "81-8446-332-6", note: "The résumé notes a prize from Tirukkural Peravai & Tamil Isai Sangam, Karur.", cover: "book-11.jpg" },
  { title: "History Heros", year: "2011", publisher: "Vijaya Pathippagam, Coimbatore", isbn: "81-8446-331-6", note: "Title spelling is reproduced as it appears in the supplied résumé.", cover: "book-12.jpg" },
  { title: "World Acknowledged Excellent Days", year: "2012", publisher: "Meenagopal Publishers, Chennai", isbn: "", cover: "book-13.jpg" },
  { title: "Stepping Stones of a Simple Man", year: "2015", publisher: "Vijaya Pathippagam, Coimbatore", isbn: "", cover: "book-14.jpg" },
  { title: "Arulmigu Sendraya Swami Temple", year: "2016", publisher: "Vijaya Pathippagam, Coimbatore", isbn: "", cover: "book-15.jpg" },
  { title: "Thirumbi Parkkiren", year: "2017", publisher: "Vijaya Pathippagam, Coimbatore", isbn: "", cover: "book-16.jpg" },
];

export const compiledBook = {
  title: "Prof. P.K. Manoharan",
  compiler: "M. Jasmine Priya",
  publisher: "Kalaignan Pathippagam, Chennai",
  cover: "book-17.jpg",
};

export const editedBookContributions = [
  { title: "Economic Reforms and Employment", year: "2000", publisher: "Deep & Deep Publications, New Delhi" },
  { title: "Empowerment of Women in India", year: "2008", publisher: "New Century Publications, Chennai" },
  { title: "Devotional Literature in Dravidian Languages", year: "2016", publisher: "ISBN 978-81-930882-7-2" },
  { title: "Ethical Values as Revealed in Dravidian Literature", year: "2016", publisher: "ISBN 978-93-81992-40-1" },
];

export const distanceEducationRecords = [
  "University of Madras — M.A. Economics",
  "Bharathiar University — B.A. Economics",
  "Annamalai University — M.A. Business Economics",
  "Rajiv Gandhi National University — Research Methodology",
];

export const journalOutlets = [
  { name: "Yojana · Government of India", count: 19 },
  { name: "Land Fertility · Government of Tamil Nadu", count: 6 },
  { name: "Environmental Education · Government of Tamil Nadu", count: 4 },
  { name: "Self Confidence", count: 60 },
  { name: "Education Today · bilingual educational monthly", count: 15 },
  { name: "Other weeklies · Kumudam, Saavi, Mutharam & Vaanoli", count: 10 },
];

export const newspaperOutlets = [
  { name: "Dinamani", count: 17 },
  { name: "Dina Bhoomi", count: 30 },
  { name: "Cheran Times · English", count: 11 },
  { name: "Other newspapers", count: 32 },
];

export const trainingInstitutions = [
  "Commonwealth Youth Programme — International Training Programme",
  "Rajiv Gandhi National Institute of Youth Development, Chennai",
  "V.V. Giri National Labour Institute, Noida / New Delhi",
  "National Institute for Rural Development, Hyderabad",
  "National Institute for Intellectual Property Management, Nagpur",
  "Executive Development Programme, Mysore",
  "Tamil Nadu Agricultural University, Coimbatore",
  "Institute for Social and Economic Change, Bengaluru",
  "Jawaharlal Nehru University, New Delhi",
  "Avinashilingam University, Coimbatore",
  "Bharathiar University, Coimbatore",
  "Kakatiya University, Warangal — National Integration Camp, Team Leader",
  "Youth Festival for Promoting National Integration, Hyderabad",
];

export const galleryCaptions = [
  "Blessing from former President Dr. A.P.J. Abdul Kalam",
  "Welcoming His Excellency, Governor of Tamil Nadu",
  "Book release by Hon’ble Chancellor · 09.02.2017",
  "Hon’ble Ministers for Higher Education and Agriculture, and the Mayor",
  "With Hon’ble Minister and Deputy Speaker",
  "International Seminar, Sri Venkateswara University",
  "Receiving appointment order · 16.08.2016",
  "Receiving Dr. T.S. Sridhar, Additional Chief Secretary, Government of Tamil Nadu",
  "With Thiru Hemant Kumar Sinha, IAS, Principal Secretary to Government, Department of Higher Education",
  "Receiving UGC Vice-Chairman Dr. H. Devaraj",
  "With District Collector and Hon’ble Vice-Chancellor",
  "Honouring the Vice-Chancellor of Periar University",
  "Receiving Dr. Mrs. J. Chandrakantha, Vice-Chancellor of Tamil Nadu Open University",
  "With Professors of Malaysia on International Mother Tongue Day celebrations",
  "Honouring Dr. R. Thandavan, Vice-Chancellor of Madras University",
  "Bharathi Birthday celebrations · Prof. M. Thirumalai, Vice-Chancellor, Tamil University",
  "Honouring His Excellency, Governor K. Sankaranarayanan of Maharashtra",
  "Honouring the Secretary, Department of Science and Technology",
  "With Dr. Mylswamy Annadurai, Project Director of Chandrayaan, at Space Festival Valediction",
  "Valediction with Dr. W. Selvamurthy, Chief Controller, R&D",
  "With Shri S. Sathyam, IAS (Retired), National Council for Teacher Education",
  "Receiving Thiru Sandeep Saxena, IAS, Principal Secretary to Government",
  "Book release by Thiru M. Rajaram, IAS, at the International Institute of Tamil Studies",
  "Receiving Dr. G. Thiruvasagam, former Vice-Chancellor of Bharathiar and Madras Universities",
  "FEST 2015, Bharathidasan University",
  "Receiving Vice-Chancellor of Teacher Education University",
  "With Prof. M.G. Krishnan, Vice-Chancellor of Karnataka State Open University, during MOU",
  "With Vice-Chancellors of State Universities",
  "With Dr. A. Sivathanu Pillai, CEO and MD, BrahMos Aerospace",
  "With all former Vice-Chancellors of Bharathiar University",
];

// The supplied gallery scans show the captions beneath each photograph. These
// photo-number pairings follow those visible image/caption matches.
export const verifiedGalleryCaptions: Record<number, string> = {
  1: galleryCaptions[13], 2: galleryCaptions[14], 3: galleryCaptions[29],
  4: galleryCaptions[9], 5: galleryCaptions[12], 6: galleryCaptions[10],
  7: galleryCaptions[11], 8: galleryCaptions[18], 9: galleryCaptions[19],
  10: galleryCaptions[16], 11: galleryCaptions[17], 12: galleryCaptions[21],
  13: galleryCaptions[22], 14: galleryCaptions[24], 15: galleryCaptions[23],
  16: galleryCaptions[25], 17: galleryCaptions[27], 18: galleryCaptions[26],
  19: galleryCaptions[0], 20: galleryCaptions[3], 21: galleryCaptions[1],
  22: galleryCaptions[2], 23: galleryCaptions[8], 24: galleryCaptions[7],
  25: galleryCaptions[6], 26: galleryCaptions[4], 27: galleryCaptions[5],
  28: galleryCaptions[28], 29: galleryCaptions[15], 30: galleryCaptions[20],
};
