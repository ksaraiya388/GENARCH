import {
  Callout,
  Cite,
  EditionDate,
  List,
  Item,
  N,
  P,
  ReportFigure,
  ReportTable,
  Section,
  Sub,
  TableRef,
} from "./bound";

/**
 * The monitored corridor. Rewritten in the author's voice with every claim and key
 * unchanged (2026-11-29, DECISIONS.md D70).
 */
export function DataCenterAlley() {
  return (
    <Section number="5" id="data-center-alley" title="The monitored corridor: reprocessing DEQ's published data">
      <P>
        Virginia DEQ runs a low-cost sensor network across the data center corridor in
        eastern Loudoun County and publishes a weekly analysis of it, along with a
        regulatory monitor at one of the sensor sites. This section recomputes the
        statistics that analysis publishes from the source files, and reports where the
        recomputation agrees and where it does not. It describes co-location between a
        monitored corridor and a set of readings, and the biological mechanism is covered
        elsewhere in the atlas. It does not establish anything about what produced any
        reading, and nothing about anyone&apos;s health.
      </P>

      <Sub number="5.1" id="dca-network" title="The network and the site key">
        <P>
          The network grew and shrank over the record. Through the{" "}
          <N k="freeze.cutoff" /> data cutoff it covered <N k="network.sites_total" />{" "}
          sites, and <N k="network.sites_active_at_deq_cutoff" /> of them were collecting
          at DEQ&apos;s <N k="deq.edition_cutoff" /> edition cutoff. Of the Loudoun sites,{" "}
          <N k="network.sites_retired_before_deq_cutoff" /> retired before that cutoff, and{" "}
          <N k="network.sites_outside_scope" /> sites outside Loudoun joined after it. The
          records are very different in length: on whole days through{" "}
          <N k="network.common_window.end" />, site DC-01 carries{" "}
          <N k="network.record_days.DC-01" /> complete days and site DC-06 carries{" "}
          <N k="network.record_days.DC-06" /> (<N k="network.record_days.DC-01.deq_cutoff" />{" "}
          and <N k="network.record_days.DC-06.deq_cutoff" /> under DEQ&apos;s edition
          cutoff), and this is the fact behind the record-length result below. The window
          where all <N k="p98.common.n_sites" /> of the sensors that were live at the time
          were collecting together runs from <N k="network.common_window.start" /> to{" "}
          <N k="network.common_window.end" />.
        </P>
        <P>
          Sensors are identified throughout by a neutral site code. Several of the{" "}
          <N k="network.loudoun_sites" /> Loudoun sites are hosted at schools, and putting
          a school name next to a concentration figure invites an inference about children
          at that school which none of these data support. The site key, printed with the
          coverage figure below, maps each code to the name DEQ publishes for that
          location. By design, it carries no reading value of any kind, so the
          reproduction against DEQ&apos;s documents can still be checked without the two
          ever appearing in the same row.
        </P>
        <ReportFigure id="F01" />
      </Sub>

      <Sub number="5.2" id="dca-collocation" title="Reproducing the collocation regressions">
        <P>
          DEQ publishes four regressions of the collocated sensor against the regulatory
          monitor: two for each pollutant, one for each of the two units that occupied the
          site. After recomputing them from the source tables, on hours through
          DEQ&apos;s <N k="deq.edition_cutoff" /> edition cutoff, the coefficients agree
          with DEQ&apos;s within <N k="colloc.tolerance_coefficient" /> on slope and
          intercept and <N k="colloc.tolerance_r2" /> on R-squared. Any drift outside that
          tolerance fails the build, so the agreement is checked every time rather than
          claimed once. This is classified as validated at DEQ&apos;s published precision,
          and that qualification matters. DEQ publishes these coefficients to{" "}
          <N k="colloc.deq_significant_figures" /> significant figures, so the claim is
          that the recomputed values round to DEQ&apos;s at DEQ&apos;s own precision.
          Agreement beyond that precision cannot be verified against the source and is not
          claimed here.
        </P>
        {/* This paragraph prints with Figure 2 rather than alone on a page (audit round 2, M6). */}
        <div className="report-keep-together">
        <P>
          The four regressions behave differently from one edition to the next. The first
          unit&apos;s two run over a closed window, so their published values cannot move
          in any later edition. The second unit&apos;s two were still open at the freeze
          and were refit every week as more data came in, so their published coefficients
          moved in every edition; therefore, any comparison against one of them has to
          line up the cutoffs before it means anything. The set is described in those
          terms rather than as a count of how many currently agree.
        </P>
        <ReportFigure id="F02" />
        </div>
        <P>
          The NO₂ fit on the first unit gives an R-squared of{" "}
          <N k="colloc.apex-14_NO2.gx_r2" /> against DEQ&apos;s published{" "}
          <N k="colloc.apex-14_NO2.deq_r2" />, a difference of{" "}
          <N k="colloc.apex-14_NO2.diff_r2" /> that is inside the tolerance but rounds to
          a different second decimal. Leave-one-out resampling on that fit moves the
          R-squared across a range wide enough to cross that boundary, and removing any of
          several single observations pushes it over. The intercept and slope on that fit
          are stable and do reproduce. Since the R-squared sits so close to a boundary
          that a small difference in method flips it, it is reported as near rather than
          as a reproduction.
        </P>
        <P>
          The NO₂ fit on the second unit has two complications that are recorded rather
          than resolved. First, its comparison values, marked † in{" "}
          <TableRef id="T03" />, are unpublished values supplied by agency staff for the
          same window as the other three, not values printed in an edition. DEQ&apos;s{" "}
          <EditionDate id="deq2026aug21" /> edition <Cite id="deq2026aug21" /> prints a
          different fit for that regression over a longer window, y ={" "}
          <N k="deq.aug21.apex-05_NO2.intercept" /> +{" "}
          <N k="deq.aug21.apex-05_NO2.slope" />x, R-squared{" "}
          <N k="deq.aug21.apex-05_NO2.r2" />, which is longer than the regulatory record
          this report holds, so it is not compared. Second, that fit is the only
          comparison where readings of zero are kept, as confirmed by agency staff. Its
          coefficients move when the dashboard&apos;s backfilled all-zero rows are let into
          a fit that keeps zeros: the intercept goes from{" "}
          <N k="colloc.apex-05_NO2.gx_intercept" /> to{" "}
          <N k="colloc.apex-05_NO2.backfill_gx_intercept" />, the slope from{" "}
          <N k="colloc.apex-05_NO2.gx_slope" /> to{" "}
          <N k="colloc.apex-05_NO2.backfill_gx_slope" />, the R-squared from{" "}
          <N k="colloc.apex-05_NO2.gx_r2" /> to{" "}
          <N k="colloc.apex-05_NO2.backfill_gx_r2" />, and the paired-hour count from{" "}
          <N k="colloc.apex-05_NO2.n_pairs" /> to{" "}
          <N k="colloc.apex-05_NO2.backfill_n_pairs" />, all because of the one backfilled
          hour that only that fit lets back in. The other regressions do not change. The
          values reported here are computed from the original analysis inputs, which is
          the input set that DEQ&apos;s coefficients correspond to.
        </P>
        <Callout title="After the freeze">
          <P>
            DEQ&apos;s <EditionDate id="deq2026oct30" /> edition records in its section 2{" "}
            <Cite id="deq2026oct30" /> that on{" "}
            <N k="deq.postfreeze.collocated_unit_swap" /> the collocated unit at site DC-01
            was replaced, data collection at site DC-02 ended, and{" "}
            <N k="deq.postfreeze.pw_sites_added_count" /> sensors were placed at new sites
            in Prince William County. DEQ&apos;s <EditionDate id="deq2026nov06" /> edition
            records in its section 2 <Cite id="deq2026nov06" /> that sensor data collection
            at site DC-01 ended on <N k="deq.postfreeze.dc01_collection_end" /> and the
            unit moved to a new Loudoun County site, which ended the collocated comparison;
            DEQ&apos;s regulatory monitor at the site continues. The same edition records
            no end of collection at site DC-04, which is the other Loudoun site{" "}
            <TableRef id="T02" /> shows as open at the freeze.
          </P>
          <P>
            All of this happened after the <N k="freeze.taken_at" /> freeze that this
            report is computed at, so it changes no value and no framing above. It is
            stated once, here, so that a reader comparing this report against a current DEQ
            edition knows why the comparison ends and why the network looks different.
          </P>
        </Callout>
      </Sub>

      <Sub number="5.3" id="dca-daily" title="Reconciling the daily averages">
        <P>
          After recomputing the 24-hour means for the regulatory monitor from the hourly
          file and comparing them against the daily-average file DEQ publishes, the two
          agree on <N k="daily.n_match" /> of <N k="daily.n_days" /> comparable days, with
          a mean absolute difference of <N k="daily.mean_abs_diff" /> µg/m³ and a maximum
          of <N k="daily.max_abs_diff" digits={1} /> µg/m³, over{" "}
          <N k="daily.n_days" fmt="window" />. Comparable has a specific meaning here: the
          published day has to survive DEQ&apos;s null-code and logger-invalid exclusions,
          and the recomputed day has to clear <N k="completeness.valid_hours" /> of{" "}
          <N k="completeness.hours_per_day" /> valid hours. DEQ truncates published values
          to one decimal instead of rounding them, so the comparison truncates the same
          way. The note to <TableRef id="T04s" /> gives the reason each of the other days in
          the window is not comparable.
        </P>
        <P>
          The single day that differs is <N k="daily.mismatch_date" />, which was
          recomputed <N k="daily.max_abs_diff" digits={1} /> µg/m³ below the published
          value at <N k="daily.mismatch_valid_hours" /> valid hours. An earlier figure for
          this reconciliation covered a wider set of days because it applied no
          completeness threshold and read the published file unfiltered. Since the
          threshold is DEQ&apos;s own, that figure is superseded, and the narrower
          comparison is what is reported.
        </P>
        <ReportFigure id="F03" tableId="T04s_daily_summary" />
      </Sub>

      <Sub number="5.4" id="dca-record-length" title="Record length and one smoke weekend move a percentile">
        <P>
          Table 4 of DEQ&apos;s <EditionDate id="deq2026aug07" /> edition{" "}
          <Cite id="deq2026aug07" /> identifies one sensor, site DC-06 in the site key, as
          the only sensor in the network whose daily PM2.5 98th percentile was above{" "}
          <N k="naaqs.daily_standard" /> µg/m³. Here the comparison is restricted to the
          window where all <N k="p98.common.n_sites" /> live sensors were collecting, on
          whole days through <N k="network.common_window.end" />; DEQ&apos;s edition
          cutoff is <N k="deq.edition_cutoff" fmt="time" /> that morning, and the result is
          the same under either. Over that window,{" "}
          <N k="p98.common.n_above_35" fmt="count" /> of the{" "}
          <N k="p98.common.n_sites" /> are above that level under the local standard time
          day definition and <N k="p98.common_clock.n_above_35" fmt="count" /> under local
          clock time, and site DC-06 ranks{" "}
          <N k="p98.common.rank.DC-06" fmt="ordinal" /> under both. With the smoke window
          excluded, <N k="p98.common_exsmoke.n_above_35" fmt="count" /> of the{" "}
          <N k="p98.common.n_sites" /> is above that level under local standard time days
          and <N k="p98.common_clock_exsmoke.n_above_35" fmt="count" /> under local clock
          time days, and site DC-06 ranks{" "}
          <N k="p98.common_exsmoke.rank.DC-06" fmt="ordinal" /> under local standard time
          and <N k="p98.common_clock_exsmoke.rank.DC-06" fmt="ordinal" /> under local
          clock time. Its record was <N k="network.record_days.DC-06" /> complete days,
          all of them in high summer and including the wildfire smoke weekend, compared to{" "}
          <N k="network.record_days.DC-04" /> to <N k="network.record_days.DC-01" /> days
          for the other sites. Neither DEQ&apos;s figure nor the figure here is comparable
          to the national standards. DEQ&apos;s table reported each sensor&apos;s value
          over that sensor&apos;s own record, and every figure in the series is
          DEQ&apos;s own; the comparison between sensors did not hold because the records
          differed in length and in how much weight the smoke weekend carried in each.
          The resolution came from DEQ&apos;s own lengthening record, with the
          agency&apos;s <EditionDate id="deq2026oct09" /> edition{" "}
          <Cite id="deq2026oct09" /> listing no site above that level. This is a statement
          about record length and one smoke weekend, not a claim that DEQ&apos;s figures
          were wrong or that any site is polluted.
        </P>
        <P>
          The smoke weekend accounts for that count. With the days of the smoke window
          excluded (section 3.5), the common-window 98th percentiles under local standard
          time run from <N k="p98.common_exsmoke.min" /> to{" "}
          <N k="p98.common_exsmoke.max" /> µg/m³. Site DC-06 holds the same rank with the
          window excluded as with it included, so its position among the sites does not
          depend on the smoke days. However, whether any site is above the level does. A
          98th percentile over a record this short is set by its highest days, and in this
          window those are smoke days at every site: at{" "}
          <N k="p98.common.sites_set_by_smoke_days" /> of the{" "}
          <N k="p98.common.n_sites" /> under local standard time and{" "}
          <N k="p98.common_clock.sites_set_by_smoke_days" /> under local clock time, the
          day or days the percentile is interpolated from (one at{" "}
          <N k="p98.common.whole_index_days" /> days, two otherwise) fall in the window.
          Whether those days qualify as an exceptional event is a decision that rests with
          EPA, and it has not been made.
        </P>
        <P>
          With the smoke window included, moving from standard-time to clock-time binning
          raises the percentile at every site, by between{" "}
          <N k="p98.common_clock.rise_min" /> and <N k="p98.common_clock.rise_max" />{" "}
          µg/m³ on the common window, and does not reorder anything. With the window
          excluded, the two day definitions differ by at most{" "}
          <N k="p98.common_clock_exsmoke.max_abs_diff" /> µg/m³ at any site, in either
          direction, and sites DC-04 and DC-08 swap second and third place; their values
          differ by <N k="p98.common_exsmoke.diff.DC-04_DC-08" /> µg/m³ under standard
          time. Counts and values use whole days through{" "}
          <N k="network.common_window.end" />, while DEQ built the edition from data
          through <N k="deq.edition_cutoff" />, so the table carries that cutoff as its own
          column and both day sets can be seen. Under DEQ&apos;s cutoff, the record lengths
          shorten by a day at several sites and the result does not change. With the smoke
          window included, <N k="p98.common.n_above_35.deq_cutoff" fmt="count" /> of the
          sites are above the level under local standard time days and{" "}
          <N k="p98.common_clock.n_above_35.deq_cutoff" fmt="count" /> under local clock
          time days, and site DC-06 ranks{" "}
          <N k="p98.common.rank.DC-06.deq_cutoff" fmt="ordinal" /> and{" "}
          <N k="p98.common_clock.rank.DC-06.deq_cutoff" fmt="ordinal" />; with it excluded,{" "}
          <N k="p98.common_exsmoke.n_above_35.deq_cutoff" fmt="count" /> are above it under
          local standard time days and{" "}
          <N k="p98.common_clock_exsmoke.n_above_35.deq_cutoff" fmt="count" /> under local
          clock time days, and site DC-06 ranks{" "}
          <N k="p98.common_exsmoke.rank.DC-06.deq_cutoff" fmt="ordinal" /> and{" "}
          <N k="p98.common_clock_exsmoke.rank.DC-06.deq_cutoff" fmt="ordinal" />.
        </P>
        <P>
          Over each site&apos;s own record, the reproduction of that table is partial, and
          it is still described as partial. Under local standard time days with zero
          readings treated as missing, the live sites sit between{" "}
          <N k="p98.full.lst_offset_live.min_abs" /> and{" "}
          <N k="p98.full.lst_offset_live.max_abs" /> µg/m³ from DEQ&apos;s published value,
          and the day boundary accounts for most of that offset: local clock time with zero
          readings treated as missing brings{" "}
          <N k="p98.full.clock_zero_missing.n_within_live" /> of the{" "}
          <N k="network.sites_active_at_deq_cutoff" /> live sites within{" "}
          <N k="p98.reproduction_tolerance" /> µg/m³ of DEQ&apos;s value, leaving site
          DC-08 at <N k="p98.full.DC-08.diff_clock_zero_missing" /> µg/m³. Zero handling
          has a smaller effect and does not go in one direction: keeping zero readings
          closes <N k="p98.full.zero_kept.n_closed" /> site and opens{" "}
          <N k="p98.full.zero_kept.n_opened" />. The{" "}
          <N k="network.sites_retired_before_deq_cutoff" /> sites whose record ended before
          that edition only reproduce under standard-time binning, even though their
          record-day counts and end dates agree with DEQ under both definitions, and no end
          date brings them within tolerance under clock days. That difference is still
          unexplained. No single combination of day definition and zero handling
          reproduces all <N k="p98.full.n_sites" /> rows, which is why this is reported as
          a partial reproduction and never as fully explained. Site DC-06&apos;s own record
          lies completely inside the common window, and its own-record 98th percentile
          under local standard time is <N k="p98.full.DC-06.lst_zero_missing" /> µg/m³
          with the smoke window included and{" "}
          <N k="p98.full.DC-06.lst_zero_missing_exsmoke" /> µg/m³ with it excluded.
        </P>
        <ReportTable id="T06" />
        <ReportFigure id="F04" />
      </Sub>

      <Sub number="5.5" id="dca-correlation" title="Cross-site correlation">
        <P>
          Hourly PM2.5 correlates between <N k="corr.min" /> and <N k="corr.max" />{" "}
          across all <N k="corr.n_pairs" /> pairs of the <N k="p98.common.n_sites" />{" "}
          sensors, with each pair over <N k="corr.pair_hours_min" /> to{" "}
          <N k="corr.pair_hours_max" /> overlapping hours (<N k="corr.n_hours" /> distinct
          hours in all), from the original analysis inputs through{" "}
          <N k="freeze.original_cutoff_date" />, with the smoke window excluded and zero
          readings treated as missing. With the smoke window included, the same pairs
          correlate between <N k="corr.with_smoke.min" /> and{" "}
          <N k="corr.with_smoke.max" />. This is descriptive. A high spatial correlation
          does not establish that local sources contribute nothing; the network may sit
          mostly upwind, and a local increase can be hidden by a strong regional signal.
        </P>
        <ReportFigure id="F05" />
      </Sub>

      <Sub number="5.6" id="dca-not-supported" title="Hypotheses tested and not supported">
        <P>
          Four readings of this record were looked at in the August analysis, and the
          record does not support any of them. They are listed here because a reader may
          come in with any of them, and the reason each one fails says more than the
          result does. No figure from that examination is reported here, because none of
          it is reproduced by this report&apos;s generator.
        </P>
        <List>
          <Item>
            That the sensor under-reported during the smoke episode. Both the sensor and
            the regulatory monitor are optical instruments and neither one is gravimetric,
            so the comparison cannot tell a sensor artifact apart from a real difference
            in what the two instruments saw.
          </Item>
          <Item>
            That no localized elevation exists anywhere in the record. The cross-site
            correlation is consistent with a strong regional signal, which is not the same
            thing as there being no local one, and this record cannot tell the two apart.
          </Item>
          <Item>
            That a nocturnal inversion pattern holds across the network. The daily shapes
            are different by site, so there is no single network-wide pattern to report.
          </Item>
          <Item>
            That the ratio between the highest and lowest readings at the same time
            separates sources. At low concentrations the ratio becomes unstable, because
            every reading is small and a small difference makes a large ratio, so on those
            hours it says nothing about where the particles came from.
          </Item>
        </List>
        <P>
          A fifth reading should also be set aside: that comparing a sensor against a
          reference monitor is new in itself. DEQ publishes that comparison every week.
          What this section adds is an independent recomputation of it from the source
          files, with the method and the inputs stated.
        </P>
      </Sub>

      <Sub number="5.7" id="dca-mechanism" title="Mechanistic context">
        <P>
          The atlas carries a published mechanism chain for fine particulate matter and
          asthma, in <N k="chain.steps" /> links: from particulate exposure, through
          bronchial epithelial injury, release of the cytokine IL-33, engagement of its
          receptor on innate lymphoid cells, and type 2 inflammation, to asthma
          exacerbation <Cite id="song2017" />
          <Cite id="shadie2014" />
          <Cite id="delafuente2015" />. Of these, <Cite id="song2017" /> is a study in
          cultured human airway cells and <Cite id="shadie2014" /> is a study in mice; this
          is cell and animal evidence, which does not establish that the steps work the
          same way in people. The brief carrying the chain holds{" "}
          <N k="chain.reference_count" /> references <Cite id="song2017" />
          <Cite id="shadie2014" />
          <Cite id="aneas2021" />
          <Cite id="macintyre2014" />
          <Cite id="delafuente2015" />, and the atlas grades the exposure link on the gene
          record as literature evidence <Cite id="shadie2014" /> and the disease link as
          association evidence from genome-wide studies <Cite id="gwascatalog2026" />.{" "}
          <Cite id="aneas2021" /> is cited for the regulatory mechanism at the locus only,
          not for the association.
        </P>
        <P>
          The middle links&apos; classes are assigned by the figure definition rather than
          read from any atlas record, and <N k="chain.inferred_steps" /> of them carries
          the inferred class, meaning the atlas holds no direct evidence for it. The chain
          states a mechanism: it describes a sequence that is understood to work in airway
          tissue, link by link, with each link carrying its own evidence class. No link in
          it claims that one step brings about the next in any population, and nothing in
          this report connects the corridor, its facilities, or any reading to a health
          outcome in Loudoun County.
        </P>
        <ReportTable id="T09" />
      </Sub>

      <Sub number="5.8" id="dca-related" title="Relation to existing work">
        <P>
          Two bodies of work sit next to this one, and they answer different questions.
          DEQ publishes a weekly analysis of the same network, which is the source of every
          published coefficient and percentile this section recomputes; it is the
          authority here, and this report is a check on it rather than a replacement for
          it. An assessment prepared for the Piedmont Environmental Council models the
          permitted emissions of one facility&apos;s on-site power system and their
          estimated consequences, using the EPA&apos;s COBRA screening tool{" "}
          <Cite id="corkdominici2026" />. That work models emissions, while this report
          reprocesses measurements and reports where a recomputation of published
          statistics agrees with them. The two cannot be compared, and neither one
          substitutes for the other.
        </P>
        <P>
          To our knowledge, no independent reprocessing of the Project&apos;s sensor data
          has been published.
        </P>
      </Sub>
    </Section>
  );
}
