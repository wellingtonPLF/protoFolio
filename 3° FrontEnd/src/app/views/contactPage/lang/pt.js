export default {
    title: 'Contato',
    lead: 'Tem um projeto ou uma vaga em mente? Me conta',
    orWriteTo: ', ou escreva para',
    socialLabel: 'Redes sociais',
    artAlt: 'Ilustração de um desenvolvedor de moletom com capuz e óculos, sentado no chão programando no notebook, com uma xícara de café',
    quote: {
        lang: 'pt-BR',
        text: 'Você nunca vai entender como o mundo funciona, se não aprender as regras do jogo.',
        date: 'março de 2020',
    },
    form: {
        name: 'Nome completo',
        email: 'E-mail',
        message: 'Mensagem',
        send: 'Enviar mensagem',
    },
    status: {
        unavailable: 'O envio de mensagens ainda não está disponível. Fale comigo pelos links desta página.',
        opened: 'Seu app de e-mail deve abrir com a mensagem pronta para enviar.',
    },
    mailSubject: (name) => `Contato pelo portfólio: ${name}`,
};
