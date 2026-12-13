import { useMemo, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterId,
} from '../../data/projects';
import { EASE_PRECISION, SPRING_CRISP } from '../../utils/motion';
import { GridSection } from '../layout/GridSection';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectEntry } from './ProjectEntry';

function getInitialExpandedIds(): Set<string> {
  return new Set(
    PROJECTS.filter((project) => project.defaultExpanded).map(
      (project) => project.id,
    ),
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('all');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    getInitialExpandedIds,
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const handleFilterChange = (nextFilter: ProjectFilterId) => {
    setActiveFilter(nextFilter);

    const matching =
      nextFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === nextFilter);

    const firstVisible = matching[0];
    if (firstVisible) {
      setExpandedIds((prev) => {
        if (prev.has(firstVisible.id)) return prev;
        const next = new Set(prev);
        next.add(firstVisible.id);
        return next;
      });
    }
  };

  const handleToggleProject = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const filterTabs = (
    <div
      className="flex flex-wrap items-center gap-5 md:gap-6"
      role="group"
      aria-label="Filter projects by discipline"
    >
      {PROJECT_FILTERS.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => handleFilterChange(filter.id)}
            className={`relative type-label py-1 cursor-pointer transition-colors duration-[var(--duration-fast)] ease-standard ${
              isActive
                ? 'text-ink-primary'
                : 'text-ink-muted hover:text-ink-primary'
            }`}
          >
            {filter.label}
            {isActive && (
              <m.span
                layoutId="project-filter-indicator"
                transition={SPRING_CRISP}
                className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-ink-primary"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <GridSection
      id="projects"
      ariaLabel="Selected QA projects and case studies"
      className="scroll-mt-14"
    >
      <SectionHeader
        title="Projects & Case Studies"
        count={filteredProjects.length}
        actions={filterTabs}
        stackOnMobile
      />

      <div className="p-6 md:p-8 flex flex-col gap-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectEntry
                key={project.id}
                project={project}
                isExpanded={expandedIds.has(project.id)}
                onToggle={handleToggleProject}
              />
            ))
          ) : (
            <m.div
              key="empty-state"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRECISION }}
              className="border border-hairline bg-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <p className="type-body text-ink-muted">
                No matching projects found. Clear filters to view all{' '}
                {PROJECTS.length} entries.
              </p>
              <button
                type="button"
                onClick={() => handleFilterChange('all')}
                className="type-label text-ink-primary underline underline-offset-4 cursor-pointer self-start sm:self-auto"
              >
                Show All Projects
              </button>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </GridSection>
  );
}
