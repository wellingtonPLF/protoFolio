export default {
    title: 'Trabalhos recentes',
    loading: 'Carregando projetos…',
    error: 'Não foi possível carregar os projetos agora.',
    liveDemo: 'Ver demo',
    website: 'Site',
    sourceCode: 'Código-fonte',
    liveDemoLabel: (name) => `Demo do ${name}`,
    sourceCodeLabel: (name) => `Código-fonte do ${name}`,
    // Chaves = `name` do projeto em GitHubService.FEATURED.
    items: {
        MyJList: {
            description: 'Catálogo de games com lançamentos, trailers e recomendações.',
            alt: 'Tela do MyJList: catálogo de games com ícones de categorias e uma fileira de capas',
        },
        RockStarBand: {
            description: 'Site de uma banda de rock, com músicas, integrantes e eventos.',
            alt: 'Tela do RockStarBand: site escuro de banda com uma bateria e o anúncio de um show',
        },
        'Meu Território': {
            description: 'Tecnologia de monitoramento, registro e governança territorial do ecossistema "Meu Pé de Árvore".',
            alt: 'Tela do Meu Território: mapa do norte da América do Sul com áreas destacadas',
        },
        MyIndividualManagement: {
            description: 'Espaço de gestão pessoal com quadros personalizáveis.',
            alt: 'Tela do MyIndividualManagement: área de trabalho com barra lateral e um quadro de espaços',
        },
    },
};
