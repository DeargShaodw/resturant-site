async function loadMenu() {
    const loading = document.querySelector('#menu-loading');
    const error = document.querySelector('#menu-error');
    const grid = document.querySelector('#menu-grid');

    try {
        const response = await fetch('../menu.json');
        const items = await response.json();

        loading.style.display = 'none';

        const categories = [...new Set(items.map(item => item.category))];

        categories.forEach(category => {
            const section = document.createElement('div');
            section.classList.add('menu-category');

            const heading = document.createElement('h2');
            heading.textContent = category;
            section.appendChild(heading);

            const categoryItems = items.filter(item => item.category === category);

            categoryItems.forEach(item => {
                const card = document.createElement('div');
                card.classList.add('menu-item');
                card.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                    <div class="menu-item-header">
                        <h3>${item.name}</h3>
                        <span class="menu-item-price">$${item.price}</span>
                    </div>
                    <p>${item.description}</p>
                `;
                section.appendChild(card);
            });

            grid.appendChild(section);
        });

    } catch(err) {
        loading.style.display = 'none';
        error.style.display = 'block';
    }
}

loadMenu();