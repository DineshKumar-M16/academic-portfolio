import Image from "next/image";
import Link from "next/link";
import GalleryLightbox, { type GalleryItem } from "./ui/gallery-lightbox";
import { awards, bookSlug, books, compiledBook, verifiedGalleryCaptions } from "./ui/archive-data";

const galleryItems: GalleryItem[] = Array.from({ length: 30 }, (_, index) => {
  const number = index + 1;
  const caption = verifiedGalleryCaptions[number];
  return {
    src: `/images/gallery/academic-life-${String(number).padStart(2, "0")}.jpg`,
    alt: `Photograph ${number} from Dr. P.K. Manoharan’s biographical archive`,
    caption,
    number,
  };
});

const awardImages: GalleryItem[] = Array.from({ length: 9 }, (_, index) => {
  const number = index + 1;
  return { src: `/images/awards/recognition-${String(number).padStart(2, "0")}.jpg`, alt: `Award image ${number} from the biographical archive`, description: "A scanned award record from the supplied résumé. Open the image to inspect its original text at full size.", number };
});
const pressImages: GalleryItem[] = Array.from({ length: 19 }, (_, index) => {
  const number = index + 1;
  return { src: `/images/press/scan-${String(number).padStart(2, "0")}.jpg`, alt: `Newspaper clipping ${number} from the supplied résumé`, description: "The source résumé does not reliably associate a date or publication title with this clipping. The full image is shown without cropping.", number };
});
const homeGalleryItems = galleryItems.slice(0, 8);
const homeAwardImages = awardImages.slice(0, 6);
const homePressImages = pressImages.slice(0, 6);

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span />{children}</p>;
}

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  return (
    <main id="main-content">
        <section className="hero" id="home">
          <div className="hero-inner">
            <div className="hero-copy">
              <SectionLabel>THE ACADEMIC ARCHIVE</SectionLabel>
              <h1>Knowledge in<br />the service of<br className="mobile-title-break" /> <em>life.</em></h1>
              <p className="hero-name">Dr. P.K. Manoharan</p>
              <p className="hero-intro">Economist, educator and university leader. A career in teaching, research, institutional service and public education spanning more than three decades.</p>
              <div className="hero-actions">
                <a className="button button-light" href="#biography">Begin the story <Arrow /></a>
                <a className="text-link" href="#writing">Explore the archive</a>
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
                  unoptimized
                  sizes="(max-width: 760px) 82vw, 400px"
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
            <div className="glance-stat"><strong>33</strong><span>YEARS IN TEACHING<br />&amp; ADMINISTRATION</span><small>recorded as of 2017</small></div>
            <div className="glance-stat"><strong>16</strong><span>AUTHORED BOOKS</span><small>plus a compiled profile</small></div>
            <div className="glance-stat"><strong>7</strong><span>AWARDS &amp; DISTINCTIONS</span><small>listed in the résumé</small></div>
          </div>
        </section>

        <section className="biography section-shell" id="biography">
          <div className="chapter-mark"><span>CHAPTER</span><strong>01</strong><i /></div>
          <div className="biography-layout">
            <div className="biography-photo reveal">
              <Image src="/images/gallery/academic-life-02.jpg" alt="Dr. P.K. Manoharan at an academic event" fill sizes="(max-width: 760px) 90vw, 540px" />
              <span>AN ACADEMIC LIFE IN PICTURES · 01</span>
            </div>
            <div className="biography-copy reveal">
              <SectionLabel>THE PERSON BEHIND THE WORK</SectionLabel>
              <h2>Scholarship<br />with <em>purpose.</em></h2>
              <p className="copy-lead">An economist by training, Dr. Manoharan’s professional life has connected teaching, research, university administration and public service.</p>
              <p>The supplied résumé lists M.A., M.Phil., M.Ed., Ph.D. and PGDCA qualifications, and 33 years in teaching and administration as of 1 January 2017. It records roles at Bharathiar University, Bharathidasan University, CBM College and VIT University, Chennai.</p>
              <Link className="text-link underlined-link" href="/biography">Read the biography <Arrow /></Link>
              <div className="qualification-line">M.A. <i /> M.Phil. <i /> M.Ed. <i /> Ph.D. <i /> PGDCA</div>
            </div>
          </div>
        </section>

        <section className="journey section-tone" id="career">
          <div className="section-shell">
            <div className="section-heading journey-heading reveal"><div><SectionLabel>CHAPTER 02 · THE ACADEMIC JOURNEY</SectionLabel><h2>Many roles.<br /><em>One purpose.</em></h2></div><p>Institutions and responsibilities are drawn from the supplied résumé. Dates appear only where the source provides them.</p></div>
            <div className="timeline">
              <article className="timeline-step reveal"><span className="timeline-count">01</span><div><span className="timeline-place">VIT UNIVERSITY · CHENNAI</span><h3>Additional Registrar</h3><p>Designation shown on the résumé cover, marked 2017.</p></div><span className="timeline-end">ADMINISTRATION</span></article>
              <article className="timeline-step reveal"><span className="timeline-count">02</span><div><span className="timeline-place">BHARATHIAR UNIVERSITY · COIMBATORE</span><h3>Registrar &amp; academic leadership</h3><p>Registrar; Dean, College Development Council; Director, Research &amp; Development Centre; and Programme Co-ordinator, National Service Scheme.</p></div><span className="timeline-end">LEADERSHIP &amp; SERVICE</span></article>
              <article className="timeline-step reveal"><span className="timeline-count">03</span><div><span className="timeline-place">BHARATHIDASAN UNIVERSITY · TIRUCHIRAPPALLI</span><h3>Director, Centre for Distance Education</h3><p>Leadership in distance education at Bharathidasan University.</p></div><span className="timeline-end">DISTANCE LEARNING</span></article>
              <article className="timeline-step reveal"><span className="timeline-count">04</span><div><span className="timeline-place">CBM COLLEGE · COIMBATORE</span><h3>Associate Professor of Economics</h3><p>Postgraduate and Research Department of Economics at a government-aided college.</p></div><span className="timeline-end">TEACHING &amp; RESEARCH</span></article>
            </div>
            <Link className="text-link underlined-link" href="/academic-career">Explore the academic career <Arrow /></Link>
          </div>
        </section>

        <section className="recognition section-shell" id="recognition">
          <div className="chapter-heading recognition-heading reveal"><div><SectionLabel>CHAPTER 03 · HONOUR &amp; RECOGNITION</SectionLabel><h2>Service remembered.<br /><em>Work recognised.</em></h2></div><div className="recognition-intro"><p>Distinctions listed in the supplied biography across teaching, social work and national service.</p><span><strong>{String(awards.length).padStart(2, "0")}</strong> HONOURS IN THE ARCHIVE</span></div></div>
          <GalleryLightbox items={homeAwardImages} className="award-artifacts award-gallery" collectionLabel="AWARD RECORD" />
          <ol className="award-list">
            {awards.map((award, index) => <li className="award-row reveal" key={`${award.title}-${award.year}`}><span className="award-number">0{index + 1}</span><h3>{award.title}</h3><span className="award-body">{award.organization}</span><time>{award.year}</time></li>)}
          </ol>
          <Link className="text-link underlined-link" href="/awards">Explore all awards and source records</Link>
        </section>

        <section className="scholarship section-night chapter-four" id="writing">
          <div className="section-shell">
            <div className="section-heading chapter-four-heading reveal"><div><SectionLabel>CHAPTER 04 · BOOKS &amp; IDEAS</SectionLabel><h2>A life of inquiry,<br /><em>on the page.</em></h2></div><div className="chapter-four-intro"><p>The résumé lists sixteen authored books and a separately compiled profile, with publication years and publishers where recorded.</p><div className="chapter-four-index"><span><strong>16</strong> AUTHORED BOOKS</span><i /><span><strong>01</strong> COMPILED PROFILE</span></div></div></div>
            <div className="home-book-gallery">
              {books.slice(0, 6).map((book) => <Link href={`/books#${bookSlug(book.title)}`} className="home-book-card" key={book.title}><div><Image src={`/images/books/${book.cover}`} alt={`Cover of ${book.title}`} fill sizes="(max-width: 640px) 42vw, (max-width: 1024px) 25vw, 180px" quality={75} loading="lazy" /></div><span>{book.year}</span><strong>{book.title}</strong></Link>)}
              <Link href="/books#compiled-profile" className="home-book-card featured-book-card" key={compiledBook.title}><div><Image src={`/images/books/${compiledBook.cover}`} alt={`Cover of ${compiledBook.title}, compiled by ${compiledBook.compiler}`} fill sizes="(max-width: 640px) 42vw, (max-width: 1024px) 25vw, 180px" quality={75} loading="lazy" /></div><span>COMPILED PROFILE</span><strong>{compiledBook.title}</strong></Link>
            </div>
            <div className="chapter-four-footer"><span>SELECTED COVERS FROM THE ARCHIVE</span><Link className="text-link underlined-link" href="/books">Explore all books and bibliographic details <Arrow /></Link></div>
          </div>
        </section>

        <section className="research section-shell" id="publications">
          <div className="research-heading reveal"><SectionLabel>CHAPTER 05 · RESEARCH &amp; PUBLICATIONS</SectionLabel><h2>Knowledge that<br /><em>travels further.</em></h2><p>Publication and research totals as recorded in the supplied biography.</p></div>
          <div className="research-stats">
            <div><strong>90</strong><span>NEWSPAPER ARTICLES</span></div>
            <div><strong>25</strong><span>M.PHIL. SCHOLARS GUIDED</span></div>
            <div><strong>40</strong><span>SEMINARS &amp; CONFERENCES</span></div>
          </div>
          <div className="journal-note"><span>SELECTED JOURNALS</span><div><em>Yojana</em><em>Land Fertility</em><em>Environmental Education</em><em>Self Confidence</em><em>Education Today</em></div></div>
        </section>

        <section className="service section-tone" id="service">
          <div className="section-shell">
            <div className="service-heading reveal"><SectionLabel>CHAPTER 06 · PUBLIC SERVICE &amp; EDUCATION</SectionLabel><h2>Knowledge in<br /><em>the public sphere.</em></h2><p>Broadcasts, lectures, mentoring and institutional service placed academic knowledge in conversation with wider communities.</p></div>
            <div className="service-columns">
              <article className="service-story reveal"><span>01 / RADIO &amp; TELEVISION</span><strong>80</strong><h3>All India Radio programmes</h3><p>The résumé lists 80 programmes across Coimbatore, Chennai and ESD New Delhi, alongside 55 Gyan Vani Educational FM programmes, 10 Podhigai TV programmes and two Jaya TV programmes.</p><p>“Dinam Oru Thagaval” was presented for three years; the résumé also records IGNOU live phone-in participation.</p></article>
              <article className="service-story reveal"><span>02 / ACADEMIC LECTURES</span><strong>75</strong><h3>Lectures as resource person</h3><p>Resource person at Bharathiar University’s Academic Staff College, with further contributions to civil services coaching, school education methods and an endowment lecture at the International Institute of Tamil Studies.</p></article>
              <article className="service-story reveal"><span>03 / NSS &amp; COMMUNITY</span><strong className="service-word">NSS</strong><h3>Education beyond campus</h3><p>National Service Scheme leadership, social service, national integration activities and coaching and guidance initiatives feature throughout his academic record.</p></article>
            </div>
            <Link href="/professional-assignments" className="text-link underlined-link">Professional assignments <Arrow /></Link>
          </div>
        </section>

        <section className="memories section-shell" id="gallery">
          <div className="section-heading reveal"><div><SectionLabel>CHAPTER 07 · MEMORIES &amp; MILESTONES</SectionLabel><h2>A life, in <em>moments.</em></h2></div><p>All thirty photographs from the supplied résumé. Select any image to open it in the lightbox.</p></div>
          <GalleryLightbox items={homeGalleryItems} />
          <Link className="text-link underlined-link" href="/gallery">View all 30 photographs</Link>
        </section>

        <section className="press section-tone" id="press">
          <div className="section-shell">
            <div className="section-heading reveal"><div><SectionLabel>CHAPTER 08 · PRESS ARCHIVE</SectionLabel><h2>Public record,<br /><em>preserved.</em></h2></div><p>Newspaper coverage reproduced from the biographical archive.</p></div>
            <GalleryLightbox items={homePressImages} className="press-lightbox-gallery" collectionLabel="PRESS CLIPPING" />
            <Link className="text-link underlined-link" href="/press-coverage">Explore all 19 press clippings</Link>
          </div>
        </section>

        <section className="contact section-night" id="contact">
          <div className="section-shell contact-layout"><div><SectionLabel>CORRESPONDENCE</SectionLabel><h2>For an academic<br />conversation, <em>begin here.</em></h2><p>For current institutional information, use the official VIT Chennai profile.</p><Link href="/contact" className="text-link underlined-link">Contact and official profile <Arrow /></Link></div><div className="contact-seal"><span>PKM</span><i />ACADEMIC · AUTHOR · EDUCATOR</div></div>
        </section>
    </main>
  );
}
