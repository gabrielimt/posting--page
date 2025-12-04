const form = document.getElementById('form-post');
const tituloInput = document.getElementById('titulo-post');
const conteudoInput = document.getElementById('conteudo-post');
const feedContainer = document.querySelector('.container-feed'); 

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = {
        title: tituloInput.value,
        body: conteudoInput.value,
        userId: 1
    };

    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then((response) => response.json())
    .then((json) => {
        const novoPost = document.createElement('article');
        novoPost.classList.add('post-card');

        novoPost.innerHTML = `
            <h3>${json.title}</h3>
            <p>${json.body}</p>
        `;

        const tituloFeed = feedContainer.querySelector('h2');
        tituloFeed.after(novoPost);

        tituloInput.value = '';
        conteudoInput.value = '';
        
        console.log('Post adicionado ao feed!');
    })
    .catch((error) => {
        console.error('Erro:', error);
    });
});