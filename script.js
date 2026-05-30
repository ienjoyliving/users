const usersContainer = document.getElementById('users');

function setLoading() {
    if (usersContainer) {
        usersContainer.textContent = 'loading...';
    }
}

function setError() {
    if (usersContainer) {
        usersContainer.textContent = 'error loading users.';
    }
}

function renderUsers(users) {
    if (!usersContainer) return;
    usersContainer.innerHTML = '';

    users.forEach((user, index) => {
        const item = document.createElement('li');
        const title = document.createElement('h2');
        title.textContent = `${index + 1}. ${user.name}`;

        const email = document.createElement('p');
        email.textContent = `Email: ${user.email}`;

        const adress = document.createElement('p');
        adress.textContent = `Address: ${user.address?.street || ''}, ${user.address?.suite || ''}, ${user.address?.city || ''}, ${user.address?.zipcode || ''}`;

        const mapsLink = document.createElement('a');
        if (user.address?.geo?.lat && user.address?.geo?.lng) {
            const lat = parseFloat(user.address.geo.lat);
            const lng = parseFloat(user.address.geo.lng);
            mapsLink.href = `https://www.google.com/maps/search/${lat},${lng}`;
            mapsLink.textContent = 'View on Google Maps';
            mapsLink.target = '_blank';
            mapsLink.rel = 'noopener';
        } else {
            mapsLink.textContent = 'No coordinates';
            mapsLink.style.color = '#999';
        }

        item.append(title, email, adress, mapsLink);
        usersContainer.appendChild(item);
    });
}

async function fetchUsers() {
    setLoading();

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        renderUsers(users);
    } catch (error) {
        console.error('error loading users:', error);
        setError();
    }
}

fetchUsers();
