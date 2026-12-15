import {
  Callout,
  Cite,
  EditionDate,
  N,
  P,
  ReportFigure,
  ReportTable,
  Section,
  Sub,
} from "./bound";

/**
 * The ancestry composition of the evidence base. Rewritten in the author's voice with
 * every claim and key unchanged (2026-11-29, DECISIONS.md D70).
 */
export function AncestryEvidenceBase() {
  return (
    <Section number="6" id="ancestry" title="The ancestry composition of the evidence base">
      <P>
        Everything the atlas says about genetic architecture is based on published
        association studies, and those studies were not done in a population that looks
        like Loudoun County. This section measures that gap rather than just stating it.
        It counts who the asthma evidence was measured in, how the associations at the
        atlas&apos;s in-scope asthma loci are spread across ancestry groups, and who
        lives in the county. All of it is descriptive. No cross-ancestry
        gene-environment effect estimates are reported in this version; they are planned
        for a later phase.
      </P>

      <Sub number="6.1" id="ancestry-selection" title="How the asthma studies were selected">
        <P>
          The trait set is the union of the hierarchical descendants of the MONDO asthma
          term in the MONDO ontology and in EFO, plus both seed terms, plus a retired
          identifier: <N k="ancestry.trait_terms" /> ontology IDs in all{" "}
          <Cite id="ols2026" />. The union is used because the two ontologies disagree
          about the subtree, since MONDO&apos;s is larger while EFO carries asthma subtypes
          that MONDO does not, and nothing was filtered out of either one by hand.
          Selection against the catalog is by identifier only: a row is kept when the last
          segment of any trait URI it names matches one in the set, and no trait name is
          matched as free text anywhere in this module.
        </P>
        <P>
          Two properties of that set should be kept in mind when reading any share below.
          First, the retired identifier, the obsolete EFO asthma term, is kept as a seed so
          that a catalog row still carrying it would be matched rather than dropped; in the
          release used, it matched nothing. It is one of{" "}
          <N k="ancestry.trait_terms_matching_no_association" /> identifiers in the set
          that matched no association in this release, and these are kept so the set stays
          reviewable rather than looking complete. An identifier that matches nothing is a
          fact about this release&apos;s curation, not a reason to narrow the selection.
          Second, of the <N k="ancestry.discovery.association_rows_kept" /> association
          rows the selection keeps, <N k="ancestry.discovery.multi_trait_rows" /> are rows
          the catalog mapped to asthma along with another trait, mostly from multi-trait
          and pleiotropy analyses. The selection rule keeps those rows and their studies
          contribute their whole samples, so the asthma denominator includes them.
        </P>
      </Sub>

      <Sub number="6.2" id="ancestry-discovery" title="Who the evidence was measured in">
        <P>
          Across <N k="ancestry.discovery.studies" /> asthma studies in the GWAS Catalog
          release of <N k="ancestry.gwas_release_date" /> <Cite id="gwascatalog2026" />,
          the initial-stage discovery samples add up to{" "}
          <N k="ancestry.discovery.total_individuals" /> (a total of study sample sizes,
          not of distinct people), and <N k="ancestry.discovery.european.share" /> percent
          of that total falls in the catalog&apos;s European category. The next largest is
          East Asian at <N k="ancestry.discovery.east_asian.share" /> percent, then African
          American or Afro-Caribbean at{" "}
          <N k="ancestry.discovery.african_american_or_afro_caribbean.share" /> percent.
          South Asian ancestry makes up <N k="ancestry.discovery.south_asian.share" />{" "}
          percent of the discovery total.
        </P>
        <Callout title="What that total is, and is not">
          <P>
            The discovery total is a sum of study sample sizes, not a count of distinct
            people. Asthma studies draw on the same large cohorts again and again, so a
            participant enrolled in several studies is counted once per study, and a study
            mapped to asthma along with another trait contributes its whole sample.
            Therefore, the total is much larger than the number of people who have ever
            been in an asthma study, and it must never be reported as a headcount. What the
            shares describe is how the field&apos;s accumulated asthma evidence is spread
            across ancestry groups, which is the question this module asks. A row naming
            one broad ancestral category contributes all of its individuals to that
            category, and a row naming several contributes an equal share to each, because
            the catalog publishes no per-category count within a row. That assumption
            applies to <N k="ancestry.discovery.multi_category_rows" /> of{" "}
            <N k="ancestry.discovery.rows" /> ancestry rows, carrying{" "}
            <N k="ancestry.discovery.multi_category_share" /> percent of the total, and the
            table repeats every share with those rows dropped so the weight it carries can
            be seen rather than assumed.
          </P>
        </Callout>
        <ReportFigure id="F06" />
      </Sub>

      <Sub number="6.3" id="ancestry-loci" title="The in-scope loci, by ancestry of the discovery sample">
        <P>
          Narrowing from the whole evidence base to the <N k="ancestry.loci.count" />{" "}
          asthma loci the atlas carries gives the same picture in more detail. Counting
          associations below the genome-wide significance threshold by the broad ancestral
          category of each study&apos;s initial-stage sample, the locus at 17q12-21 carries{" "}
          <N k="ancestry.loci.17q12-21.associations" /> associations across{" "}
          <N k="ancestry.loci.17q12-21.variants" /> distinct variants. Of these,{" "}
          <N k="ancestry.loci.17q12-21.european.associations" /> have a European discovery
          sample, <N k="ancestry.loci.17q12-21.east_asian.associations" /> East Asian,{" "}
          <N k="ancestry.loci.17q12-21.hispanic_or_latin_american.associations" /> Hispanic
          or Latin American, and{" "}
          <N k="ancestry.loci.17q12-21.south_asian.associations" /> South Asian.
        </P>
        <Callout title="How to read a zero in that row">
          <P>
            That last figure is a gap in the discovery record and nothing else. It means
            that no study in this release declared a genome-wide-significant association at
            this locus from a South Asian initial-stage sample. South Asian samples make up{" "}
            <N k="ancestry.discovery.south_asian.share" /> percent of the discovery total,
            so the record has little power to show one. It does not say, and must not be
            read to say, that the locus is absent, inactive, or irrelevant in any
            population: that count is not evidence of absence. The same is true for every
            other zero in the table.
          </P>
        </Callout>
        <ReportTable id="T11" />
        <P>
          One association counts once per broad ancestral category of its study&apos;s
          initial-stage sample, so the per-category counts do not add up to the
          association total where a discovery sample names more than one category. An
          association is assigned to a locus when any symbol in the catalog&apos;s own
          mapped-gene annotation for that association matches one of the locus&apos;s gene
          symbols. The authors&apos; own reported-gene field is purposely not used, because
          it is not a controlled field. In addition, no genomic window is applied, because a
          window needs a genome build that the extract does not state for each row.
        </P>
        <P>
          For the atlas, this means a transferability caveat, not a correction to any
          locus. An evidence base measured mostly in one ancestry group produces effect
          estimates whose portability to other groups is uncertain, and polygenic scores
          built on it lose accuracy as the target population&apos;s ancestry moves away
          from the discovery sample&apos;s <Cite id="martin2019" />
          <Cite id="duncan2019" />
          <Cite id="prive2022" />
          <Cite id="ding2023" />. The loss is continuous rather than categorical, so it
          cannot be fixed with a correction factor for each group <Cite id="ding2023" />.
          Increasing the diversity of discovery samples is the measure the cited reviews
          give the most weight <Cite id="fatumo2022" />
          <Cite id="kachuri2024" />. Also, population descriptors used in genomics are
          social as well as genetic categories, which is another reason not to read a
          category label as a biological fact <Cite id="nasem2023" />.
        </P>
      </Sub>

      <Sub number="6.4" id="ancestry-county" title="The county the atlas serves">
        <P>
          Loudoun County has <N k="ancestry.acs.total_population" /> residents on the ACS{" "}
          <N k="ancestry.acs.release" /> 5-year estimates <Cite id="acs2024" />. By
          self-identified race, <N k="ancestry.acs.white_alone.share" /> percent are White
          alone, <N k="ancestry.acs.asian_alone.share" /> percent Asian alone,{" "}
          <N k="ancestry.acs.two_or_more_races.share" /> percent two or more races, and{" "}
          <N k="ancestry.acs.black_or_african_american_alone.share" /> percent Black or
          African American alone; <N k="ancestry.acs.hispanic_or_latino.share" /> percent
          are of Hispanic or Latino origin, which cuts across every race category and so is
          not part of that stack.
        </P>
        <Callout title="Two different measurements">
          <P>
            ACS categories are self-identified race and ethnicity, which are social
            categories and not genetic ancestry. They are shown only to describe the
            population the atlas is meant to serve, and the county counts cannot be set
            against the discovery shares above as two values of the same quantity: one
            counts residents grouped by a social category, and the other counts enrollments
            grouped by genetic ancestry. That is why the figure gives the two panels
            separate axes.
          </P>
        </Callout>
        <ReportTable id="T12" />
        <P>
          Two release notes go with that table. First, it reads the ACS{" "}
          <N k="ancestry.acs.release" /> 5-year release, retrieved for this module. The
          atlas page on ancestry and equity still reads the{" "}
          <N k="ancestry.page_acs_release" /> release, so the report and that page state
          county counts from two different vintages; both name their vintage, and lining
          them up is on the roadmap.
        </P>
        <P>
          The second note is about the GWAS shares rather than the county counts. The
          atlas page states an all-trait participant share transcribed from the GWAS
          Diversity Monitor dashboard at its <EditionDate id="diversitymonitor2024" />{" "}
          snapshot <Cite id="diversitymonitor2024" />, a dashboard introduced in{" "}
          <Cite id="mills2020" />. The share in this report is computed from the catalog
          release named above, over asthma studies only, counting initial-stage discovery
          individuals. The two measure different things: the denominators differ in trait
          scope, in stage, in provenance, and in the category framework, so a difference
          between them only measures the distance between two definitions. Neither one can
          be used in place of the other. This is not a correction of the page.
        </P>
      </Sub>
    </Section>
  );
}
