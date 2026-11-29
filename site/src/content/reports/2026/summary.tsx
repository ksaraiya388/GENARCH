import { Callout, Cite, DeqLimitation, EditionDate, Lead, N, P, Section } from "./bound";

/**
 * The summary, held to one page.
 *
 * The order is fixed by the project's content constraints rather than by taste. The
 * constraint statement comes first, because a reader who stops after one paragraph
 * must not leave with a causal reading. The sensor limitation and the share of days
 * below the 24-hour level come second, before any percentile, because the
 * limitations have to be prominent and early rather than filed at the back. The
 * findings come third and the exclusions fourth.
 *
 * The wording is the author's (2026-11-29, DECISIONS.md D70); every number in it is
 * read from the registry.
 */
export function Summary() {
  return (
    <Section id="summary" title="Summary" pageBreak={false}>
      <Lead>
        This is the annual report for GENARCH (Genetic Epidemiology Network for At Risk
        Community Health) for the year 2026. GENARCH is a publicly available, scientific
        atlas for gene-environment interaction in Northern Virginia, specifically Loudoun
        and Fairfax County. It is solely meant as a read-only atlas for residents,
        scientists, and the general public to view. The report states what the atlas
        currently contains along with how it was developed, describes the asthma evidence
        the atlas utilizes, and reprocesses the sensor and regulatory monitoring data that
        Virginia Department of Environmental Quality (DEQ) publishes for its Data Center
        Air Monitoring Project in Loudoun. GENARCH recomputes the agency published
        statistics from the source files and described co-location and the underlying
        biological mechanism. Nothing in this report links a measured exposure to a
        health outcome in any person; it only defines the biological reality in specific disease, gene,
        and environmental pathways.
      </Lead>

      <DeqLimitation id="summary-deq-limitation" cite="deq2026oct09" />

      <P>
        <N k="freeze.cutoff_date" /> was the date of data cutoff for this report, meaning
        any additional sensor data is not included. Up until that time,{" "}
        <N k="summary.share_site_days_below_35" />% of the{" "}
        <N k="summary.share_site_days_below_35" fmt="n" /> complete site-days across the{" "}
        <N k="network.loudoun_sites" /> Loudoun County sensor sites are below the 24-hour
        standard of <N k="naaqs.daily_standard" /> µg/m³ <Cite id="cfr5020" />. All{" "}
        <N k="summary.site_days_at_or_above_35" /> site-days that are at or above that
        standard fall in the wildfire smoke window from <N k="smoke.window_start" /> to{" "}
        <N k="smoke.window_end" />. If that period is excluded, the rest of the{" "}
        <N k="summary.share_site_days_below_35.ex_smoke" fmt="n" /> site-days sit below
        it. It is important to note that the standard is evaluated as the{" "}
        <N k="naaqs.percentile" />
        th percentile of daily averages, which is averaged over{" "}
        <N k="naaqs.averaging_years" /> consecutive years <Cite id="cfr50appn" />.
        Therefore, a low-cost sensor record cannot be evaluated against it at all.
      </P>

      <P>
        In total, there are four results that are reported. First, after recomputing
        DEQ&apos;s <N k="deq.edition_cutoff" fmt="date" /> edition cutoff (
        <N k="deq.edition_cutoff" fmt="time" />), the PM2.5 regressions on both units and
        the NO₂ regression on the first unit agree with the coefficients that the
        DEQ printed for that window. The NO₂ regression on the second unit also
        corresponds with the coefficient agency staff provided for the same window, with
        each one being within <N k="colloc.tolerance_coefficient" /> variation on slope
        and intercept and <N k="colloc.tolerance_r2" /> difference on R-squared. The first
        unit&apos;s NO₂ R-squared is inside that tolerance but rounds to a different
        second decimal from DEQ&apos;s, though the two are fundamentally the same.
        Second, after recomputing daily averages for the regulatory monitor, the results
        match DEQ&apos;s published daily file for <N k="daily.n_match" /> of the{" "}
        <N k="daily.n_days" /> comparable days, with a mean absolute difference of only{" "}
        <N k="daily.mean_abs_diff" /> µg/m³. Third, all{" "}
        <N k="p98.common.n_sites" fmt="word" /> sensors were compared over an identical
        data collection period (whole days through{" "}
        <N k="network.common_window.end" />; DEQ&apos;s edition cutoff is{" "}
        <N k="deq.edition_cutoff" fmt="time" /> that morning, and the result is the same
        under either), and{" "}
        <N k="p98.common.n_above_35" fmt="word" /> of the{" "}
        <N k="p98.common.n_sites" fmt="word" /> have a daily PM2.5 98th percentile above{" "}
        <N k="naaqs.daily_standard" /> µg/m³, and the sensor that Table 4 of DEQ&apos;s{" "}
        <EditionDate id="deq2026aug07" /> edition <Cite id="deq2026aug07" /> identifies
        as the only one above that level, site DC-06 in the site key, ranks{" "}
        <N k="p98.common.rank.DC-06" fmt="ordinal" />. After the smoke window was
        excluded, <N k="p98.common_exsmoke.n_above_35" fmt="count" /> of the{" "}
        <N k="p98.common.n_sites" /> is above that level and site DC-06 still ranks{" "}
        <N k="p98.common_exsmoke.rank.DC-06" fmt="ordinal" />. The difference occurs
        because DEQ&apos;s table reported each sensor&apos;s value over its own record, in
        turn the comparison between sensors did not hold because the records differed in
        length and in how much weight the smoke weekend carried in each. This is not a
        claim that DEQ&apos;s figures were wrong or that any site is polluted, and
        it&apos;s also not a claim that DEQ&apos;s figure nor this one is comparable to the
        national standards. Fourth, the hourly PM2.5 measurements correlates between{" "}
        <N k="corr.min" /> and <N k="corr.max" /> across every pair of the{" "}
        <N k="corr.n_sensors" /> sensors outside the smoke window, and between{" "}
        <N k="corr.with_smoke.min" /> and <N k="corr.with_smoke.max" /> with it included,
        which is descriptive and does not establish that local sources contribute nothing.
      </P>

      {/* The exclusions note never sits alone on a page: it keeps with this paragraph. */}
      <div className="report-keep-together">
        <P>
          Finally, it is important to note that the asthma evidence this atlas utilizes
          was measured largely in one ancestry group: that being of European. Nearly 90% of
          the initial-stage discovery total across <N k="ancestry.discovery.studies" />{" "}
          asthma studies in the GWAS Catalog falls in the European category, and that total
          is a sum of study sample sizes and not a simple headcount of people. At the locus
          at 17q12-21, <N k="ancestry.loci.17q12-21.european.associations" /> of{" "}
          <N k="ancestry.loci.17q12-21.associations" /> associations have a European
          discovery sample and{" "}
          <N k="ancestry.loci.17q12-21.south_asian.associations" fmt="count" /> include a
          South Asian one. This is a well-known, prevalent gap in genomics but is not
          evidence that the locus is absent or inactive in any population.
        </P>

        <Callout title="What this version does not contain">
          <P>
            No cross-ancestry gene-environment effect estimates are reported in this
            version; they are planned for a later phase. The analysis of the one sensor unit
            that occupied two sites in turn is not included. Carbon monoxide is not
            analyzed in this version; a comparison is planned for the next. No association
            between tract-level exposure and tract-level prevalence is reported anywhere in
            this report or on the atlas (see section 7.5).
          </P>
        </Callout>
      </div>
    </Section>
  );
}
