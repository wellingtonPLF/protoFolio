export default {
    title: 'Latest work',
    loading: 'Loading projects…',
    error: 'Projects could not be loaded right now.',
    liveDemo: 'Live demo',
    website: 'Website',
    sourceCode: 'Source code',
    liveDemoLabel: (name) => `${name} live demo`,
    sourceCodeLabel: (name) => `${name} source code`,
    // Keyed by the project `name` in GitHubService.FEATURED.
    items: {
        MyJList: {
            description: 'Game catalog with new releases, trailers and recommendations.',
            alt: 'MyJList screen: game catalog with category icons and a row of game covers',
        },
        RockStarBand: {
            description: 'Website for a rock band, with music, members and events.',
            alt: 'RockStarBand screen: dark band website with a drum kit and a show announcement',
        },
        'Meu Território': {
            description: 'Monitoring, recording and territorial governance technology for the "Meu Pé de Árvore" (My Tree) ecosystem.',
            alt: 'Meu Território screen: map of northern South America with areas highlighted',
        },
        MyIndividualManagement: {
            description: 'Personal management workspace with custom boards.',
            alt: 'MyIndividualManagement screen: workspace with a sidebar and a board of slots',
        },
    },
};
