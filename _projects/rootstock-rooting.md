---
# Page: /projects/rootstock-rooting/ (the address comes from this file's name).
# The fields below fill the sections of the page, top to bottom. Remove a
# block to drop its section. The text after the second "---" is the overview.

title: Expanding Genetic Diversity in Grape Rootstocks
# shorter name for the menu under the Projects tab
short_title: Grape Rootstock Rooting
description: USDA NIFA AFRI project at UC Davis on the genetics of adventitious root formation in wild grape species, to breed climate-resilient grape rootstocks.

# position and picture on the Projects page
order: 2
image: images/projects/rootstock-rooting/root-types.jpg

# banner
eyebrow: Current project · USDA NIFA AFRI
subtitle: Enhancing adventitious root formation and stress resilience for sustainable viticulture. We are uncovering the genes that let grapevine cuttings form roots, so that hardy wild grape species can be bred into the climate-ready rootstocks of the future.
chips:
  - UC Davis
  - 2026 – 2030
  - Wild *Vitis* diversity
  - Genomics · AI · Plant breeding

overview:
  figure:
    image: images/projects/rootstock-rooting/root-types.jpg
    width: 528
    height: 538
    alt: Grapevine cuttings showing thick primary roots and fine secondary roots; some cuttings produce mostly primary roots, others mostly secondary roots.
    caption: "Cuttings from different wild grapes form different root systems: some produce mostly thick primary roots, others mostly fine secondary roots."
  stats:
    - value: "~600"
      label: wild grape accessions
    - value: "~20"
      label: North American *Vitis* species
    - value: "10M+"
      label: genetic markers
    - value: "3"
      label: research objectives
  details:
    - title: Why this matters for growers and the grape industry
      text: |
        - **Water.** Drought-tolerant rootstocks can help conserve water and improve water-use efficiency.
        - **Land.** Rootstocks that tolerate salinity, boron, nematodes, and other soil stresses can keep marginal land productive.
        - **Beyond California.** Growers in Texas, Arizona, New Mexico, and Washington face similar challenges, and understanding rooting genetics also helps breeders develop rootstocks adapted to colder regions.
    - title: "Glossary: key terms on this page"
      text: |
        - **Rootstock:** the lower, rooted part of a grafted vine, chosen for its roots' tolerance to pests and soils.
        - **Adventitious root formation (ARF):** the ability to grow new roots from non-root tissue, such as a dormant cane cutting.
        - **Accession:** a distinct plant sample in a germplasm collection, usually collected from one wild location.
        - **Germplasm:** living genetic resources (here, a collection of wild grapevines) used for research and breeding.
        - **Super-pangenome:** a reference that captures the DNA of many species at once, instead of a single "reference" genome.
        - **GWAS / panGWAS:** genome-wide association studies, which link DNA differences to trait differences.
        - **Genomic and phenomic prediction:** using DNA or plant measurements (such as leaf reflectance) to predict how a plant will perform before testing it.

# each objective gets a number and a color, in the order listed here
goals:
  lead: Our main goal is to uncover the genetic mechanisms behind adventitious root formation in grapevines, and to turn that knowledge into tools that speed up rootstock breeding.
  objectives:
    - title: Measure rooting ability
      text: Characterize adventitious root formation across a large, diverse collection of wild grapevines using traditional scoring and AI-powered computer vision.
    - title: Map the genes
      text: Identify genomic regions and candidate genes linked to rooting ability using pangenome-based genetic mapping.
    - title: Understand the mechanism
      text: Study gene expression and plant hormones in grapevines that root well and poorly to narrow down the genes that drive rooting.
  figure:
    image: images/projects/rootstock-rooting/project-roadmap.jpg
    width: 1400
    height: 695
    alt: "Roadmap diagram: high-rooting species V. riparia, V. rupestris and V. berlandieri make up over 90% of commercial rootstocks, while many other wild species with traits such as chloride exclusion, drought tolerance and disease resistance root poorly. This project's three objectives lead to candidate genes and markers that feed population improvement, new hybrids, and new rootstocks for stakeholders."
    caption: "Roadmap: the project gives breeders molecular tools to combine strong rooting with stress-tolerance traits found in wild species, leading to new rootstocks."

# one tab each. "color" is the number of the objective the tab belongs to
# (leave it out for gold). "side: true" puts a figure next to the text
# instead of under it.
approach:
  lead: We measure rooting across a large and diverse collection, map it to the genome, and then study the most promising genes in more detail.
  tabs:
    - label: Phenotyping
      color: 1
      title: Screening rooting ability in wild grapevines
      text: |
        Dormant hardwood cuttings are collected from vines growing side by side in a single vineyard in Davis, California, then propagated the way commercial nurseries do it. We score rooting at two stages: after callusing, and again after the young plants grow in soil.

        Wild grapes also differ in the mix of thick primary roots and fine secondary roots they produce. Because that is hard to judge by eye, we photograph root systems and use machine-learning image analysis to measure root biomass and root type.
      figure:
        image: images/projects/rootstock-rooting/project-workflow.jpg
        width: 795
        height: 954
        alt: "Workflow: hardwood cuttings from field mother vines are bundled and callused, scored for rooting, transplanted to soil, scored again with visual scores and computer vision, then used for genetic mapping, hormone analysis and expression analysis, leading to candidate genes and breeding markers."
        caption: Project workflow, from field cuttings to candidate genes and breeding markers.
        side: true
    - label: Genetic mapping
      color: 2
      title: Mapping rooting ability across the genome
      text: |
        We combine rooting measurements with genome sequences for the whole collection to find DNA regions associated with rooting.

        Traditional genetic mapping compares every plant to a single reference genome, which can miss DNA that the reference lacks. Our team built a graph-based **super-pangenome** spanning multiple North American *Vitis* species. Mapping against it reduces that bias and captures variation shared across species.
    - label: Genes & hormones
      color: 3
      title: From DNA regions to genes
      text: |
        To narrow the list of candidate genes, we compare grapevines that root very well with ones that root poorly. We look at which genes are switched on during root formation (RNA sequencing) and at plant hormones such as auxins, which are major regulators of rooting.

        The results will point to DNA markers for marker-assisted selection, or to genomic prediction models if rooting turns out to be controlled by many genes of small effect.
    - label: Germplasm
      title: A unique living collection
      text: |
        The project uses one of the largest collections of wild North American grapes in the world, collected over decades across the U.S. Southwest and beyond. Many of these grapes grow naturally in extreme heat, drought, and salty soils, so they may be "pre-adapted" to climate change.

        The collection is the main source of plant material for the UC Davis rootstock breeding program, has been screened for traits such as salinity tolerance and disease resistance, and has been whole-genome sequenced.

# "years" are the column headings. Each phase is a bar from project year
# "start" to project year "end" (whole years only), in an objective's color.
timeline:
  period: 2026 – 2030
  note: "**Schedule update:** the project start was delayed by one year (originally planned for 2025–2029). The dates on this page reflect the updated schedule."
  years:
    - 2026–27
    - 2027–28
    - 2028–29
    - 2029–30
  phases:
    - label: Rooting screens & imaging
      start: 1
      end: 2
      color: 1
    - label: Genetic mapping
      start: 1
      end: 4
      color: 2
    - label: Gene expression & hormones
      start: 3
      end: 4
      color: 3
    - label: Outreach & sharing results
      start: 1
      end: 4

team:
  people:
    - name: Luis Diaz-Garcia
      initials: LDG
      color: 1
      role: Project Director
      affiliation: Assistant Professor, Department of Viticulture & Enology, UC Davis
      text: Leads the UC Davis grape breeding program, focused on climate-resilient rootstocks and disease-resistant wine grapes, using AI-powered computer vision, genomics, and high-throughput phenotyping.
    - name: Dario Cantu
      initials: DC
      color: 2
      role: Co-PI
      affiliation: Professor and Ray Rossi Endowed Chair, Department of Viticulture & Enology, UC Davis
      text: Grape genomics researcher who led development of the first graph-based pangenome of the *Vitis* genus and maintains [grapegenomics.com](https://www.grapegenomics.com).
  # EDIT: add the postdoctoral researcher's name when hired
  groups:
    - title: Research team
      members:
        - name: Noé Cochetel
          text: Cantu Lab · Bioinformatics and genomics
        - name: Efrain Torres-Lomas
          text: Diaz-Garcia Lab · Machine learning and image analysis
        - name: Postdoctoral researcher
          text: Diaz-Garcia Lab · Rooting screens and data analysis

# EDIT: add new updates at the TOP of this list. Each one takes a date, a
# kind (News, Preprint, Publication), a title and text. A paper can also have
# a citation, a figure, and buttons. For the button "type", use a name from
# _data/links.yaml (preprint, journal, data, ...).
updates:
  - date: December 2026
    kind: News
    title: Project website launched
    text: This page will share the project's results and news as the work moves forward.

  - date: August 2026
    kind: Preprint
    title: Wild grapes root better than expected, and rooting can be predicted from DNA
    citation: "Sharma S, Lupo Y, Munoz J, Cochetel N, Nunez V, Gaspar A, Torres-Lomas E, Cantu D, Diaz-Garcia L. Harnessing *Vitis* diversity to dissect and predict adventitious rooting traits in grapevine. *bioRxiv* (2026). doi: 10.64898/2026.08.24.746882"
    text: |
      In our first study on this topic, we grew cuttings from **308 grapevines representing 18 species** over three seasons and measured how well each one rooted, first in the callusing room and again after transplanting.

      - **Rooting varies widely, within and between species.** Several species outside the three traditionally used for rootstocks rooted as well as the standards. *V. riparia*, *V. rupestris*, and *V. californica* ranked among the top species for every rooting trait.
      - **Two distinct stages.** Rooting in the callusing room and rooting after transplant behave as genetically different stages; *V. arizonica* and *V. acerifolia*, for example, rooted well early but only moderately after transplanting.
      - **Home climate matters.** Vines originally collected from places with drier summers tended to root better and produce more root biomass.
      - **18 genomic regions** linked to rooting were found using 3.4 million DNA markers, pointing to genes involved in auxin-related cell growth, cell wall remodeling, and solute transport.
      - **Rooting can be predicted** from a vine's DNA or from light reflected by its leaves, with moderate accuracy, and combining both worked best. This could let breeders screen many more wild grapevines before testing them in a nursery.
    figure:
      image: images/projects/rootstock-rooting/collection-sites-map.jpg
      width: 1100
      height: 516
      alt: Two maps of the southwestern United States and northern Mexico showing collection sites of the wild grape accessions, colored by species, over annual precipitation (left) and annual mean temperature (right).
      caption: Where the wild grapevines in the study were originally collected, shown over annual precipitation (left) and temperature (right). Adapted from Sharma et al. (2026), Figure 3.
    links:
      - type: preprint
        text: Read the preprint
        link: https://doi.org/10.64898/2026.08.24.746882

funding:
  text: This project is supported by the **Agriculture and Food Research Initiative (AFRI)** Competitive Grants Program, Foundational and Applied Science Program, Plant Breeding for Agricultural Production, award no. **2026-67013-45985**, from the **U.S. Department of Agriculture, National Institute of Food and Agriculture** ([USDA NIFA](https://www.nifa.usda.gov/)).
  disclaimer: Any opinions, findings, conclusions, or recommendations expressed on this page are those of the authors and do not necessarily reflect the view of the U.S. Department of Agriculture.

contact:
  name: Luis Diaz-Garcia
  role: Project Director
  address: |
    Department of Viticulture & Enology · University of California, Davis
    One Shields Ave, Davis, CA 95616
  email: diazgarcia@ucdavis.edu
  note: Growers, nurseries, breeders, and researchers interested in the project are welcome to get in touch.
---

Nearly every vineyard in the U.S. is planted on rootstocks: the root system onto which a wine or table grape variety is grafted. Rootstocks protect vines from soil pests like phylloxera and from stresses such as drought, salinity, and toxic soils.

More than 90% of grafted vines worldwide sit on fewer than 10 rootstocks, and most of those come from just two wild species, *Vitis riparia* and *V. rupestris*. They became the standard because their cuttings root easily, which makes them cheap to propagate in nurseries. But they are sensitive to many of the stresses that climate change is making worse.

North America is home to more than 25 wild grape species, many of them naturally adapted to heat, drought, and difficult soils. The catch: many are thought to **root poorly from cuttings**, the main way nurseries propagate rootstocks. That trait, called **adventitious root formation (ARF)**, is a bottleneck that keeps this valuable diversity out of breeding programs.

> **The question we're asking:** what genes control a grapevine cutting's ability to form new roots? Knowing this will let breeders combine easy propagation with the stress tolerance found in wild species, faster than traditional breeding allows.
