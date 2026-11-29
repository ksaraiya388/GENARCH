import { Callout, Cite, EditionDate, List, Item, N, P, Section, Sub } from "./bound";

/**
 * Methods. Section 3.1 is the author's wording; the rest is rewritten in the author's
 * voice with every claim and key unchanged (2026-11-29, DECISIONS.md D70).
 */
export function Methods() {
  return (
    <Section number="3" id="methods" title="Methods">
      <Sub number="3.1" id="methods-pipeline" title="Pipeline stages and validation gates">
        <P>
          The atlas was built using a Python pipeline that does the following: reads the
          source files; normalizes the identifiers, slugs, evidence type, and
          direction/confidence of data; maps variants to genes and links tissues and
          pathway information; scores the strength of evidence through a confidence tier;
          writes the JSON and knowledge graph; checks the output; and builds the site. The
          site has no runtime so every page is rendered when it is built and visible as a
          static HTML.
        </P>
        <P>
          Before the page is published, four checkpoints are run during every push.
          First, schema validation involves verifying every record against a model that
          ensures no unknown fields are allowed. Next, cross-link validation requires
          every referenced slug to resolve, every citation identifier to exist, and every
          graph edge to join two nodes that are present. Third, an editorial rule that
          compares every string visible to the user matches the content constraints.
          Last, an encoding check reads every tracked text file for the byte-sequence
          signatures of double-encoded text and for a stray byte-order mark. An additional
          fifth gate covers this report specifically: a new generator run on a different
          operating system has to reproduce the exact same numbers and tables; if not,
          then the integration fails.
        </P>
      </Sub>

      <Sub number="3.2" id="methods-timestamps" title="Timestamps and day binning">
        <P>
          The two data sources do not record an hour the same way, so every comparison
          in this report depends on lining them up first. The sensor timestamps from the
          Kunak dashboard are hour-ending and follow daylight saving time, while the
          regulatory files are hour-beginning and always stay in Eastern Standard Time.
          Therefore, before any comparison or daily average is made, each sensor label is
          read as America/New_York wall time and converted to the hour-beginning Eastern
          Standard Time hour. Both the raw and the converted stamp are kept, along with the
          shift for each row. For every hour in the frozen record, this is the instruction
          confirmed by agency staff: a shift of <N k="kunak.shift_hours.before_dst" /> hour
          before the spring transition and <N k="kunak.shift_hours.after_dst" /> hours
          after it. The record ends before the autumn transition, so the repeated hour
          that the export cannot put in order never comes up here. It is important to note
          that pairing on the unconverted stamps would misalign every pair.
        </P>
        <P>
          Daily averages are binned in local standard time, which is the convention that
          the federal regulation uses for the 24-hour standard <Cite id="cfr50appn" />,
          and it is also the pipeline default. The second definition used here is local
          clock time, which follows the wall clock through daylight saving time. Through
          the winter the two agree; however, during daylight saving time they are an hour
          apart, which moves the last hour of each local day into the previous day.
          GENARCH does not change its binning to match any published table.
        </P>
        <P>
          It is important to note that this report does not state which day DEQ&apos;s
          tables use. Agency staff stated that Table 4 summarizes Kunak&apos;s daily
          averages, and that each daily average covers the previous day. Therefore, both
          day definitions were tested against Table 4 of DEQ&apos;s{" "}
          <EditionDate id="deq2026aug07" /> edition <Cite id="deq2026aug07" />, first as
          they are and second with each day labeled with the following date. Local clock
          time days reproduce its 98th percentile within{" "}
          <N k="p98.reproduction_tolerance" /> µg/m³ at{" "}
          <N k="p98.full.clock_zero_missing.n_within" /> of the{" "}
          <N k="p98.full.n_sites" /> sites, all of them sites that were live at the edition
          cutoff. Local standard time days reproduce it at{" "}
          <N k="p98.full.lst_zero_missing.n_within" />, which are the{" "}
          <N k="network.sites_retired_before_deq_cutoff" /> sites retired before that
          edition. With each day labeled with the following date, local clock time days
          reproduce <N k="p98.full.clock_prev_day.n_within" /> sites and local standard
          time days reproduce <N k="p98.full.lst_prev_day.n_within" />. No definition
          reproduces every site, so the difference at the retired sites is still
          unexplained. Since the day definition matters for one statistic and does not
          matter for the others, every comparison in this report against a DEQ published
          table carries both sets of columns so a reader can check either one.
        </P>
      </Sub>

      <Sub number="3.3" id="methods-completeness" title="Completeness and readings of zero">
        <P>
          A 24-hour average needs <N k="completeness.valid_hours" /> of{" "}
          <N k="completeness.hours_per_day" /> valid hours, which is the threshold DEQ
          applies, confirmed by agency staff. A day below that threshold is left out
          rather than estimated, and no gap is filled in or shown as a zero anywhere. On
          the regulatory side, a reading is excluded when its value is absent, when a null
          code is present, or when its flag string contains the less-than character that
          marks the logger as invalid. A letter code alone never excludes a reading; the
          letter names the event and the comparator decides whether the reading is valid.
          Flags are also compared case-sensitively, because the published table uses the
          same letter for different meanings in upper and lower case.
        </P>
        <P>
          Sensor rows where every pollutant channel reads zero are treated as missing. A
          zero on one channel while the other channels carry values is read as the
          channel being clamped at its floor rather than an outage, and those readings are
          excluded as a fault throughout the pipeline and the site. There is one
          documented exception: the NO₂ regression for the second collocated unit keeps
          them, because they are kept in that one fit, confirmed by agency staff. This
          exception only applies to that single comparison and is not extended, because
          extending it would move two coefficients that currently agree with DEQ back
          outside of the tolerance.
        </P>
      </Sub>

      <Sub number="3.4" id="methods-collocation" title="Collocation method">
        <P>
          One sensor sat beside the regulatory monitor throughout the frozen record, and
          the comparison between the two is what DEQ publishes every week as the
          network&apos;s own validation. To reproduce it, readings are paired on the
          converted Eastern Standard Time stamp, the exclusion flags are applied on both
          sides, readings are assigned to collocation periods by unit from the occupancy
          table, and an ordinary least squares fit is run with the sensor on the
          horizontal axis and the regulatory monitor on the vertical axis, which is the
          same orientation as DEQ&apos;s own collocation plots <Cite id="deq2026oct09" />.
          Every fit stops at the <N k="deq.edition_cutoff" /> edition cutoff, because the
          coefficients being reproduced were computed over that span and no other. The
          regulatory exclusions are required here rather than optional; this is because
          regulatory rows that are not excluded carry missing values behind a null code
          and produce coefficients that are not numbers.
        </P>
        <Callout>
          <P>
            There is an alternative method that was not adopted. If the periods are
            assigned strictly by date instead of by unit, two paired NO₂ readings move
            across the boundary where the units were swapped, and the two selections give
            R-squared values that round differently against DEQ&apos;s published figure.
            DEQ&apos;s own supplied data range supports one choice, while DEQ&apos;s own
            published coefficient supports the other. This difference is unresolved, and
            it is one of the reasons the R-squared for that window is not presented as a
            clean reproduction.
          </P>
        </Callout>
      </Sub>

      <Sub number="3.5" id="methods-smoke" title="The smoke window">
        <P>
          Canadian wildfire smoke reached the area over the weekend of{" "}
          <N k="smoke.window_start" /> to <N k="smoke.window_end" />, and DEQ&apos;s own
          qualifier code identifies the episode in the regulatory record. Whether the
          episode counts as an exceptional event is a decision for the US Environmental
          Protection Agency, not for DEQ, and it is still unresolved, confirmed by agency
          staff. Every descriptive statistic that is GENARCH&apos;s own is reported both
          ways, with the window and without it. For the cross-site correlation, the
          excluded set is the hours whose local standard time day falls in the window,
          because a regional smoke plume raises every sensor at once and pulls every
          pairwise correlation toward one. For the percentiles and the share of site-days
          below the level of the 24-hour standard, the excluded set is the whole days from{" "}
          <N k="smoke.window_start" /> to <N k="smoke.window_end" /> under the day
          definition in use, meaning a local clock time percentile leaves out local clock
          time days. In a short record, whether the window is present is part of the
          finding, which is why the percentiles are given with it as well as without it.
          However, a statistic that reproduces one DEQ publishes is computed the way DEQ
          computes it, over all hours, and is only reported that way.
        </P>
      </Sub>

      <Sub number="3.6" id="methods-chain" title="Grading the mechanism chain">
        <P>
          The published mechanism chain has <N k="chain.steps" /> links. Each link carries
          an evidence class, but the classes do not all come from the same place.{" "}
          <N k="chain.steps_from_records" /> are read from atlas records: the first
          link&apos;s class comes from the exposure link on the IL33 gene record, and the
          last link&apos;s class comes from the asthma link on the same record. Both of
          these are classes of gene-level links that the figure attaches to those steps,
          not evidence graded for the step itself. The other{" "}
          <N k="chain.steps_from_figure" />, the middle links, are classes assigned by the
          figure definition itself rather than read from any atlas record, and they are
          marked that way in the evidence table, in the generated provenance for each key,
          and everywhere the chain is described in this report. One of them is the
          functional class, which the figure definition uses and no atlas record carries.
          The inferred class, which <N k="chain.inferred_steps" /> of the links carry,
          means the atlas holds no direct evidence for that link.
        </P>
        <P>
          This distinction matters because a reader who sees an evidence class next to
          every step will assume all of them were curated the same way, and most of them
          were not: they are the figure author&apos;s classification of textbook
          intermediate steps. Reporting the chain without making that clear would
          overstate how much of it the atlas actually grades.
        </P>
      </Sub>

      <Sub number="3.7" id="methods-editorial" title="Editorial constraints and lint">
        <P>
          The project runs a lexicon lint over every string visible to the user on the
          site and in the emitted data, including the captions, alt text, and method notes
          in this report&apos;s artifacts. It enforces the content constraints
          automatically: no framing where an exposure brings about a population health
          outcome; no company, operator, campus, or facility name; no school name within
          range of a reading value or a health term; no individual-level language; and no
          policy position. A separate tier covers clinical vocabulary in titles,
          questions, headings, and labels, where a term like treatment or diagnosis would
          describe the atlas rather than a disease.
        </P>
        <P>
          There are two limits on purpose. First, nothing inside a citation is ever
          linted, because a published title is quoted material and holding it to a lexicon
          would push an author to falsify it. Second, a pre-existing baseline records the
          violations the lint already knew about, so the gate fails on a new violation
          rather than on the backlog. However, report prose is not eligible for that
          baseline, so a violation added here has to be rewritten.
        </P>
      </Sub>

      <Sub number="3.8" id="methods-repro" title="Reproducibility">
        <P>
          The commands, the commit, the environment, and the input hashes are in Appendix
          A. In short, the generator reads the freeze, verifies every input hash,
          recomputes every number, writes the keyed values, the tables, and the figures,
          and fails rather than adjusting anything if a value computed on an original
          window no longer reproduces. The report prose cites the keyed values and does not
          type any data value of its own, so the prose and the data cannot disagree.
        </P>
        <P>
          Two parts of the atlas fall outside that claim, and they are named here rather
          than left to be discovered. The knowledge graph is published at its committed
          node and edge counts, <N k="inventory.graph.nodes" /> and{" "}
          <N k="inventory.graph.edges" />, and a clean rebuild from the current pipeline
          does not reproduce them; the graph is repaired in place, its status is recorded
          with the inventory, and the repair is scheduled. The figures are also left out of
          the byte comparison, because their bytes depend on the plotting library version
          and on which fonts the machine has installed. Instead, they are compared between
          two runs on one machine, and the values behind them are compared everywhere.
        </P>
        <P>The report&apos;s own gates, which were run before this version was built:</P>
        <List>
          <Item>Every input hash in the freeze was verified again at generation time.</Item>
          <Item>
            Every result that also exists on its original August window was recomputed
            and checked against the original value.
          </Item>
          <Item>
            A new generator run on Linux was compared byte for byte against the committed
            keyed values, tables, and atlas artifacts.
          </Item>
          <Item>
            The editorial lint, the encoding check, and the schema validation all passed
            with no new violation.
          </Item>
        </List>
      </Sub>
    </Section>
  );
}
