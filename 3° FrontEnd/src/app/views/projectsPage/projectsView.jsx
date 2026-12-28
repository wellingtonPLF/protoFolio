import React from 'react';
import { useQuery } from 'react-query';
import gitHubService from '../../shared/service/GitHubService';

const ProjectCard = ({ project }) => (
    <article className="card">
        <img className="card__img" src={project.img} alt={project.alt} loading="lazy" />
        <div className="card__body">
            <h2>{project.name}</h2>
            <span className="card__stack">{project.stack}</span>
            <p>{project.description}</p>
            <div className="card__links">
                {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}>
                        {project.option? "WebSite": "Live demo"}
                    </a>
                )}
                {project.sourceUrl && (
                    <a href={project.sourceUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} source code`}>Source code</a>
                )}
            </div>
        </div>
    </article>
);

const ProjectsView = () => {
    const { data: projects, isLoading, isError } = useQuery('projects', () => gitHubService.listMains());

    return (
        <div className="projects">
            <h1 className="title">Latest work</h1>
            {isLoading && <p className="projects__status">Loading projects…</p>}
            {isError && <p className="projects__status">Projects could not be loaded right now.</p>}
            {projects && (
                <div className="projects__grid">
                    {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
                </div>
            )}
        </div>
    );
};

export default ProjectsView;
