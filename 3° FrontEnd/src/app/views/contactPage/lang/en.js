export default {
    title: 'Contact',
    lead: 'Have a project or a job in mind? Tell me about it',
    orWriteTo: ', or write to',
    socialLabel: 'Social links',
    artAlt: 'Illustration of a developer in a hooded sweatshirt and glasses, sitting on the floor and coding on a laptop, with a cup of coffee',
    quote: {
        lang: 'en',
        text: "You will never understand how the world works if you don't learn the rules of the game.",
        date: 'March 2020',
    },
    form: {
        name: 'Full name',
        email: 'Email address',
        message: 'Message',
        send: 'Send message',
    },
    status: {
        unavailable: 'Sending messages is not available yet. Please reach me through the links on this page.',
        opened: 'Your email app should open with the message ready to send.',
    },
    mailSubject: (name) => `Portfolio contact from ${name}`,
};
