import axios from "axios";

class GitHubService {
    localUserApi = axios.create({ baseURL: 'projetos.json' })
    constructor() {
        this.repoApi = axios.create({ baseURL: import.meta.env.VITE_GITHUB_API_REPO_URL })

        this.localUserApi = axios.create({ baseURL: '/' })
        this.localRepo = axios.create({ baseURL: '/projetos.json' })
    }

    async listAll(){
        try {
            const { data } = await this.repoApi.get();
            return data;
        }
        catch(e){
            const { data } = await this.localRepo.get();
            return data;
        }
    }

    // Featured projects, in display order. `stack` and `description`
    // override what the repository JSON says.
    static FEATURED = [
        {
            name: 'MyJList',
            title:'MyJList',
            description: 'Game catalog with new releases, trailers and recommendations.',
            alt: 'MyJList screen: game catalog with category icons and a row of game covers',
        },
        {
            name: 'RockStarBand',
            title:'RockStarBand',
            description: 'Website for a rock band, with music, members and events.',
            alt: 'RockStarBand screen: dark band website with a drum kit and a show announcement',
        },
        {
            name: 'Meu Território',
            title:'Meu Território',
            stack: 'React TSX, Leaflet',
            description: 'Monitoring, recording, and territorial governance technology for the "Meu Pé de Árvore" (My Tree) ecosystem.',
            inline: {
                id: 1,
                html_url: 'https://meuterritorio.com.br/',
                img: '/dashboard_mt.jpg',
                option: true,
                alt: 'Meu Território screen: map of northern South America with areas highlighted',
            },
        },
        {
            name: 'MyIndividualManagement',
            title:'MyM',
            description: 'Personal management workspace with custom boards.',
            alt: 'MyIndividualManagement screen: workspace with a sidebar and a board of slots',
        },
    ]

    async listMains(){
        return Promise.all(
            GitHubService.FEATURED.map(async ({ name, title, stack, description, alt, inline }) => {
                const repo = inline ?? (await this.localUserApi.get(`${name}.json`)).data;
                return {
                    id: repo.id,
                    name: title,
                    stack: stack ?? repo.language,
                    description,
                    img: repo.img,
                    alt: alt ?? inline?.alt ?? '',
                    option: inline?.option ?? false,
                    liveUrl: repo.html_url,
                    sourceUrl: repo.svn_url,
                };
            })
        );
    }
}

export default new GitHubService();
