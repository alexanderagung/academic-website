---
title: "Research"
aliases: ["/research/fnpp/", "/research/machine-learning/", "/research/metaheuristic/", "/research/microreactor/", "/research/safety-evaluation-of-lwr-with-atf/", "/research/small-modular-reduced-moderation-lwr/"]
---

The research is organised into thematic strands that support one another rather than isolated projects. Computational methods developed for one reactor concept are re-tested and extended on the next.

## Areas of expertise

- Reactor physics and neutronics
- Computational thermal-hydraulics
- Multiphysics coupling and deterministic safety analysis
- Uncertainty quantification and sensitivity analysis (UQ/SA), surrogate modelling
- Advanced reactor design: floating NPPs, SMRs, microreactors, space reactors, MSR, HTR, fluidized and fixed bed reactors
- In-core fuel management and optimisation
- Accident tolerant fuel (ATF) and thorium fuel cycles
- Neutron instrumentation and research reactors
- Nuclear regulation, safety and security

## Research strands

### Gama-Float floating nuclear reactor (2016 – present)

The longest-running and most integrated strand. It began with a safety and security study of floating nuclear power plants for BAPETEN (2016) and has developed into an independent conceptual design of a 150 MWth core. The work covers fuel assembly and core design; optimisation of gadolinia burnable-poison placement and content using genetic algorithms; subchannel and MDNBR analysis under loss-of-flow accidents; the effect of sea-state conditions on thermal-hydraulic parameters; a thorium layer to extend burnup; and the propagation of uncertainty from the fuel assembly to core safety parameters.

Gama-Float can be deployed in two variants: **on board a ship** moored at the shore, and **on a spar platform** (an offshore platform).

{{< gambar src="/images/site/gama-float-varian.jpg" alt="Cutaway illustration of the two Gama-Float variants: the reactor inside a ship (left) and in the lower section of a spar platform held by mooring lines (right)" >}}The two Gama-Float variants: on board a ship moored at the shore (left) and on a spar platform, i.e. an offshore platform (right). AI-generated illustration.{{< /gambar >}}

Funding: PDUPT and Fundamental Research grants (Ministry of Education, Culture, Research and Technology) and internal UGM grants.

{{< details summary="The GAMA reactor family (2019 – present)" >}}

Joint development of very-small-power reactor concepts for specialised uses: the GAMA microreactor, the GAMA aqueous homogeneous reactor (GAMA-AHR) for radioisotope production, the GAMA molten salt reactor (GAMA-MSR), the GAMA-SHP for outer-space application, and the Indonesia Micro Reactor (IMR-13). Contributions include neutronic characterisation, burnup analysis, dynamic modelling and system simulation, published in *Nuclear Engineering and Design*, *Annals of Nuclear Energy* and *Heliyon*.

{{< /details >}}

{{< details summary="Accident tolerant fuel and thorium fuel cycles (2016 – present)" >}}

Safety analysis of an ATF-fuelled PWR under loss-of-coolant conditions, U₃Si₂-FeCrAl neutronic parameters in the KLT-40S core, a thorium-fuelled reduced-moderation BWR, and multiphysics studies of thorium-bearing ATF for floating reactors. Part of this work was done with the group of Prof. Deokjung Lee (UNIST, Republic of Korea).

{{< /details >}}

{{< details summary="In-core fuel management optimisation (2008 – present)" >}}

Loading-pattern and burnable-poison optimisation, from genetic algorithms and simulated annealing coupled to SRAC/COREBN, through quantum-inspired evolutionary algorithms and polar bear optimisation (BEAVRS-based core), to NSGA-II coupled with OpenMC for a hydride microreactor.

{{< /details >}}

{{< details summary="Multiphysics coupling, UQ/SA and surrogate modelling (2009 – present)" >}}

The methodological strand behind all the others. It started with uncertainty and sensitivity analysis of a coupled PWR core model at Chalmers, continued with coupled PARCS/RELAP5 models of Ringhals-3 and Forsmark-2, and now targets uncertainty propagation and surrogate models for Gama-Float core design. Codes: OpenMC, SCALE/POLARIS, MCNPX, Serpent, PARCS, RELAP5-3D, SUBCHANFLOW.

{{< /details >}}

{{< details summary="Deterministic safety analysis of commercial NPPs (2009 – 2014)" >}}

Independent safety analyses of Ringhals-3, Ringhals-4 and Forsmark-2 at uprated power, funded by the Swedish Radiation Safety Authority (SSM). Includes validation against load-rejection tests and measured TIP data, and an investigation of xenon oscillation at Ringhals-3 with Ringhals AB.

{{< /details >}}

{{< details summary="Neutron instrumentation and the Kartini Reactor (2018 – present)" >}}

Fission chamber calibration for ex-core flux measurement, radial and axial flux mapping with self-powered neutron detectors, an ESP32-based flux monitoring system, MCNPX model validation, and natural-circulation experiments in the Kartini Reactor core.

{{< /details >}}

{{< details summary="Regulatory support, nuclear security and decommissioning (2015 – present)" >}}

Technical support to BAPETEN on SSC classification, core design regulations, procurement and commissioning of SSCs, detailed design documents, and safety analysis reports for non-commercial power reactors. Since 2024, participation in IAEA CRP T24009 on activity inventories of the Bandung TRIGA 2000 reactor for decommissioning planning.

{{< /details >}}

## Computational tools

| Area | Codes and methods |
|---|---|
| Monte Carlo | MCNP, MCNPX, Serpent, OpenMC, MCS |
| Deterministic / lattice | SCALE (POLARIS, TRITON, KENO), SRAC, CASMO, DORT, EVENT, NJOY |
| Core simulators | SIMULATE, PARCS, COREBN |
| System and subchannel TH | RELAP5-3D, TRACE, SUBCHANFLOW, EUREKA |
| CFD and multiphysics | ANSYS Fluent, OpenFOAM, FLUIDITY; Serpent/OpenFOAM and PARCS/RELAP5 coupling |
| Optimisation and data science | GA, SA, PSO, quantum-inspired EA, NSGA-II, polar bear optimisation; surrogate models; Python |

## Selected grants and projects

{{< details summary="Selected grants (2015 – 2026)" >}}

| Year | Project | Role · Funder |
|---|---|---|
| 2026 | Quantification of Uncertainty Propagation from Fuel Assembly to Core Safety Parameters in the Gama-Float Reactor | PI · UGM |
| 2025 | Conceptual Design of a Floating Reactor Core Based on Accident Tolerant Fuel for Remote Areas of Indonesia | PI · Fundamental Research, Ministry |
| 2025 | Burn-Up Analysis of Gama-Float Fuel with a Thorium Layer | PI · UGM |
| 2025 | SMR Technology Selection: A Multi-Criteria Decision Model — A Case Study in Indonesia | Researcher · PT PLN |
| 2025 | Decommissioning of the Bandung TRIGA 2000 Research Reactor | Researcher · UGM – BRIN |
| 2024 | Multiphysics Study of ATF with Thorium Addition for Floating Reactor Safety | PI · Fundamental Research, Ministry |
| 2024 | Bandung TRIGA 2000 Activity Inventories for Decommissioning Planning (IAEA CRP T24009) | Team researcher · BRIN – IAEA |
| 2023 | Fission Chamber Calibration for Ex-Core Flux Measurement and SPND Flux Mapping, Kartini Reactor (2 projects) | PI · Master's Thesis Research Grant (PTM), Ministry |
| 2022–2024 | Development of a Floating Nuclear Power Plant for Remote Areas | PI · PDUPT, Ministry |
| 2022 | High-Level Safety Assessment of the TMSR 500 Safety Design | Team researcher · ThorCon Power Indonesia |
| 2022 | Study on Low-Power Nuclear Power Plants for Indonesia | Team researcher · PT PLN |
| 2021 | Neutronics, Thermal-Hydraulics and Desalination Study for the SMART 100 MWe SMR | Team researcher · LPDP – BRIN |
| 2016 | Safety Analysis of a PWR with Accident Tolerant Fuel under LOCA | PI · UGM |

{{< /details >}}

{{< details summary="Earlier projects (2001 – 2014)" >}}

| Year | Project | Role · Funder |
|---|---|---|
| 2013–2014 | Deterministic Safety Analysis of Forsmark-2 at Uprated Power | Researcher · Chalmers – SSM |
| 2012 | Investigation on Xenon Oscillation at Ringhals-3 | Researcher · Chalmers – Ringhals AB |
| 2009–2012 | Deterministic Safety Analysis of Ringhals-3 and -4 at Uprated Power | Researcher · Chalmers – SSM |
| 2006–2009 | Fixed Bed Nuclear Reactor (IAEA CRP on Small Reactors Without On-site Refuelling) | PI · UGM – UFRGS Brazil |
| 2001–2005 | Innovative Design of Nuclear Reactors: Fluidized Bed Nuclear Reactor | Research assistant · TU Delft |

{{< /details >}}

The complete record comprises 78 research, development and assessment activities since 1996.
