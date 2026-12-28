import axios from "axios";

class GitHubService {
    localUserApi = axios.create({ baseURL: '/data/projects/projetos.json' })
    constructor() {
        this.repoApi = axios.create({ baseURL: import.meta.env.VITE_GITHUB_API_REPO_URL })

        this.localUserApi = axios.create({ baseURL: '/data/projects/' })
        this.localRepo = axios.create({ baseURL: '/data/projects/projetos.json' })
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

    // Featured projects, in display order. `stack` overrides the repository
    // language. Descriptions and image alt texts are translated in
    // views/projectsPage/lang, keyed by `name`.
    static FEATURED = [
        {
            name: 'MyJList',
            title:'MyJList',
        },
        {
            name: 'RockStarBand',
            title:'RockStarBand',
        },
        {
            name: 'Meu Território',
            title:'Meu Território',
            stack: 'React TSX, Leaflet',
            inline: {
                id: 1,
                html_url: 'https://meuterritorio.com.br/',
                img: '/images/projects/dashboard_mt.jpg',
                option: true,
            },
        },
        {
            name: 'MyIndividualManagement',
            title:'MyM',
        },
    ]

    async listMains(){
        return Promise.all(
            GitHubService.FEATURED.map(async ({ name, title, stack, inline }) => {
                const repo = inline ?? (await this.localUserApi.get(`${name}.json`)).data;
                return {
                    id: repo.id,
                    key: name,
                    name: title,
                    stack: stack ?? repo.language,
                    img: repo.img,
                    option: inline?.option ?? false,
                    liveUrl: repo.html_url,
                    sourceUrl: repo.svn_url,
                };
            })
        );
    }
}

export default new GitHubService();
