export function createApp(logo) {
    const container = document.createElement('div');
    const heading = document.createElement('h1');
    heading.textContent = 'Webpack Project Demo';
    const img = document.createElement('img');
    img.src = logo;

    container.appendChild(heading);
    container.appendChild(img);

    return container;
}
