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
            name: 'IndiMap',
            stack: 'JavaScript, Leaflet',
            description: 'Interactive map with highlighted areas and a date filter.',
            inline: {
                id: 1,
                html_url: 'https://indimap.org/',
                img: '/indimap.png',
                alt: 'IndiMap screen: map of northern South America with areas highlighted in green',
            },
        },
        {
            name: 'MyJList',
            description: 'Game catalog with new releases, trailers and recommendations.',
            alt: 'MyJList screen: game catalog with category icons and a row of game covers',
        },
        {
            name: 'MyIndividualManagement',
            description: 'Personal management workspace with custom boards.',
            alt: 'MyIndividualManagement screen: workspace with a sidebar and a board of slots',
        },
        {
            name: 'RockStarBand',
            description: 'Website for a rock band, with music, members and events.',
            alt: 'RockStarBand screen: dark band website with a drum kit and a show announcement',
        },
    ]

    async listMains(){
        return Promise.all(
            GitHubService.FEATURED.map(async ({ name, stack, description, alt, inline }) => {
                const repo = inline ?? (await this.localUserApi.get(`${name}.json`)).data;
                return {
                    id: repo.id,
                    name,
                    stack: stack ?? repo.language,
                    description,
                    img: repo.img,
                    alt: alt ?? inline?.alt ?? '',
                    liveUrl: repo.html_url,
                    sourceUrl: repo.svn_url,
                };
            })
        );
    }
}

export default new GitHubService();
