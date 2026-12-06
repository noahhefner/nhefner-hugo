<!--
Sync Impact Report
Version change: (unratified template) → 1.0.0
Modified principles: N/A (initial ratification; template placeholders replaced)
Added sections:
  - Core Principles (I–V)
  - Documentation Standards
  - Development Workflow & Quality Gates
  - Governance
Removed sections: N/A
Follow-up TODOs: none
-->

# nhefner-hugo Constitution

## Core Principles

### I. Readability First (NON-NEGOTIABLE)

Code is read far more often than it is written; every change MUST optimize for the next reader.

- Code MUST be self-explanatory to a competent contributor without verbal explanation.
- Functions MUST have a single, nameable purpose and MUST stay small enough to read in one
  screen where practical.
- Nesting MUST be minimized; guard clauses and early returns are REQUIRED over deep
  conditional pyramids.
- Magic values, implicit side effects, and hidden global state MUST be eliminated or made
  explicit and documented.
- Cleverness that trades clarity for brevity MUST be rejected unless the gain is measurable and
  justified in a comment.

Rationale: Readable code is cheaper to review, safer to change, and less likely to harbor
defects. Clarity outranks brevity whenever the two conflict.

### II. Intentional Naming and Self-Documenting Code

Names are the primary documentation of the system.

- Identifiers MUST describe intent, domain meaning, and units; abbreviations are allowed only when
  they are universally recognized within the project.
- Names MUST be consistent across the codebase for the same concept and MUST NOT be reused for
  different concepts.
- Inline comments MUST explain *why*, not *what*; if code needs a *what* comment, the code MUST be
  refactored to be self-evident instead.
- Dead code, commented-out code, and misleading names MUST NOT be committed.
- Public interfaces MUST expose intent through their signatures rather than requiring callers to
  read the implementation.

Rationale: Good names remove the need for most comments and make behavior predictable on first
read, reducing onboarding time and review friction.

### III. Documentation as a Deliverable (NON-NEGOTIABLE)

Documentation is a required artifact of every change, not an optional afterthought.

- Every feature, configuration option, and public interface MUST be documented at the moment it is
  introduced or changed, in the same change set as the code.
- Each public module, function, and type MUST carry a doc comment stating its purpose, inputs,
  outputs, and noteworthy failure modes.
- The top-level README MUST let a new contributor install, run, and verify the project without
  reading source code.
- Non-obvious architectural or trade-off decisions MUST be recorded as short decision records.
- Documentation that is outdated, contradictory, or describes behavior the code no longer has MUST
  be corrected or removed in the same change that invalidates it.
- User-visible changes MUST be reflected in the project changelog or release notes.

Rationale: Undocumented behavior effectively does not exist for teammates and future maintainers.
Treating docs as a deliverable keeps them accurate and prevents drift.

### IV. Consistent Structure and Simplicity

Predictable structure and deliberate simplicity keep a codebase legible as it grows.

- New code MUST follow the established project layout, naming conventions, and file organization;
  deviations MUST be justified in review.
- Formatting and linting MUST be automated and enforced; contributors MUST NOT hand-format code.
- Each module MUST have one clear responsibility and MUST NOT depend on unrelated modules.
- Features MUST be built at the smallest scope that satisfies the requirement (YAGNI); speculative
  abstraction and unused configuration MUST be avoided.
- Duplication MUST be removed when it obscures intent, but premature abstraction MUST NOT be
  introduced solely to avoid a second occurrence.
- Dependencies MUST be justified by clear value and documented so their purpose is discoverable.

Rationale: Consistency lets readers apply prior knowledge across the codebase, and simplicity keeps
the surface area small enough to understand and maintain.

### V. Verifiable Clarity and Review

Readability and documentation are testable standards and MUST be enforced, not merely encouraged.

- Every pull request MUST pass an explicit readability and documentation review before merge.
- Automated formatting and linting MUST run in continuous integration and MUST block merges on
  failure.
- Documentation examples MUST be correct and, where feasible, verified by tests or executed in
  continuous integration.
- Reviewers MUST reject changes that reduce clarity or leave documentation stale; approval is a
  statement that the change meets this constitution.
- Complexity that cannot be justified against these principles MUST be simplified or explicitly
  documented and approved by a maintainer.

Rationale: Standards that are not checked decay. Making clarity and documentation review gates
keeps the bar objective and consistent across contributors.

## Documentation Standards

- Documentation MUST live close to the code it describes; module-level documentation belongs with
  the module, and project-wide guidance belongs in the README or `docs/` directory.
- Content, configuration, and user-facing copy MUST be documented alongside the templates and
  settings that produce it.
- Docs MUST be written for the target reader: contributor docs assume engineering context, while
  user docs MUST avoid unexplained internal jargon.
- Examples MUST be minimal, runnable, and current; a broken example is treated as a defect.
- Documentation-debt fixes are legitimate work items and SHOULD be tracked alongside feature work.

## Development Workflow & Quality Gates

- The workflow is: specify the change → write or update documentation and tests → implement →
  review against this constitution → merge.
- Formatting and linting MUST be automated in pre-commit hooks and continuous integration; no
  manual style guidance substitutes for tooling.
- Code review MUST verify readability, naming, documentation accuracy, and simplicity before
  approval.
- New or changed public behavior MUST ship with documentation and a changelog entry in the same
  change set.
- Refactors that improve readability without changing behavior are encouraged and MUST be separated
  from behavioral changes to keep reviews focused.

## Governance

- This constitution supersedes conflicting informal practices. When guidance conflicts, the
  constitution wins, and the conflicting guidance MUST be updated.
- Amendments require a documented proposal, review by at least one maintainer, and an updated
  version line and Sync Impact Report within this file.
- Versioning follows semantic versioning: MAJOR for backward-incompatible governance or principle
  removals/redefinitions, MINOR for added principles or materially expanded guidance, and PATCH for
  clarifications and non-semantic refinements.
- Every change MUST verify compliance with these principles; reviewers and authors are jointly
  accountable for upholding them.
- Deviations from any MUST requirement MUST be recorded, justified, and explicitly approved by a
  maintainer before merge.
- Compliance MUST be reviewed at each amendment and at least once per release cycle; found gaps MUST
  be corrected promptly.

**Version**: 1.0.0 | **Ratified**: 2026-12-06 | **Last Amended**: 2026-12-06
