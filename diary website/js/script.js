// For add.html - save entry
const form = document.getElementById('entryForm');
if(form) {
    form.addEventListener('submit', function(e){
        e.preventDefault();

        const title = document.getElementById('title').value;
        const content = document.getElementById('content').value;
        const date = new Date().toLocaleString();

        // Get existing entries
        let entries = JSON.parse(localStorage.getItem('diaryEntries')) || [];

        // Add new entry
        entries.push({title, content, date});

        // Save back to localStorage
        localStorage.setItem('diaryEntries', JSON.stringify(entries));

        alert('Entry saved!');
        form.reset();
    });
}

// For index.html - display entries
const entriesDiv = document.getElementById('entries');
if(entriesDiv) {
    let entries = JSON.parse(localStorage.getItem('diaryEntries')) || [];
    entries.reverse(); // newest first

    if(entries.length === 0){
        entriesDiv.innerHTML = '<p>No diary entries yet.</p>';
    } else {
        entries.forEach(entry => {
            const div = document.createElement('div');
            div.className = 'entry';
            div.innerHTML = `
                <h2>${entry.title}</h2>
                <p>${entry.content}</p>
                <small>${entry.date}</small>
            `;
            entriesDiv.appendChild(div);
        });
    }
}
