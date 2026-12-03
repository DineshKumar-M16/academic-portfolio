import Image from "next/image";
import Link from "next/link";
import GalleryLightbox, { type GalleryItem } from "./gallery-lightbox";
import {
  awards,
  books,
  bookSlug,
  compiledBook,
  distanceEducationRecords,
  editedBookContributions,
  galleryCaptions,
  journalOutlets,
  newspaperOutlets,
  trainingInstitutions,
  verifiedGalleryCaptions,
} from "./archive-data";

export type ArchivePageKey =
  | "biography" | "academic-career" | "awards" | "books" | "publications"
  | "tv-radio" | "academic-contributions" | "nss-social-service"
  | "professional-assignments" | "training" | "press-coverage"
  | "testimonials" | "gallery" | "contact";

const pageInfo: Record<ArchivePageKey, { chapter: string; title: string; italic: string; intro: string }> = {
  biography: { chapter: "THE PERSON BEHIND THE WORK", title: "Scholarship", italic: "with purpose.", intro: "A biographical record of education, university service, research and public education, drawn from the supplied résumé." },
  "academic-career": { chapter: "INSTITUTIONS & RESPONSIBILITY", title: "An academic", italic: "journey.", intro: "Positions and responsibilities as listed in the résumé. The source gives few appointment dates, so this archive does not invent a chronology." },
  awards: { chapter: "HONOUR & RECOGNITION", title: "Service remembered.", italic: "Work recognised.", intro: "Seven distinctions are listed in the supplied résumé. Years and awarding bodies follow the source." },
  books: { chapter: "BOOKS & LITERARY WORK", title: "A life of inquiry,", italic: "on the page.", intro: "Sixteen books listed under authored works, a separately compiled profile, four edited-book contributions and distance-education records." },
  publications: { chapter: "RESEARCH & PUBLICATIONS", title: "Knowledge that", italic: "travels further.", intro: "Publication totals and outlet breakdowns transcribed from the résumé. Individual article titles are not enumerated in the source." },
  "tv-radio": { chapter: "BROADCAST & PUBLIC EDUCATION", title: "Ideas in", italic: "public life.", intro: "Television, radio and live phone-in programmes recorded in the supplied résumé, grouped by outlet without combining unlike totals." },
  "academic-contributions": { chapter: "LECTURES & ACADEMIC SERVICE", title: "Teaching beyond", italic: "the classroom.", intro: "Resource-person lectures, coaching, guidance and educational contributions recorded in the résumé." },
  "nss-social-service": { chapter: "NATIONAL SERVICE & COMMUNITY", title: "Knowledge in", italic: "the service of others.", intro: "NSS leadership, social-service recognition and national-integration activities documented in the résumé." },
  "professional-assignments": { chapter: "PROFESSIONAL RECORD", title: "Assignments held", italic: "in confidence.", intro: "The résumé marks this section as confidential. Details are withheld from the public archive." },
  training: { chapter: "ACADEMIC DEVELOPMENT", title: "Learning across", italic: "institutions.", intro: "Institutions and programmes named in the résumé’s training section. Specific dates and course titles are shown only where the source gives them." },
  "press-coverage": { chapter: "NEWSPAPER ARCHIVE", title: "Public record,", italic: "preserved.", intro: "Nineteen newspaper clippings reproduced from the supplied résumé. Select a clipping to open its enhanced full-size scan." },
  testimonials: { chapter: "TESTIMONIALS", title: "Voices of", italic: "colleagues.", intro: "The résumé contains testimonial pages. Their contents are held back pending permission and verification." },
  gallery: { chapter: "MEMORIES & MILESTONES", title: "A life, in", italic: "moments.", intro: "Thirty photographs from the supplied résumé, with their original captions and event details carefully matched to the gallery images." },
  contact: { chapter: "CORRESPONDENCE", title: "An academic", italic: "conversation.", intro: "For current institutional details, use VIT Chennai’s official profile. Personal contact details from the résumé are not reproduced here." },
};

function Label({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span />{children}</p>;
}

function PageIntro({ page }: { page: ArchivePageKey }) {
  const info = pageInfo[page];
  return (
    <section className="archive-page-intro">
      <div className="section-shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>{info.chapter}</span></nav>
        <p className="archive-chapter">{String(Object.keys(pageInfo).indexOf(page) + 1).padStart(2, "0")} — {info.chapter}</p>
        <h1>{info.title}<br /><em>{info.italic}</em></h1>
        <p className="archive-page-lead">{info.intro}</p>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, accent, body }: { eyebrow: string; title: string; accent?: string; body?: string }) {
  return <div className="archive-section-heading"><Label>{eyebrow}</Label><h2>{title}{accent && <> <em>{accent}</em></>}</h2>{body && <p>{body}</p>}</div>;
}

function AwardsArchive() {
  const awardImages: GalleryItem[] = Array.from({ length: 9 }, (_, index) => {
    const number = index + 1;
    return {
      src: `/images/awards/recognition-${String(number).padStart(2, "0")}.jpg`,
      alt: `Award record ${number} from the supplied résumé`,
      description: "A scanned award record from the supplied résumé. Open the image to inspect its original text and details at full size.",
      number,
    };
  });
  return (
    <>
      <section className="section-shell archive-section awards-page-artifacts">
        <SectionHeading eyebrow="SOURCE DOCUMENTS" title="Awards & recognition" accent="in the archive." body="The nine source images include award records and associated event material. Select any image to inspect the original scan at full size." />
        <GalleryLightbox items={awardImages} className="award-artifacts award-gallery" collectionLabel="AWARD RECORD" />
      </section>
      <section className="section-shell archive-section">
        <SectionHeading eyebrow="CHRONOLOGY · 2000–2013" title="Distinctions" accent="recorded." />
        <ol className="award-list">{awards.map((award, index) => <li className="award-row" key={`${award.year}-${award.title}`}><span className="award-number">{String(index + 1).padStart(2, "0")}</span><h3>{award.title}</h3><span className="award-body">{award.organization}</span><time>{award.year}</time></li>)}</ol>
      </section>
    </>
  );
}

function BooksArchive() {
  return (
    <>
      <section className="section-shell archive-section">
        <SectionHeading eyebrow="AUTHORED WORKS · 16 TITLES" title="Books across" accent="disciplines." body="Cover images are reproduced from the résumé. Bibliographic details below preserve the source spellings and ISBNs." />
        <ol className="book-catalogue">
          {books.map((book, index) => <li className="book-entry" id={bookSlug(book.title)} key={book.title}>
            <div className="book-cover"><Image src={`/images/books/${book.cover}`} alt={`Cover reproduced for ${book.title}`} fill sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 18vw" quality={75} loading="lazy" /></div>
            <div className="book-entry-copy"><span className="book-entry-number">{String(index + 1).padStart(2, "0")} · {book.year}</span><h3>{book.title}</h3><p>{book.publisher}</p>{book.isbn && <small>ISBN {book.isbn}</small>}{book.note && <small className="book-entry-note">{book.note}</small>}</div>
          </li>)}
        </ol>
      </section>
      <section className="section-tone archive-band">
        <div className="section-shell book-compilation">
          <div className="book-cover book-cover-featured" id="compiled-profile"><Image src={`/images/books/${compiledBook.cover}`} alt={`Cover reproduced for ${compiledBook.title}`} fill sizes="(max-width: 760px) 48vw, 250px" quality={75} loading="lazy" /></div>
          <div><Label>COMPILED PROFILE</Label><h2>{compiledBook.title}</h2><p>Compiled by {compiledBook.compiler}<br />{compiledBook.publisher}</p><p className="source-note">The résumé lists this separately from the authored works.</p></div>
        </div>
      </section>
      <section className="section-shell archive-section two-column-ledger">
        <div><SectionHeading eyebrow="EDITED BOOKS" title="Contributions" accent="to collections." /></div>
        <ol className="contribution-list">{editedBookContributions.map((item) => <li key={item.title}><span>{item.year}</span><div><strong>{item.title}</strong><small>{item.publisher}</small></div></li>)}</ol>
      </section>
      <section className="section-shell archive-section distance-study">
        <SectionHeading eyebrow="DISTANCE EDUCATION" title="Course materials" accent="recorded in the résumé." />
        <ul className="institution-list">{distanceEducationRecords.map((record) => <li key={record}>{record}</li>)}</ul>
        <p className="verification-note">The résumé also says that one title was prescribed as a textbook at PSG College of Arts &amp; Science, NGM College, Pollachi, and Nirmala College, Coimbatore; it does not clearly identify the title. The book-to-course link is left unassigned pending verification.</p>
      </section>
    </>
  );
}

function PublicationsArchive() {
  return (
    <>
      <section className="section-shell archive-section publication-summary">
        <SectionHeading eyebrow="PUBLISHED WORK" title="A documented" accent="body of work." />
        <div className="publication-counts"><div><strong>114</strong><span>JOURNAL ARTICLES</span><small>Résumé, p. 9</small></div><div><strong>90</strong><span>NEWSPAPER ARTICLES</span><small>Résumé, p. 9</small></div><div><strong>25</strong><span>M.PHIL. SCHOLARS GUIDED</span><small>Research experience, p. 9</small></div><div><strong>40</strong><span>SEMINARS &amp; CONFERENCES</span><small>Participation / papers presented</small></div></div>
      </section>
      <section className="section-tone archive-band">
        <div className="section-shell publication-ledgers">
          <div><SectionHeading eyebrow="JOURNAL ARTICLES · TOTAL 114" title="Journal" accent="outlets." /><ol className="count-ledger">{journalOutlets.map((item) => <li key={item.name}><span>{item.name}</span><strong>{item.count}</strong></li>)}</ol></div>
          <div><SectionHeading eyebrow="NEWSPAPER ARTICLES · TOTAL 90" title="Newspaper" accent="outlets." /><ol className="count-ledger">{newspaperOutlets.map((item) => <li key={item.name}><span>{item.name}</span><strong>{item.count}</strong></li>)}</ol></div>
        </div>
      </section>
      <section className="section-shell archive-section publication-note">
        <p>The source résumé supplies outlet totals but does not provide an article-by-article bibliography. Individual titles are not invented; a searchable article catalogue can be added if the underlying publication list is supplied.</p>
      </section>
    </>
  );
}

function BroadcastArchive() {
  const programmes = [
      { medium: "Doordarshan & private channels", title: "Podhigai TV · Government of India", detail: "10 programmes" },
      { medium: "Doordarshan & private channels", title: "Jaya TV", detail: "2 programmes, including one one-hour live programme" },
    { medium: "Television / public information", title: "Dinam Oru Thagaval · ‘Everyday One Information’", detail: "Presented for three years; channel not specified in that line of the résumé" },
    { medium: "Radio", title: "All India Radio · Coimbatore, Chennai and ESD, New Delhi", detail: "80 programmes" },
    { medium: "Radio", title: "Gyan Vani Educational FM · Government of India", detail: "55 programmes" },
    { medium: "Live phone-in", title: "IGNOU student programme", detail: "Resource person; programme count not specified" },
  ];
  return <section className="section-shell archive-section"><SectionHeading eyebrow="PROGRAMME RECORD" title="Broadcasts &" accent="public conversations." /><div className="broadcast-list">{programmes.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, "0")} · {item.medium}</span><h2>{item.title}</h2><p>{item.detail}</p></article>)}</div></section>;
}

function ContributionsArchive() {
  const entries = [
    { title: "Academic Staff College, Bharathiar University", detail: "Resource person for 75 lectures." },
    { title: "Civil Services Examination coaching", detail: "Coaching funded by the Government of India." },
    { title: "Coaching-cum-Guidance Centre", detail: "District Employment Office, Coimbatore." },
    { title: "Endowment lecture", detail: "International Institute of Tamil Studies." },
    { title: "Teaching methods in Economics", detail: "Directorate of School Education." },
  ];
  return <section className="section-shell archive-section"><SectionHeading eyebrow="RESOURCE PERSON · 75 LECTURES" title="Academic work" accent="in practice." body="The résumé names these activities without supplying dates for each engagement." /><ol className="contribution-timeline">{entries.map((item, i) => <li key={item.title}><span>0{i + 1}</span><div><h2>{item.title}</h2><p>{item.detail}</p></div></li>)}</ol></section>;
}

function NssArchive() {
  return (
    <>
      <section className="section-shell archive-section nss-intro"><div><SectionHeading eyebrow="BHARATHIAR UNIVERSITY" title="National Service" accent="Scheme." body="The résumé lists Co-ordinator, National Service Scheme, among the positions held at Bharathiar University." /></div><div className="nss-mark"><span>NSS</span><i />LEADERSHIP · SERVICE · COMMUNITY</div></section>
      <section className="section-tone archive-band"><div className="section-shell"><SectionHeading eyebrow="RECOGNITION FOR SERVICE" title="NSS &amp; social work" accent="awards." /><ol className="award-list">{awards.filter((award) => /NSS|Social Worker/i.test(award.title)).map((award, index) => <li className="award-row" key={award.year}><span className="award-number">0{index + 1}</span><h3>{award.title}</h3><span className="award-body">{award.organization}</span><time>{award.year}</time></li>)}</ol></div></section>
      <section className="section-shell archive-section"><SectionHeading eyebrow="NATIONAL INTEGRATION" title="Service beyond" accent="the campus." /><ul className="institution-list"><li>Kakatiya University, Warangal — National Integration Camp, Team Leader.</li><li>Youth Festival for Promoting National Integration, Hyderabad.</li></ul></section>
    </>
  );
}

function TrainingArchive() {
  return <section className="section-shell archive-section training-layout"><div><SectionHeading eyebrow="13 INSTITUTIONS & PROGRAMMES" title="Training" accent="undergone." /><p className="source-note">As listed in the résumé’s “International / National Institutes / University — Training Undergone” section.</p></div><ol className="training-list">{trainingInstitutions.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol></section>;
}

function PressArchive() {
  const clippings: GalleryItem[] = Array.from({ length: 19 }, (_, index) => {
    const number = index + 1;
    return {
      src: `/images/press/scan-${String(number).padStart(2, "0")}.jpg`,
      alt: `Newspaper clipping ${number} from the supplied résumé`,
      description: "The source résumé does not reliably associate a publication title or date with this scan. The full image is shown without cropping for direct inspection.",
      number,
    };
  });
  return <section className="section-shell archive-section"><GalleryLightbox items={clippings} className="press-grid press-archive-grid press-lightbox-gallery" collectionLabel="PRESS CLIPPING" /><p className="source-note">The résumé provides scans but does not attach a verified date or publication title to every clipping. Select an image to inspect the complete clipping at full size.</p></section>;
}

function GalleryArchive() {
  const items: GalleryItem[] = Array.from({ length: 30 }, (_, index) => {
    const number = index + 1;
    const caption = verifiedGalleryCaptions[number];
    return {
      src: `/images/gallery/academic-life-${String(number).padStart(2, "0")}.jpg`,
      alt: `Photograph ${number} from the supplied résumé’s photo gallery.`,
      caption,
      number,
    };
  });
  return <section className="section-shell archive-section gallery-archive-section"><p className="gallery-source-note">Select a photograph to see the full image and its original caption, including names printed in the résumé.</p><GalleryLightbox items={items} /><details className="caption-transcript"><summary>Read the 30 captions transcribed from the résumé</summary><p className="caption-transcript-note">Captions follow the order in which they appear in the résumé.</p><ol>{galleryCaptions.map((caption, index) => <li key={caption}><span>{String(index + 1).padStart(2, "0")}</span>{caption}</li>)}</ol></details></section>;
}

function ContentFor({ page }: { page: ArchivePageKey }) {
  switch (page) {
    case "biography": return <>
      <section className="section-shell archive-section bio-record">
        <div><SectionHeading eyebrow="ACADEMIC QUALIFICATIONS" title="Education" accent="& preparation." /><ul className="qualification-list"><li>M.A.</li><li>M.Phil.</li><li>M.Ed.</li><li>Ph.D.</li><li>PGDCA</li></ul></div>
        <div className="bio-record-note"><span>33</span><p>Years in teaching and administration, as recorded in the résumé on 1 January 2017.</p><small>Supplied résumé · General Information</small></div>
      </section>
      <section className="section-tone archive-band"><div className="section-shell"><SectionHeading eyebrow="PROFESSIONAL RECORD" title="A connected" accent="academic life." body="Positions are transcribed from the résumé. Appointment dates are not supplied for every institution." /><ol className="career-ledger"><li><span>VIT University · Chennai</span><strong>Additional Registrar</strong><small>Résumé cover marked 2017</small></li><li><span>Bharathiar University · Coimbatore</span><strong>Registrar; Dean, College Development Council; Director, Research &amp; Development Centre; NSS Co-ordinator</strong><small>Appointment dates not stated</small></li><li><span>Bharathidasan University · Tiruchirappalli</span><strong>Director, Centre for Distance Education</strong><small>Appointment dates not stated</small></li><li><span>CBM College · Coimbatore</span><strong>Associate Professor, Postgraduate and Research Department of Economics</strong><small>Government-aided college · dates not stated</small></li></ol></div></section>
    </>;
    case "academic-career": return <section className="section-shell archive-section"><div className="career-overview"><div><SectionHeading eyebrow="CAREER SPAN" title="33 years" accent="recorded." body="Teaching and administration, as of 1 January 2017." /></div><p>The positions below are presented as listed in the supplied résumé. Except for the VIT cover designation marked 2017, the document does not provide appointment dates; the sequence should not be read as a dated timeline.</p></div><ol className="career-ledger"><li><span>VIT University · Chennai</span><strong>Additional Registrar</strong><small>Résumé cover marked 2017</small></li><li><span>Bharathiar University · Coimbatore</span><strong>Registrar · 108 affiliated colleges across four districts</strong><small>Dean, College Development Council · Director, Research &amp; Development Centre · Co-ordinator, National Service Scheme</small></li><li><span>Bharathidasan University · Tiruchirappalli</span><strong>Director, Centre for Distance Education</strong><small>Appointment date not stated</small></li><li><span>CBM College · Coimbatore</span><strong>Associate Professor · Postgraduate and Research Department of Economics</strong><small>Government-aided college · appointment date not stated</small></li></ol></section>;
    case "awards": return <AwardsArchive />;
    case "books": return <BooksArchive />;
    case "publications": return <PublicationsArchive />;
    case "tv-radio": return <BroadcastArchive />;
    case "academic-contributions": return <ContributionsArchive />;
    case "nss-social-service": return <NssArchive />;
    case "professional-assignments": return <section className="section-shell archive-section"><div className="confidential-notice"><span>PUBLICATION STATUS · WITHHELD</span><h2>Details remain<br /><em>confidential.</em></h2><p>The résumé labels this section “Confidential Assignments” and identifies national-level and university-level records. No assignment details are reproduced here without explicit permission to publish them.</p><p className="source-note">This is an intentional privacy restriction, not a missing page.</p></div></section>;
    case "training": return <TrainingArchive />;
    case "press-coverage": return <PressArchive />;
    case "testimonials": return <section className="section-shell archive-section"><div className="withheld-record"><span>2 SOURCE PAGES · CONTENT NOT PUBLISHED</span><h2>Permission &amp; verification<br /><em>needed.</em></h2><p>The résumé contains two pages marked “Testimonials”. The scanned endorsements are not reproduced or transcribed until permission and attribution are confirmed.</p><small>Supplied résumé · pages 14–15</small></div></section>;
    case "gallery": return <GalleryArchive />;
    case "contact": return <section className="section-shell archive-section contact-archive"><div><SectionHeading eyebrow="INSTITUTIONAL DIRECTORY" title="Contact through" accent="VIT Chennai." body="Personal contact details shown in the résumé have been omitted from this public portfolio." /><Link className="button button-navy" href="https://chennai.vit.ac.in/dr-p-k-manoharan/" target="_blank" rel="noreferrer">Open official VIT profile <span className="arrow" aria-hidden="true">↗</span></Link></div><address>VIT Chennai Campus<br />Vandalur–Kelambakkam Road<br />Chennai 600 127 · India<br /><small>Campus address as printed on the résumé’s closing page.</small></address></section>;
  }
}

export default function ArchivePage({ page }: { page: ArchivePageKey }) {
  return <main className={`archive-page archive-page-${page}`} id="main-content"><PageIntro page={page} /><ContentFor page={page} /></main>;
}
