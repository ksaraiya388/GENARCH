import { Cite, EditionDate, N, P, Section } from "./bound";

/** Data and provenance. The wording is the author's (2026-11-29, DECISIONS.md D70). */
export function DataAndProvenance() {
  return (
    <Section number="2" id="data" title="Data and provenance">
      <P>
        All the inputs taken from the DEQ and sensors can be found in Appendix A along
        with its origin, license, export date, data cutoff, and its SHA-256. It is
        important to note that the sensor exports listed in Appendix A use site code for
        naming rather than the filename; this is because the published filenames carry a
        site identifier that this project&apos;s constraints would like to refrain from
        sharing. In total, there are <N k="freeze.n_deq_inputs" /> file inputs where such
        naming is used, and they are in the following categories: the hourly sensor
        exports, the regulatory monitor files released under the records request, and the
        DEQ weekly editions which published figures are taken from.
      </P>

      <P>
        GENARCH uses sensor data (hourly exports) from the Kunak network dashboard, which
        the Virginia DEQ publishes through <Cite id="deqdashboard" />. When reading the
        data, it is beneficial to know that values appear as soon as they are detected,
        this means it is recorded before any quality assurance of the data; also, the
        files carry no way of distinguishing a dangerous suspect hour from a good one on
        the sensor side. A later export on November 20, 2026 revised previously published
        values at a site, but this is outside this report&apos;s scope; the dashboard can
        change values as well as fill in any gaps. Therefore, each export in the freeze
        records its own export date and its own data cutoff, and the report also states
        which of the two input sets each result was computed from.
      </P>

      <P>
        After cross-checking the exports taken for the original August analysis against
        those taken for the data freeze, there were{" "}
        <N k="freeze.backfilled_zero_hours" fmt="word" /> hours that had been missing
        which have since been filled with rows where every pollutant channel reads zero. A
        row in which every channel reads zero can simply be treated as missing throughout
        this report.
      </P>

      <P>
        I was able to access the regulatory monitor data through a Virginia Freedom of
        Information Act request, 26-4646, which is now released in full with no redactions
        and at no cost; this can be found at <Cite id="foia264646" />. Both the
        collocation fits and daily reconciliation compare the sensor data with the
        regulatory monitor. Since the hourly data in that release stopped on August 10th,
        the comparisons of collocation fits and daily reconciliation also ended there,
        with August 9th being the last complete day of data. A follow-up request (26-6715)
        was filed on <EditionDate id="foia266715" /> and closed on November 23, 2026 with
        the records released in full <Cite id="foia266715" />; those records post-date
        the data freeze and are not used in this version.
      </P>

      <P>
        Three freezes on the report&apos;s data are listed here. First, the monitoring
        data was locked on <N k="freeze.taken_at" />. Second, the actual atlas records
        were separately fixed on <N k="inventory.frozen_at" />. Third, the ancestry inputs
        were fixed on <N k="ancestry.frozen_at" />. On each of those dates a copy of every
        input file was saved with a fingerprint of its contents (the SHA-256 values in
        Appendix A), and the code that builds this report checks every file against its
        fingerprint and will not run if any file has changed. Because DEQ publishes new editions every week, they
        are constantly being recorded in the atlas; however, none of them alter any
        numbers or data in this report.
      </P>
    </Section>
  );
}
