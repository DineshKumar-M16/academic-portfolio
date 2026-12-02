import Image from "next/image";
import GalleryLightbox, { type GalleryItem } from "./ui/gallery-lightbox";
import MobileNavigation from "./ui/mobile-navigation";

const navigation: [string, string][] = [
  ["Biography", "biography"],
  ["Academic journey", "career"],
  ["Recognition", "recognition"],
  ["Books & research", "writing"],
  ["Service", "service"],
  ["Photographs", "gallery"],
  ["Press archive", "press"],
  ["Contact", "contact"],
];

const awards = [
  { title: "Best NSS Programme Officer", body: "Government of Tamil Nadu", year: "2002–03" },
  { title: "Best NSS University Co-ordinator", body: "Government of Tamil Nadu", year: "2005–06" },
  { title: "Best Social Worker", body: "District Collector Award · Republic Day celebrations", year: "2007" },
  { title: "Best NSS Programme Officer", body: "Bharathiar University Award", year: "2000–01" },
  { title: "Best Teacher Award", body: "Tamil Nadu Institute for Educational Research and Advancement", year: "2008" },
  { title: "Achiever Award", body: "SADHNA · Dr. Y.S. Parmar University, Himachal Pradesh", year: "2013" },
  { title: "Lifetime Achievement Award", body: "Nehru Group of Institutions, Coimbatore", year: "2013" },
];

const books = [
  ["Higher Education", "2009"],
  ["Research Methodology", "2009"],
  ["Education and Personality Development", "2008"],
  ["Modern Essays", "2008"],
  ["Perarignar Anna’s Socio-Economic Thoughts", "2013"],
  ["Life Is a Journey, Not Race", "2009"],
  ["International and National Days", "2007"],
  ["Environmental Awareness", "2008"],
  ["Life Skill Development", "2010"],
  ["World Current Affairs", "2010"],
  ["Blissful Life", "2011"],
  ["History Heroes", "2011"],
  ["World Acknowledged Excellent Days", "2012"],
  ["Stepping Stones of a Simple Man", "2015"],
  ["Arulmigu Sendraya Swami Temple", "2016"],
  ["Thirumbi Parkkiren", "2017"],
];

const galleryItems: GalleryItem[] = Array.from({ length: 30 }, (_, index) => {
  const number = index + 1;
  return {
    src: `/images/gallery/academic-life-${String(number).padStart(2, "0")}.jpg`,
    alt: `Academic event photograph ${number} from Dr. P.K. Manoharan’s biographical archive`,
    number,
  };
});

const awardImages = Array.from({ length: 9 }, (_, index) => index + 1);
const pressImages = Array.from({ length: 19 }, (_, index) => index + 1);

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span />{children}</p>;
}

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Dr. P.K. Manoharan, home">
          <span className="monogram">P<span>K</span>M</span>
          <span className="wordmark-name">Dr. P.K. Manoharan<small>ACADEMIC · AUTHOR · EDUCATOR</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <MobileNavigation items={navigation} />
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-inner">
            <div className="hero-copy">
              <SectionLabel>AN ACADEMIC LIFE · INDIA</SectionLabel>
              <p className="hero-kicker">THE LEGACY OF A DISTINGUISHED SCHOLAR</p>
              <h1>Knowledge in<br />the service of<br className="mobile-title-break" /> <em>life.</em></h1>
              <p className="hero-name">Dr. P.K. Manoharan</p>
              <p className="hero-intro">Economist, educator and university leader. A career in teaching, research, institutional service and public education spanning more than three decades.</p>
              <div className="hero-actions">
                <a className="button button-light" href="#biography">Begin the story <Arrow /></a>
                <a className="text-link" href="#writing">Explore the archive <span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-index"><span>01</span><i /> A SCHOLAR’S JOURNEY</div>
            </div>
            <div className="hero-portrait">
              <div className="portrait-mat">
                <Image
                  src="/images/manoharan-portrait.png"
                  alt="Portrait of Dr. P.K. Manoharan"
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 466px) 82vw, 400px"
                  className="portrait-image"
                />
                <span className="portrait-caption">DR. P.K. MANOHARAN <i /> A LIFE IN EDUCATION</span>
              </div>
              <span className="portrait-index">ARCHIVE · 01</span>
            </div>
          </div>
          <a className="hero-scroll" href="#at-a-glance"><span />SCROLL TO EXPLORE</a>
        </section>

        <section className="glance" id="at-a-glance" aria-label="Career at a glance">
          <div className="glance-inner">
            <div className="glance-intro"><SectionLabel>A CAREER IN PERSPECTIVE</SectionLabel><p>A record of learning, leadership and service.</p></div>
            <div className="glance-stat"><strong>33</strong><span>YEARS IN TEACHING<br />&amp; ADMINISTRATION</span><small>as of January 2017</small></div>
            <div className="glance-stat"><strong>15</strong><span>AUTHORED BOOKS</span><small>VIT profile · one prescribed as a textbook</small></div>
            <div className="glance-stat"><strong>200<span>+</span></strong><span>ALL INDIA RADIO<br />PROGRAMMES</span><small>VIT profile</small></div>
          </div>
        </section>

        <section className="biography section-shell" id="biography">
          <div className="chapter-mark"><span>CHAPTER</span><strong>01</strong><i /></div>
          <div className="biography-layout">
            <div className="biography-photo reveal">
              <Image src="/images/gallery/academic-life-02.jpg" alt="Dr. P.K. Manoharan at an academic event" fill sizes="(max-width: 366px) calc(100vw - 50px), 323px" quality={95} />
              <span>AN ACADEMIC LIFE IN PICTURES · 01</span>
            </div>
            <div className="biography-copy reveal">
              <SectionLabel>THE PERSON BEHIND THE WORK</SectionLabel>
              <h2>Scholarship<br />with <em>purpose.</em></h2>
              <p className="copy-lead">An economist by training, Dr. Manoharan’s professional life has connected teaching, research, university administration and public service.</p>
              <p>His biographical record lists M.A., M.Phil., M.Ed., Ph.D. and PGDCA qualifications, and 33 years in teaching and administration. VIT’s profile describes his leadership at Bharathiar University, his work in distance education at Bharathidasan University, and his later service as Additional Registrar at VIT Chennai.</p>
              <a className="text-link underlined-link" href="https://chennai.vit.ac.in/dr-p-k-manoharan/" target="_blank" rel="noreferrer">VIT Chennai profile <Arrow /></a>
              <div className="qualification-line">M.A. <i /> M.Phil. <i /> M.Ed. <i /> Ph.D. <i /> PGDCA</div>
            </div>
          </div>
        </section>

        <section className="journey section-tone" id="career">
          <div className="section-shell">
            <div className="section-heading reveal"><div><SectionLabel>CHAPTER 02 · THE ACADEMIC JOURNEY</SectionLabel><h2>Many roles.<br /><em>One purpose.</em></h2></div><p>Institutions, responsibilities and the work of making education more accessible. Roles and dates follow the supplied biography and VIT’s official profile.</p></div>
            <div className="timeline">
              <article className="timeline-step reveal"><span className="timeline-count">01</span><div><span className="timeline-place">VIT CHENNAI</span><h3>Additional Registrar</h3><p>Listed as Additional Registrar, Chennai Campus, in VIT’s official profile.</p></div><span className="timeline-end">INSTITUTIONAL LEADERSHIP</span></article>
              <article className="timeline-step reveal"><span className="timeline-count">02</span><div><span className="timeline-place">BHARATHIAR UNIVERSITY · COIMBATORE</span><h3>Registrar &amp; academic leadership</h3><p>Registrar; Dean, College Development Council; Director, Research &amp; Development Centre; and Programme Co-ordinator, National Service Scheme.</p></div><span className="timeline-end">LEADERSHIP &amp; SERVICE</span></article>
              <article className="timeline-step reveal"><span className="timeline-count">03</span><div><span className="timeline-place">BHARATHIDASAN UNIVERSITY · TIRUCHIRAPPALLI</span><h3>Director, Centre for Distance Education</h3><p>Leadership in distance education at Bharathidasan University.</p></div><span className="timeline-end">DISTANCE LEARNING</span></article>
              <article className="timeline-step reveal"><span className="timeline-count">04</span><div><span className="timeline-place">CBM COLLEGE · COIMBATORE</span><h3>Associate Professor of Economics</h3><p>Postgraduate and Research Department of Economics at a government-aided college.</p></div><span className="timeline-end">TEACHING &amp; RESEARCH</span></article>
            </div>
          </div>
        </section>

        <section className="recognition section-shell" id="recognition">
          <div className="chapter-heading reveal"><SectionLabel>CHAPTER 03 · HONOUR &amp; RECOGNITION</SectionLabel><h2>Service remembered.<br /><em>Work recognised.</em></h2><p>Distinctions listed in the supplied biography across teaching, social work and national service.</p></div>
          <div className="award-artifacts" aria-label="Award photographs and documents from the supplied biography">
            {awardImages.map((number) => {
              const src = `/images/awards/recognition-${String(number).padStart(2, "0")}.jpg`;
              return (
                <a className="award-artifact-link" href={src} target="_blank" rel="noreferrer" aria-label={`Open award image ${number} at full resolution`} key={number}>
                  <figure className="award-artifact"><Image src={src} alt={`Award image ${number} from the biographical archive`} fill sizes="(max-width: 760px) 28vw, 190px" quality={95} /></figure>
                </a>
              );
            })}
          </div>
          <ol className="award-list">
            {awards.map((award, index) => <li className="award-row reveal" key={`${award.title}-${award.year}`}><span className="award-number">0{index + 1}</span><h3>{award.title}</h3><span className="award-body">{award.body}</span><time>{award.year}</time></li>)}
          </ol>
        </section>

        <section className="scholarship section-night" id="writing">
          <div className="section-shell">
            <div className="section-heading reveal"><div><SectionLabel>CHAPTER 04 · BOOKS &amp; IDEAS</SectionLabel><h2>A life of inquiry,<br /><em>on the page.</em></h2></div><p>Selected titles and bibliographic details recorded in the supplied biography. VIT’s profile notes 15 authored books, including one prescribed as a textbook.</p></div>
            <div className="books-layout">
              <div className="book-note"><span className="book-index">BIBLIOGRAPHY</span><span className="book-rule" /><p>Writing across education, economics, research methodology, literature, public life and Tamil culture.</p><a href="#publications" className="text-link underlined-link">Research &amp; publications <Arrow /></a></div>
              <ol className="book-list">
                {books.map(([title, year], index) => <li className="book-row" key={title}><span>{String(index + 1).padStart(2, "0")}</span><strong>{title}</strong><time>{year}</time></li>)}
              </ol>
            </div>
            <div className="edited-work"><span>CONTRIBUTIONS TO EDITED BOOKS</span><p>Articles listed on economic reforms and employment (2000), women’s empowerment in India (2008), devotional literature in Dravidian languages (2016), and ethical values in Dravidian literature (2016).</p></div>
          </div>
        </section>

        <section className="research section-shell" id="publications">
          <div className="research-heading reveal"><SectionLabel>CHAPTER 05 · RESEARCH &amp; PUBLICATIONS</SectionLabel><h2>Knowledge that<br /><em>travels further.</em></h2><p>Publication and research totals as recorded in the supplied biography.</p></div>
          <div className="research-stats">
            <div><strong>114</strong><span>JOURNAL ARTICLES</span></div>
            <div><strong>90</strong><span>NEWSPAPER ARTICLES</span></div>
            <div><strong>25</strong><span>M.PHIL. SCHOLARS GUIDED</span></div>
            <div><strong>40</strong><span>SEMINARS &amp; CONFERENCES</span></div>
          </div>
          <p className="journal-note">Journal contributions listed include <em>Yojana</em>, <em>Land Fertility</em>, <em>Environmental Education</em>, <em>Self Confidence</em> and <em>Education Today</em>.</p>
        </section>

        <section className="service section-tone" id="service">
          <div className="section-shell">
            <div className="service-heading reveal"><SectionLabel>CHAPTER 06 · PUBLIC SERVICE &amp; EDUCATION</SectionLabel><h2>Knowledge in<br /><em>the public sphere.</em></h2><p>Broadcasts, lectures, mentoring and institutional service placed academic knowledge in conversation with wider communities.</p></div>
            <div className="service-columns">
              <article className="service-story reveal"><span>01 / RADIO &amp; TELEVISION</span><strong>200<small>+</small></strong><h3>All India Radio programmes</h3><p>VIT’s profile reports more than 200 All India Radio programmes. The supplied biography also lists 55 Gyan Vani Educational FM programmes, 10 Podhigai TV programmes and 2 on Jaya TV.</p><p>He presented “Dinam Oru Thagaval” for three years and took part in IGNOU live phone-in programmes.</p></article>
              <article className="service-story reveal"><span>02 / ACADEMIC LECTURES</span><strong>75</strong><h3>Lectures as resource person</h3><p>Resource person at Bharathiar University’s Academic Staff College, with further contributions to civil services coaching, school education methods and an endowment lecture at the International Institute of Tamil Studies.</p></article>
              <article className="service-story reveal"><span>03 / NSS &amp; COMMUNITY</span><strong className="service-word">SERVICE</strong><h3>Education beyond campus</h3><p>National Service Scheme leadership, social service, national integration activities and coaching and guidance initiatives feature throughout his academic record.</p></article>
            </div>
            <details className="assignments"><summary>Selected professional assignments and institutions</summary><div className="assignment-content"><p>The biography lists service as a Civil Services (Main) and Indian Economic / Statistical Services examiner; UGC Expert Committee member; NCTE visiting team member; and UPSC examiner.</p><p>Other academic assignments include selection and scrutiny committees, Ph.D. viva voce examinations, Board of Studies membership, and university representation for B.Ed. programmes.</p><p>Institutions named include Jawaharlal Nehru University, Tamil Nadu Agricultural University, the Institute for Social and Economic Change, V.V. Giri National Labour Institute, the National Institute for Rural Development, and the Rajiv Gandhi National Institute of Youth Development.</p></div></details>
          </div>
        </section>

        <section className="memories section-shell" id="gallery">
          <div className="section-heading reveal"><div><SectionLabel>CHAPTER 07 · MEMORIES &amp; MILESTONES</SectionLabel><h2>A life, in <em>moments.</em></h2></div><p>Thirty photographs preserved in the supplied academic biography. Select an image to view it in the archive.</p></div>
          <GalleryLightbox items={galleryItems} />
        </section>

        <section className="press section-tone" id="press">
          <div className="section-shell">
            <div className="section-heading reveal"><div><SectionLabel>CHAPTER 08 · PRESS ARCHIVE</SectionLabel><h2>Public record,<br /><em>preserved.</em></h2></div><p>Newspaper coverage reproduced from the biographical archive.</p></div>
            <div className="press-grid">{pressImages.map((number) => <a className="press-item" href={`/images/press/scan-${String(number).padStart(2, "0")}.jpg`} target="_blank" rel="noreferrer" key={number} aria-label={`Open press clipping ${number}`}><Image src={`/images/press/scan-${String(number).padStart(2, "0")}.jpg`} alt={`Newspaper clipping ${number} from the supplied biography`} fill sizes="(max-width: 760px) 44vw, 350px" quality={95} /><span>PRESS CLIPPING · {String(number).padStart(2, "0")} <Arrow /></span></a>)}</div>
          </div>
        </section>

        <section className="contact section-night" id="contact">
          <div className="section-shell contact-layout"><div><SectionLabel>CORRESPONDENCE</SectionLabel><h2>For an academic<br />conversation, <em>begin here.</em></h2><p>Contact details as listed in the supplied biography.</p><a href="mailto:pkmanoharanbdu@gmail.com">pkmanoharanbdu@gmail.com <Arrow /></a><a href="tel:+919443506600">+91 94435 06600</a></div><div className="contact-seal"><span>PKM</span><i />ACADEMIC · AUTHOR · EDUCATOR</div></div>
        </section>
      </main>

      <footer className="site-footer"><div className="section-shell footer-main"><a href="#home" className="footer-brand"><span className="monogram">P<span>K</span>M</span><span className="wordmark-name">Dr. P.K. Manoharan<small>AN ACADEMIC ARCHIVE</small></span></a><nav aria-label="Footer navigation">{navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><p>A life in education.<br /><em>Scholarship. Leadership. Service.</em></p></div><div className="footer-bottom"><span>© {new Date().getFullYear()} DR. P.K. MANOHARAN</span><a href="#home">BACK TO THE BEGINNING ↑</a></div></footer>
    </>
  );
}
