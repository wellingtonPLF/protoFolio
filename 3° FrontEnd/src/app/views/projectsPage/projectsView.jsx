import React from 'react';
import { useQuery } from 'react-query';
import gitHubService from '../../shared/service/GitHubService';
import { useLanguage } from '../../../language';

const ProjectCard = ({ project, tx }) => {
    const info = tx.items[project.key] ?? {};

    return (
    <article className="card">
        {project.liveUrl ? (
            // Same destination as the "Live demo" link; kept out of the tab order
            // so keyboard and screen reader users don't meet the link twice.
            <a className="card__img-link" href={project.liveUrl} target="_blank" rel="noreferrer" tabIndex={-1}>
                <img className="card__img" src={project.img} alt={info.alt ?? ''} loading="lazy" />
            </a>
        ) : (
            <img className="card__img" src={project.img} alt={info.alt ?? ''} loading="lazy" />
        )}
        <div className="card__body">
            <h2>{project.name}</h2>
            <span className="card__stack">{project.stack}</span>
            <p>{info.description}</p>
            <div className="card__links">
                {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={tx.liveDemoLabel(project.name)}>
                        {project.option ? tx.website : tx.liveDemo}
                    </a>
                )}
                {project.sourceUrl && (
                    <a href={project.sourceUrl} target="_blank" rel="noreferrer" aria-label={tx.sourceCodeLabel(project.name)}>{tx.sourceCode}</a>
                )}
            </div>
        </div>
    </article>
    );
};

const ProjectsView = () => {
    const { t } = useLanguage();
    const tx = t.projects;
    const { data: projects, isLoading, isError } = useQuery('projects', () => gitHubService.listMains());

    return (
        <div className="projects">
            <h1 className="title">{tx.title}</h1>
            {isLoading && <p className="projects__status">{tx.loading}</p>}
            {isError && <p className="projects__status">{tx.error}</p>}
            {projects && (
                <div className="projects__grid">
                    {projects.map((project) => <ProjectCard key={project.id} project={project} tx={tx} />)}
                </div>
            )}
        </div>
    );
};

export default ProjectsView;
