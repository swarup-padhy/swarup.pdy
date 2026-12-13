import { Fragment } from 'react';
import { AnimatePresence, m } from 'motion/react';
import type { ProjectItem } from '../../data/projects';
import { EASE_ENTER, EASE_PRECISION } from '../../utils/motion';
import { ExternalLink } from '../ui/ExternalLink';
import { UnfoldMoreIcon } from '../ui/Icons';

interface ProjectEntryProps {
  project: ProjectItem;
  isExpanded: boolean;
  onToggle: (id: string) => void;
}

export function ProjectEntry({
  project,
  isExpanded,
  onToggle,
}: ProjectEntryProps) {
  const detailsId = `${project.id}-details`;

  const cardSurfaceClass = isExpanded
    ? 'border-hairline bg-surface'
    : 'border-transparent bg-transparent hover:border-hairline';

  return (
    <m.article
      layout="position"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: EASE_PRECISION }}
      className={`border p-6 flex flex-col gap-5 transition-colors duration-[var(--duration-fast)] ease-standard ${cardSurfaceClass}`}
    >
      {/* Project Domain Row */}
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="type-card text-ink-primary">{project.title}</h3>
        <span className="type-mono-sm text-ink-muted">
          {project.environment}
        </span>
      </div>

      {/* Nested Deliverable Tree */}
      <div className="flex flex-col">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          onClick={() => onToggle(project.id)}
          className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer focus-visible:outline-offset-4"
        >
          <div className="flex flex-col gap-1">
            <span className="type-body font-medium text-ink-secondary">
              {project.deliverableTitle}
            </span>
            <span className="type-mono-sm text-ink-muted">
              {project.deliverableMeta.map((meta, index) => (
                <Fragment key={meta}>
                  {index > 0 && (
                    <span className="mx-1.5 text-ink-subtle" aria-hidden="true">
                      /
                    </span>
                  )}
                  {meta}
                </Fragment>
              ))}
            </span>
          </div>

          <m.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2, ease: EASE_PRECISION }}
            className="inline-flex items-center justify-center w-6 h-6 text-ink-muted group-hover:text-ink-primary transition-colors duration-[var(--duration-fast)] shrink-0"
            aria-hidden="true"
          >
            <UnfoldMoreIcon size={18} />
          </m.span>
        </button>

        {/* Vertical Tree Connector + Expandable Content */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <m.div
              id={detailsId}
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_ENTER }}
              className="overflow-hidden"
            >
              <div className="ml-1 pl-5 border-l border-hairline mt-5 flex flex-col gap-6">
                <ul className="flex flex-col gap-3 max-w-[var(--measure)] type-body text-ink-muted">
                  {project.highlights.map((segments, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <span
                        className="text-ink-subtle select-none mt-0.5"
                        aria-hidden="true"
                      >
                        •
                      </span>
                      <span>
                        {segments.map((segment, segIndex) =>
                          segment.strong ? (
                            <strong
                              key={segIndex}
                              className="font-medium text-ink-secondary"
                            >
                              {segment.text}
                            </strong>
                          ) : (
                            <Fragment key={segIndex}>{segment.text}</Fragment>
                          ),
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="type-mono-sm text-ink-muted">
                  {project.stack.map((tech, index) => (
                    <Fragment key={tech}>
                      {index > 0 && (
                        <span
                          className="mx-1.5 text-ink-subtle"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                      )}
                      {tech}
                    </Fragment>
                  ))}
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  {project.links.map((link) => (
                    <ExternalLink
                      key={link.label}
                      label={link.label}
                      href={link.href}
                      external={link.external}
                      emphasis={link.emphasis}
                    />
                  ))}
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.article>
  );
}
