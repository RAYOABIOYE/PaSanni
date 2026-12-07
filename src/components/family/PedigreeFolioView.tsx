import React from "react";
import { GenealogyBranch, MaternalHouse } from "@/lib/genealogy";
import PortraitFrame from "./PortraitFrame";
import { ArrowRightIcon } from "./FamilyIcons";

interface PedigreeFolioViewProps {
  houses: MaternalHouse[];
  activeQuery: string;
  onOpenBranch: (branch: GenealogyBranch) => void;
  onResetFilters: () => void;
}

function highlightInline(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="ft-mark">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function PedigreeFolioView({
  houses,
  activeQuery,
  onOpenBranch,
  onResetFilters,
}: PedigreeFolioViewProps) {
  const totalVisibleBranches = houses.reduce(
    (sum, h) => sum + h.branches.length,
    0
  );

  if (totalVisibleBranches === 0) {
    return (
      <section className="ft-folio-shell" aria-label="Pedigree Folio">
        <div className="ft-folio-container">
          <div className="ft-empty-folio">
            <h2>No documented branch matches &ldquo;{activeQuery}&rdquo;</h2>
            <p>
              Try searching by a first name, surname, or reset the house filter
              to browse all sixteen primary branches.
            </p>
            <button
              type="button"
              className="ft-btn-navy"
              onClick={onResetFilters}
            >
              Reset Search &amp; Show All Houses
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="ft-folio-shell" aria-label="Maternal Houses and Primary Branches">
      <div className="ft-folio-container">
        {houses.map((house) => {
          if (house.branches.length === 0) return null;

          return (
            <div key={house.id} className="ft-house-chapter">
              {/* Architectural House Chapter Masthead */}
              <header className="ft-house-header">
                <div className="ft-house-header-left">
                  <div className="ft-house-seal" aria-hidden="true">
                    {house.roman}
                  </div>
                  <PortraitFrame
                    name={house.displayName}
                    image={house.image}
                    portraitKind={house.portraitKind}
                    monogram={house.monogram}
                    size="xs"
                    theme="light"
                  />
                  <div className="ft-house-header-titles">
                    <h2 className="ft-house-title">
                      House of {house.displayName}
                      {house.epithet && (
                        <span className="ft-house-title-epithet">
                          {" "}
                          &mdash; {house.epithet}
                        </span>
                      )}
                    </h2>
                    <p className="ft-house-subtitle">
                      {house.role} &middot; {house.branchRangeLabel}
                    </p>
                  </div>
                </div>

                <div className="ft-house-header-metrics">
                  <span>
                    <strong>{house.branches.length}</strong>{" "}
                    {house.branches.length === 1 ? "branch" : "branches"}
                  </span>
                  <span className="ft-dot-sep" aria-hidden="true" />
                  <span>
                    <strong>{house.totalDescendants}</strong> documented members
                  </span>
                </div>
              </header>

              {/* Architectural Brass Spine + Primary Branch Folio Plates */}
              <div className="ft-house-spine-wrap">
                <div className="ft-branches-grid">
                  {house.branches.map((branch) => {
                    const previewHeads = branch.subBranches.slice(0, 3);
                    const remainingHeads =
                      branch.subBranches.length - previewHeads.length;

                    return (
                      <article key={branch.id} className="ft-branch-plate">
                        <button
                          type="button"
                          className="ft-branch-plate-trigger"
                          onClick={() => onOpenBranch(branch)}
                          aria-label={`Inspect ${branch.displayName} lineage, ${branch.subBranches.length} sub-branches, ${branch.totalDescendants} descendants`}
                        >
                          <div className="ft-plate-top">
                            <span className="ft-plate-ordinal">
                              {branch.paddedOrder}
                            </span>
                            <span className="ft-plate-count">
                              {branch.subBranches.length}{" "}
                              {branch.subBranches.length === 1
                                ? "sub-branch"
                                : "sub-branches"}{" "}
                              &middot; {branch.totalDescendants}
                            </span>
                          </div>

                          <div className="ft-plate-identity">
                            <PortraitFrame
                              name={branch.displayName}
                              image={branch.image}
                              portraitKind={branch.portraitKind}
                              monogram={branch.monogram}
                              size="md"
                              theme="light"
                            />
                            <div className="ft-plate-names">
                              <h3 className="ft-plate-name">
                                {highlightInline(branch.displayName, activeQuery)}
                              </h3>
                              {branch.epithet && (
                                <span className="ft-plate-epithet">
                                  {branch.epithet}
                                </span>
                              )}
                              <span className="ft-plate-role">{branch.role}</span>
                            </div>
                          </div>

                          {/* Real Genealogical Preview of Gen 3 Secondary Heads */}
                          <div className="ft-plate-preview">
                            <ul className="ft-plate-heads-list">
                              {previewHeads.map((sub) => (
                                <li key={sub.index} className="ft-plate-head-item">
                                  <span className="ft-plate-head-roman">
                                    {sub.roman}.
                                  </span>
                                  <span className="ft-plate-head-name">
                                    {highlightInline(sub.displayName, activeQuery)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                            {remainingHeads > 0 && (
                              <span className="ft-plate-more">
                                +{remainingHeads} more{" "}
                                {remainingHeads === 1
                                  ? "secondary head"
                                  : "secondary heads"}
                              </span>
                            )}
                          </div>

                          <div className="ft-plate-footer">
                            <span className="ft-plate-cta">
                              <span>Inspect Lineage</span>
                              <ArrowRightIcon size={15} className="ft-plate-arrow" />
                            </span>
                          </div>
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
