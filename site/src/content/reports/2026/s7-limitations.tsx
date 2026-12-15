import { Cite, DeqLimitation, EditionDate, List, Item, N, P, Section, Sub } from "./bound";

/**
 * Limitations. Rewritten in the author's voice with every claim and key unchanged
 * (2026-11-29, DECISIONS.md D70).
 */
export function Limitations() {
  return (
    <Section number="7" id="limitations" title="Limitations">
      <DeqLimitation id="limitations-deq" cite="deq2026oct09" />

      <Sub number="7.1" id="limitations-instruments" title="What the instruments can support">
        <P>
          The regulatory form of the 24-hour standard is the <N k="naaqs.percentile" />
          th percentile of daily 24-hour averages, averaged over{" "}
          <N k="naaqs.averaging_years" /> consecutive years, at a level of{" "}
          <N k="naaqs.daily_standard" /> µg/m³; the separate annual standard is{" "}
          <N k="naaqs.annual_standard" /> µg/m³ as revised in 2024 <Cite id="cfr5020" />
          <Cite id="cfr50appn" />. Neither form can be evaluated against a low-cost sensor
          record, and neither one is evaluated anywhere in this report. Every percentile
          reported here is the statistic DEQ publishes for these sensors, not a compliance
          determination.
        </P>
        <P>
          Both the sensors and the regulatory monitor measure fine particulate matter
          optically rather than gravimetrically. This matters for the one comparison a
          reader is most likely to want: when the two disagree during a smoke episode, the
          disagreement cannot be blamed on sensor performance, because there is no
          gravimetric reference in the record to settle it. The sensor files also carry no
          null code, no flag, and no qualifier column, and the dashboard states that values
          are published as soon as they are detected and before quality assurance.
          Therefore, a disagreement between the two sources has at least three possible
          explanations (sensor accuracy, the lack of quality assurance on one side, and
          timestamp convention), and this report does not attribute it to any of them.
        </P>
      </Sub>

      <Sub number="7.2" id="limitations-record" title="Record length, season, and the end of the regulatory data">
        <P>
          On whole days through <N k="network.common_window.end" />, the sensor records
          differ in length, from <N k="network.record_days.DC-06" /> to{" "}
          <N k="network.record_days.DC-01" /> complete days, and they do not cover the
          same period. This is the subject of one of the four results rather than a
          footnote to it. A 98th percentile read from <N k="network.record_days.DC-06" />{" "}
          days of high summer is a different order statistic from one read from{" "}
          <N k="network.record_days.DC-01" /> days running from{" "}
          <N k="network.first_start" /> into high summer, and the two cannot be ranked
          against each other. Restricting to the common window removes the problem of
          unequal lengths. However, it does not remove the problem of season: the common
          window falls entirely in high summer and contains the wildfire smoke window, and
          the count of sites above <N k="naaqs.daily_standard" /> µg/m³ on it goes from{" "}
          <N k="p98.common.n_above_35" fmt="count" /> to{" "}
          <N k="p98.common_exsmoke.n_above_35" fmt="count" /> when that window is
          excluded.
        </P>
        <P>
          The regulatory monitor record ends <N k="regulatory.record_end" /> under the
          released public-records request <Cite id="foia264646" />, with the last complete
          day being <N k="regulatory.last_complete_day" />. This caps the collocation fits
          and the daily reconciliation at a date the sensor record runs well past, and no
          later cutoff can be computed for either one, because both sides of each hourly
          pair are needed. A follow-up request (26-6715, filed{" "}
          <EditionDate id="foia266715" />) closed on November 23, 2026 with the records
          released in full <Cite id="foia266715" />; those records post-date the data
          freeze and are not used in this version. For one
          regression, the comparison values are unpublished values supplied by agency
          staff for the same window. DEQ&apos;s <EditionDate id="deq2026aug21" /> edition{" "}
          <Cite id="deq2026aug21" /> prints a different fit for that regression over a
          longer window than the regulatory record this report holds, so it is not
          compared.
        </P>
      </Sub>

      <Sub number="7.3" id="limitations-open" title="Open items">
        <P>
          Each of these is still unresolved at the freeze. They are listed rather than
          summarized because each one limits a specific claim. Two items that were listed
          in earlier drafts are now closed. Agency staff state that the collocation plots
          carry no axis limits. Agency staff also state that the CO series in the weekly
          editions are 1-hour averages; the CO series is not analyzed in this version
          (section 8).
        </P>
        <List>
          <Item>
            The Kunak dashboard backfills published hours without notice, so a figure
            computed from one export is not guaranteed to be reproducible from a later one.
            For that reason, every input in the freeze records its own export date and data
            cutoff, and the one regression that a backfill moves is reported with both
            values.
          </Item>
          <Item>
            <N k="freeze.backfilled_zero_hours" /> hours that had been missing were
            backfilled with rows where every pollutant channel reads zero. Those rows are
            treated as missing. This treatment is a judgment about an instrument floor
            rather than a fact established from the data, and it will be reported to DEQ
            that way in the pre-publication review.
          </Item>
          <Item>
            The network was reconfigured in <N k="network.reconfiguration_month" />:{" "}
            <N k="network.sites_ended_at_reconfiguration" /> Loudoun sites went offline and{" "}
            <N k="network.sites_outside_scope" /> sites joined outside Loudoun County, as
            determined from DEQ&apos;s own site history and recorded in the site key. The
            sites outside Loudoun County are outside this version&apos;s scope, and no
            reading from them is reported.
          </Item>
          <Item>
            The reproduction of DEQ&apos;s Table 4 over each site&apos;s own record is
            partial. The day boundary accounts for most of the offset, and zero handling has
            a small and inconsistent effect, but no single combination reproduces all{" "}
            <N k="p98.full.n_sites" /> rows. The{" "}
            <N k="network.sites_retired_before_deq_cutoff" /> sites retired before that
            edition only reproduce under the standard-time definition, for reasons that
            are still unexplained. It is reported as a partial reproduction and is not
            described as fully explained.
          </Item>
        </List>
      </Sub>

      <Sub number="7.4" id="limitations-atlas" title="Limits of the atlas itself">
        <P>
          The published knowledge graph cannot be reproduced from the current pipeline. It
          is served at its committed counts, <N k="inventory.graph.nodes" /> nodes and{" "}
          <N k="inventory.graph.edges" /> edges, and a clean rebuild gives different ones.
          It was repaired in place for an encoding fault rather than regenerated, its
          status is recorded in the module inventory, it is left out of this report&apos;s
          reproducibility claim, and the fix is on the roadmap. No number in this report
          comes from it. In addition, the report&apos;s reference check found citation
          errors in the published mechanism brief, in the first authors of several
          references and in one reference&apos;s identifier; they are corrected in this
          report&apos;s reference list, and the brief record is scheduled for correction.
        </P>
        <P>
          Pathway and gene-environment relationships in the atlas are often inferred from
          correlative or indirect evidence, and evidence from cell or animal models does not
          guarantee relevance in human tissue. The strength and confidence scores reflect
          the quality of the evidence, not certainty about what brings about what. One link
          of the published mechanism chain carries the inferred class, meaning the atlas
          holds no direct evidence for it, and <N k="chain.steps_from_figure" /> of the{" "}
          <N k="chain.steps" /> classes are assigned by the figure definition rather than
          read from an atlas record.
        </P>
        <P>
          The community module carries <N k="inventory.community_regions.records" /> region
          records, for Loudoun County and Fairfax County, and each one is modeled at county
          resolution: one county boundary and one county-level value per exposure layer,
          with no sub-county variation drawn and none synthesized. Its model is trained on
          national data and has not been validated outside that distribution.
        </P>
      </Sub>

      <Sub number="7.5" id="limitations-inference" title="Limits of inference">
        <P>
          Aggregated exposure paired with aggregated prevalence cannot establish that the
          exposed people within an area are the same people who are affected. This is
          called the ecological fallacy, and it is the reason this report publishes no
          association between tract-level exposure and tract-level prevalence, and the
          reason the atlas does not publish one either. Where the atlas shows an exposure
          layer and a health measure for the same region, both are area aggregates, and
          neither one speaks to any individual in it.
        </P>
        <P>
          The genetic evidence the atlas carries was measured mostly in European-ancestry
          samples, as the section before this one quantifies for asthma. Effect estimates
          and variant-disease associations from that base transfer unevenly to other
          groups, so the atlas reports ancestry composition and gaps in the discovery
          record rather than implying the estimates are population-neutral.
        </P>
        <P>
          Nothing in this report or on the atlas is medical advice, and none of it is a
          diagnostic tool. Every figure is a population or site aggregate. There is no
          statement anywhere about any individual, and the atlas holds no personal data of
          any kind that such a statement could be made from.
        </P>
      </Sub>
    </Section>
  );
}
