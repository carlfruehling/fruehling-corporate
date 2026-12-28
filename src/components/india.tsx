import Image from "next/image";
import { Action, Facts } from "./content";

function RouteMap() {
  return (
    <figure
      className="route-map"
      aria-label="Hamburg, Germany and Pune, India, where Carl Frühling has worked"
    >
      <Image
        src="/medien/india-europe.png"
        alt=""
        width={1800}
        height={1320}
        unoptimized
        loading="eager"
        fetchPriority="high"
      />
      <svg viewBox="0 0 600 440" aria-hidden="true">
        <path
          d="M140 87 Q395 18 459 333"
          fill="none"
          stroke="#ffbf52"
          strokeWidth="2.5"
        />
        {[
          [140, 87],
          [459, 333],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r="16" stroke="#ffbf52" fill="#ffbf52" fillOpacity=".15" />
            <circle r="7" fill="#ffbf52" stroke="#0f172a" strokeWidth="2" />
          </g>
        ))}
        <text x="140" y="53" textAnchor="middle">
          Hamburg
        </text>
        <text x="490" y="342">
          Pune
        </text>
      </svg>
    </figure>
  );
}

export function India() {
  return (
    <>
      <section className="dark">
        <div className="wrap india-intro">
          <div>
            <span className="kicker">
              Industrial representation · India &amp; Europe
            </span>
            <h1>
              Your sales partner <em>in Europe.</em>
            </h1>
            <p>
              Based in Hamburg, I represent Indian manufacturers in Europe.
              I meet buyers and engineers, negotiate prices and manage key
              accounts alongside your team in India.
            </p>
            <div className="actions">
              <Action topic="representation">Discuss representation</Action>
              <Action secondary href="#transactions">
                Explore M&amp;A
              </Action>
            </div>
          </div>
          <RouteMap />
        </div>
      </section>
      <section className="block wrap columns" id="representation">
        <div>
          <span className="kicker">Ongoing representation</span>
          <h2>One person in Europe for your customers to call.</h2>
          <p>
            When an automotive buyer changes the expected volume, your plant
            needs to know what changed, when it takes effect and who will cover
            the extra cost. I take that discussion to the buyer and work through
            the numbers with your team in India.
          </p>
          <Action secondary topic="representation">
            Discuss your accounts
          </Action>
        </div>
        <Facts
          rows={[
            [
              "Scope",
              "We agree which products and accounts I cover, who owns each relationship and what needs your approval.",
            ],
            [
              "New business",
              "I identify purchasing and engineering contacts, arrange meetings and follow up on requests for quotation with your sales and plant teams.",
            ],
            [
              "Existing accounts",
              "I attend customer reviews, prepare price discussions and coordinate responses to delivery or quality issues.",
            ],
            [
              "Reporting",
              "You receive a written account review with customer feedback, open decisions, owners and deadlines.",
            ],
          ]}
        />
      </section>
      <section className="tint" id="entry">
        <div className="block wrap columns">
          <div>
            <span className="kicker">Market entry project</span>
            <h2>Which customers are worth a first visit?</h2>
          </div>
          <div>
            <p>
              Start with one product family and a European market. We compare
              your processes, available capacity and delivery model with the
              needs of potential customers.
            </p>
            <p>
              I prepare a ranked list of prospects, approach the companies you
              approve and document their feedback. You can then decide which
              opportunities justify a visit, a quotation or a longer-term
              presence.
            </p>
            <Action secondary topic="entry">
              Plan a market entry project
            </Action>
          </div>
        </div>
      </section>
      <section className="wrap block" id="transactions">
        <span className="kicker">Cross-border M&amp;A · Project mandates</span>
        <h2>Acquisitions and partnerships in both directions.</h2>
        <div className="columns deal-paths">
          <div>
            <h3>India to Europe</h3>
            <p>
              Looking for a European manufacturer with local engineering,
              production or customer access? I screen potential acquisitions and
              joint venture partners, approach owners with your approval and
              prepare plant visits.
            </p>
            <Action secondary topic="europe">
              Discuss a European target
            </Action>
          </div>
          <div>
            <h3>Europe to India</h3>
            <p>
              Considering an Indian production partner or an acquisition? I help
              you compare suppliers and targets, assess process capability on
              site and identify the investment needed for your products.
            </p>
            <Action secondary topic="india">
              Discuss an Indian target
            </Action>
          </div>
        </div>
        <div className="columns ruled deal-note">
          <h3>For owners considering a sale</h3>
          <div>
            <p>
              I can also identify strategic buyers in the other market and
              prepare initial conversations. We check for conflicts before
              exchanging sensitive information. I work for one side of a
              transaction only.
            </p>
            <Action secondary topic="sale">
              Discuss a possible sale
            </Action>
          </div>
        </div>
      </section>
      <section className="dark">
        <div className="wrap india-person">
          <Image
            src="/medien/carl.webp"
            alt="Carl Frühling"
            width={960}
            height={1443}
            sizes="(max-width:740px) 112px, 220px"
          />
          <div>
            <span className="kicker">Carl Frühling · Hamburg</span>
            <h2>From the plant in Pune to the buyer’s table.</h2>
            <p>
              I ran a manufacturing plant in India and later led global account
              negotiations with automotive customers. Today I work independently
              through Fruehling Corporate GmbH in Hamburg.
            </p>
            <div className="actions">
              <Action>Get in touch</Action>
              <Action secondary href="/about">
                My background
              </Action>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function IndiaProfile() {
  return (
    <section className="wrap block bio">
      <Image
        src="/medien/carl.webp"
        alt="Carl Frühling"
        loading="eager"
        fetchPriority="high"
        width={960}
        height={1443}
        sizes="(max-width:740px) 88vw, 34vw"
      />
      <div>
        <span className="kicker">Founder &amp; Managing Director</span>
        <h1 className="section-title">Carl Frühling</h1>
        <p>
          I am a mechanical engineer based in Hamburg. I studied at the
          Technical University of Munich and wrote my master’s thesis at MIT.
        </p>
        <p>
          As Plant Director at Webasto in Pune, India, I oversaw the expansion
          of a site from around 60 to more than 300 employees. In global account
          management at Webasto, I was responsible for over €400 million in
          annual business and negotiated with automotive manufacturers.
        </p>
        <p>
          That experience shapes the questions I ask in a customer meeting or on
          a plant visit. Can the line deliver the promised volume? What would a
          shorter lead time cost? Who needs to agree before we commit?
        </p>
        <Action>Discuss your project</Action>
      </div>
    </section>
  );
}
