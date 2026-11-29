import { Cite, EditionDate, List, Item, N, P, Section } from "./bound";

/** Scope. The wording is the author's (2026-11-29, DECISIONS.md D70). */
export function Scope() {
  return (
    <Section number="1" id="scope" title="Scope">
      <P>
        GENARCH is a public web atlas <Cite id="genarchatlas" /> that uses scientific data
        about how environmental exposure/conditions and genetic variation are associated
        with disease. The atlas is currently focused on Loudoun County, Virginia, and its
        community module also carries Fairfax County. Moreover, it is meant to be viewed
        as a population-level atlas rather than individual. It uses data on disease,
        exposure, gene, and pathway records, and then links them in a knowledge graph,
        writes short mechanism briefs about selected gene, disease, and exposure pathways,
        and includes a community module describing modeled exposure burden by region.
        Every record or data evidence that is used can be traced back to the source, with
        citation records under active backfill, and the methods pages carry the current
        state of that backfill.
      </P>

      <P>
        It should be emphasized that there are no means of account creation, logins, or
        user storage of any kind. Likewise, the site never accepts or allows the uploading
        personal information including, but not limited to: age, name, ancestry/racial
        background, genotype files, pre-existing illnesses or conditions, medical records,
        etc. In fact, there is no place on the atlas to enter such information. I affirm
        that the site will never produce an individual-level output based on personal data
        such as a personalized summary or disease risk score. GENARCH also makes no
        statement about one&apos;s chance of developing any condition, offers no clinical
        guidance, and is not a diagnostic tool.
      </P>

      <P>
        The content in this report is derived from the atlas as of its freeze date, which
        is <N k="inventory.frozen_at" />. All reprocessing for sensor monitoring data Kunak
        exports is extracted from <N k="network.first_start" /> to the data cutoff at{" "}
        <N k="freeze.cutoff" fmt="date" /> (<N k="freeze.cutoff" fmt="time" /> local
        clock time); this is because October 10th is the last full day in the exports
        taken for the freeze. In addition, the recording of regulatory monitor data ended
        on <N k="regulatory.record_end" />, and the released public-records request
        stopped on <N k="regulatory.record_end" /> <Cite id="foia264646" />, so comparisons between a sensor and the
        regulatory monitor only occurred until then.
      </P>

      <P>
        However, the monitoring scope of the DEQ is larger than the one this report uses
        because the department extended its reach to Prince William County. In the{" "}
        <EditionDate id="deq2026oct09" /> edition of the weekly report{" "}
        <Cite id="deq2026oct09" />, DEQ stated the project study area was updated to cover
        both Loudoun and Prince William County, so <N k="network.sites_outside_scope" />{" "}
        additional data collection sites outside Loudoun joined the network. These sites
        are DC-10, DC-11, and DC-12, which are all found in the site key. They are stated
        here and in the network description so that the site count is shown in full, but
        no readings from them are reported, as GENARCH is focused on Loudoun. Every value
        in this report comes from the <N k="network.loudoun_sites" fmt="word" /> Loudoun
        County sites and the regulatory monitor.
      </P>

      <P>The report is available to all, and targets the following four readers:</P>
      <List>
        <Item>
          All Loudoun County residents and local groups: this report allows for one to
          learn more about what the published monitoring data does or about
          gene-environment interactions in the community.
        </Item>
        <Item>
          Air quality staff at Virginia DEQ: this report is an outside check on statistics
          that the agency already publishes in weekly reports.
        </Item>
        <Item>
          Researchers in environmental genetic epidemiology and statistical genetics: this
          report can be used to judge whether a number from GENARCH&apos;s data is
          worthwhile to reuse.
        </Item>
        <Item>
          Anyone that views the atlas itself: the report allows for the modules, evidence
          grading, and the limitations are to be checked and verified yourself rather than
          taken on trust.
        </Item>
      </List>
    </Section>
  );
}
