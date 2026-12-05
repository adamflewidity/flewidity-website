import CopyEmail from "./CopyEmail";
import FleetDay from "./FleetDay";

/* ------------------------------------------------------------------ */
/*  Copy status markers (local review only)                            */
/*  draft   = my wording, not yet seen by Adam or Caroline             */
/*  confirm = a fact or claim one of you must sign off                 */
/*  new     = taken from a public source for this build                */
/*  Switch on "Copy status" (top right, dev only) to see them.         */
/* ------------------------------------------------------------------ */
type Status = "draft" | "confirm" | "new";
const copy = (status: Status, note?: string) =>
  (process.env.NODE_ENV === "production"
    ? {}
    : {
        "data-copy": status,
        ...(note ? { "data-note": note } : {}),
      }) as Record<string, string>;

export const EMAIL = "hello@flewidity.com";

function Arrow() {
  return <span aria-hidden="true"> →</span>;
}

/* ------------------------------------------------------------------ */
export function Intro() {
  return (
    <section className="intro">
      <div className="wrap">
        <p className="intro-lede" {...copy("draft")}>
          Flewidity is Adam and Caroline. We help businesses leave behind the
          workarounds, spreadsheets and tired systems they have outgrown. We
          advise on how a business runs and sells, we build software when the
          right tool doesn’t exist, and we supply specialist technology
          to UK organisations.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
type Row = {
  name: string;
  lede: React.ReactNode;
  body: React.ReactNode;
  meta?: React.ReactNode;
  link: { href: string; label: string };
  extra?: React.ReactNode;
};

const WORK: Row[] = [
  {
    name: "The Resilience Room",
    lede: (
      <span
        {...copy(
          "confirm",
          "Adam to confirm how we describe our part.",
        )}
      >
        Specialist workplace training on stress, loss and serious illness,
        run with the counsellor Steve Pointon.
      </span>
    ),
    body: (
      <>
        <p>
          Steve designs and delivers every session himself, in person, in
          small groups. We built the business around him: the website, the
          sales system, and outreach that runs every day without a
          salesperson.
        </p>
        <p {...copy("draft", "Describes the outreach by what it does.")}>
          The outreach builds each list from public registers, writes to every
          organisation, follows up, and sorts each reply. Warm replies go to a
          person. Nobody gets an automatic answer.
        </p>
      </>
    ),
    meta: (
      <span
        {...copy(
          "new",
          "Vodafone and the prices are on resilienceroom.co.uk.",
        )}
      >
        Started in adult social care. Clients include Vodafone. Half-day
        workshops from £950.
      </span>
    ),
    link: {
      href: "https://www.resilienceroom.co.uk",
      label: "resilienceroom.co.uk",
    },
  },
  {
    name: "Flewid Fleet",
    lede: "Fleet, crew and daily cost for a passenger transport contract, worked out before you bid.",
    body: (
      <p {...copy("new", "From the public Flewid Fleet site.")}>
        Send one day of journeys and the contract’s rules. You get back
        the vehicles and crew it needs, what it costs each day, and every
        vehicle’s day. A second program checks every plan before you see
        it.
      </p>
    ),
    meta: (
      <span {...copy("new", "The synthetic 417-journey day on the Flewid Fleet site.")}>
        On a synthetic day of 417 patient journeys: all 417 carried, no rules
        broken, three plans side by side.
      </span>
    ),
    link: {
      href: "https://flewid-fleet.flewidity.com",
      label: "flewid-fleet.flewidity.com",
    },
    extra: <FleetDay />,
  },
  {
    name: "Flewidity RevTech Solutions",
    lede: "Revenue operations consulting from Caroline: marketing and sales systems that finally work together.",
    body: (
      <>
        <p {...copy("new", "From revtech.flewidity.com. Caroline to OK.")}>
          Caroline joins the team, finds what is failing across its marketing
          and sales systems, and fixes it herself. HubSpot, Salesforce,
          Marketo and Pardot set up properly. Clean data, lead scoring that
          works, dashboards people trust, and playbooks the team can run after
          she steps back.
        </p>
        <p {...copy("new", "From revtech.flewidity.com.")}>
          She also brings two companies’ CRM, automation and reporting
          together after an acquisition, and gives agencies senior RevOps
          cover without another permanent hire.
        </p>
        <ul
          className="results"
          {...copy(
            "new",
            "The three anonymised case studies on revtech.flewidity.com.",
          )}
        >
          <li>
            <span className="results-who">B2B scale-up</span>
            Marketing operations built from scratch. Lead-to-customer
            conversion up 20%.
          </li>
          <li>
            <span className="results-who">Financial education provider</span>
            Marketing and sales aligned across four regions, with real-time
            return on spend for leadership.
          </li>
          <li>
            <span className="results-who">Global tech company</span>
            CRM data rebuilt. Full pipeline visibility for the first time.
          </li>
        </ul>
      </>
    ),
    meta: (
      <span
        {...copy(
          "confirm",
          "Listed on revtech.flewidity.com. Caroline to OK them for this site.",
        )}
      >
        Has worked with Meta, Three, McDonald’s, Fitch Learning, LiveRamp and
        Velocity Partners.
      </span>
    ),
    link: {
      href: "https://revtech.flewidity.com/",
      label: "revtech.flewidity.com",
    },
    extra: (
      <figure
        className="pull"
        {...copy("new", "Testimonial published on revtech.flewidity.com.")}
      >
        <blockquote>
          <p>
            “She’s great at getting to the heart of marketing operations needs
            and finding ways to build out more efficient and effective
            solutions, from both a technical and user perspective.”
          </p>
        </blockquote>
        <figcaption>Director, Performance Marketing, Velocity Partners</figcaption>
      </figure>
    ),
  },
  {
    name: "Term Seeker",
    lede: "Writes the personalised emails a finance broker sends to lenders to request terms.",
    body: (
      <p {...copy("new", "From term-seeker.com.")}>
        The broker enters a case once. Term Seeker drafts an enquiry for each
        lender on their panel, and it goes from the broker’s own
        mailbox.
      </p>
    ),
    meta: "£15 a month after a 7-day trial.",
    link: { href: "https://www.term-seeker.com", label: "term-seeker.com" },
  },
  {
    name: "Websites for counsellors",
    lede: "Calm, bespoke websites for counsellors and therapists, built, hosted and looked after.",
    body: (
      <p {...copy("new", "From design.flewidity.com.")}>
        Each one starts from the practitioner’s own words and branding.
        No templates. One change a month is included, and they can stop
        whenever they like.
      </p>
    ),
    meta: "£30 a month, VAT included. No setup cost, no contract.",
    link: {
      href: "https://design.flewidity.com",
      label: "design.flewidity.com",
    },
  },
];

export function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title" className="h2">
          What we’ve built
        </h2>
        <div className="rows">
          {WORK.map((r) => (
            <article key={r.name} className="row">
              <h3 className="row-name">{r.name}</h3>
              <div className="row-body">
                <p className="row-lede">{r.lede}</p>
                {r.body}
                {r.meta && <p className="row-meta">{r.meta}</p>}
                <a className="textlink" href={r.link.href}>
                  {r.link.label}
                  <Arrow />
                </a>
              </div>
              {r.extra && <div className="row-extra">{r.extra}</div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function People() {
  return (
    <section id="people" className="section" aria-labelledby="people-title">
      <div className="wrap">
        <h2 id="people-title" className="h2">
          Who you’ll work with
        </h2>
        <div className="people">
          <article className="person">
            <h3 className="person-name">Adam</h3>
            <p className="person-role">Operations and the commercial side</p>
            <p>
              Twenty years in operations, commercial and technology, most of it
              in passenger transport. Adam has spent his career walking into
              businesses, finding what’s broken and building the systems that
              fix it. He managed day-to-day operations at a passenger transport
              company through its strongest period of growth, as the fleet grew
              more than sixfold. He then spent seven years at a passenger
              transport scheduling software company, where he managed 85% of
              the customer base and renewed every account. At Flewidity he
              works directly with clients on operations and commercial, and
              leads the software the company makes.
            </p>
          </article>
          <article className="person">
            <h3 className="person-name">Caroline</h3>
            <p className="person-role">Marketing and sales systems</p>
            <p {...copy("confirm", "Caroline has not approved this paragraph.")}>
              A senior marketing operations specialist with more than 15
              years’ experience, across more than 50 companies on four
              continents. She works inside a team,
              often short-term, to build the workflows, automations and data
              that make HubSpot, Salesforce, Pardot and Marketo deliver.
            </p>
            <p>She runs Flewidity RevTech Solutions.</p>
            <a className="textlink" href="https://revtech.flewidity.com/">
              revtech.flewidity.com
              <Arrow />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Supply() {
  return (
    <section id="supply" className="section section-tight" aria-labelledby="supply-title">
      <div className="wrap split">
        <h2 id="supply-title" className="h2">
          What we supply
        </h2>
        <p className="split-text" {...copy("draft", "No supplier may be named.")}>
          We also bring specialist technology to UK organisations that need it.
          Right now that is specialist scheduling optimisation software for
          passenger transport operators, and driver behaviour and health
          monitoring.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="display contact-title" {...copy("draft")}>
          Tell us what’s slowing you down.
        </h2>
        <p className="contact-text">
          Write to us. Adam or Caroline will reply.
        </p>
        <div className="actions">
          <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <CopyEmail email={EMAIL} />
        </div>
      </div>
    </section>
  );
}
