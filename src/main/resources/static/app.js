let currentMethod = 'GET';
let currentPath = '/api/quotes/random';
let activeTab = 'curl';

// DOM elements
const methodPathEl = document.getElementById('terminal-method-path');
const statusEl = document.getElementById('terminal-status');
const outputEl = document.getElementById('terminal-output');
const postFormCard = document.getElementById('post-form-card');
const quoteForm = document.getElementById('quote-form');
const snippetCodeEl = document.getElementById('snippet-code');
const copyTextEl = document.getElementById('copy-text');

// Init
document.addEventListener('DOMContentLoaded', () => {
    updateCodeSnippets();
    // Fetch initial random quote on load to populate terminal
    sendApiRequest();
});

function selectEndpoint(method, path) {
    currentMethod = method;
    currentPath = path;

    // Reset button states
    document.querySelectorAll('.endpoint-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Add active class to selected button
    const activeBtn = Array.from(document.querySelectorAll('.endpoint-btn')).find(btn => {
        return btn.querySelector('.endpoint-path').innerText === path && 
               btn.querySelector('.endpoint-method').innerText === method;
    });
    if (activeBtn) activeBtn.classList.add('active');

    // Highlight form if POST
    if (method === 'POST') {
        postFormCard.style.opacity = '1';
        postFormCard.style.borderColor = 'var(--accent-yellow)';
        postFormCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        postFormCard.style.opacity = '0.7';
        postFormCard.style.borderColor = 'var(--border-color)';
    }

    methodPathEl.innerText = `${method} ${path}`;
    updateCodeSnippets();
}

async function sendApiRequest() {
    const baseUrl = window.location.origin;
    const url = `${baseUrl}${currentPath}`;
    
    statusEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Fetching...';
    outputEl.innerText = '// Sending request...';

    const startTime = performance.now();

    try {
        let options = {
            method: currentMethod,
            headers: {
                'Accept': 'application/json'
            }
        };

        if (currentMethod === 'POST') {
            const text = document.getElementById('quote-text').value || "No code survives first contact with users.";
            const author = document.getElementById('quote-author').value || "Anonymous";
            const category = document.getElementById('quote-category').value || "technology";

            options.headers['Content-Type'] = 'application/json';
            options.body = JSON.stringify({ text, author, category });
        }

        const response = await fetch(url, options);
        const duration = Math.round(performance.now() - startTime);
        
        let data;
        const textResponse = await response.text();
        try {
            data = JSON.parse(textResponse);
        } catch (e) {
            data = textResponse;
        }

        // Render Status Code
        const statusClass = response.ok ? 'status-ok' : 'status-error';
        statusEl.innerHTML = `<span class="${statusClass}">Status: ${response.status} ${response.statusText}</span> &bull; <span>${duration}ms</span>`;

        // Render Response Code
        if (typeof data === 'object') {
            outputEl.innerHTML = syntaxHighlight(data);
        } else {
            outputEl.innerText = data;
        }
    } catch (error) {
        statusEl.innerHTML = `<span class="status-error">Connection Failed</span>`;
        outputEl.innerText = `Error: Could not connect to API.\n\nDetails: ${error.message}\nMake sure the Spring Boot server is running.`;
    }
}

async function handleFormSubmit(event) {
    event.preventDefault();
    selectEndpoint('POST', '/api/quotes');
    await sendApiRequest();
    
    // Reset form after successful POST
    quoteForm.reset();
}

// JSON syntax highlighter helper
function syntaxHighlight(json) {
    if (typeof json !== 'string') {
        json = JSON.stringify(json, undefined, 2);
    }
    json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g, function (match) {
        let cls = 'number';
        if (/^"/.test(match)) {
            if (/:$/.test(match)) {
                cls = 'key';
            } else {
                cls = 'string';
            }
        } else if (/true|false/.test(match)) {
            cls = 'boolean';
        } else if (/null/.test(match)) {
            cls = 'null';
        }
        return '<span class="json-' + cls + '">' + match + '</span>';
    });
}

// Code Snippet switching
function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase().includes(tab) || 
            (tab === 'js' && btn.innerText.toLowerCase().includes('fetch'))) {
            btn.classList.add('active');
        }
    });
    updateCodeSnippets();
}

function updateCodeSnippets() {
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}${currentPath}`;
    
    let snippet = '';
    
    const postBody = {
        text: "Make it work, make it right, make it fast.",
        author: "Kent Beck",
        category: "technology"
    };

    if (activeTab === 'curl') {
        if (currentMethod === 'GET') {
            snippet = `curl -X GET "${fullUrl}" \\\n  -H "Accept: application/json"`;
        } else {
            snippet = `curl -X POST "${fullUrl}" \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(postBody, null, 2)}'`;
        }
    } else if (activeTab === 'js') {
        if (currentMethod === 'GET') {
            snippet = `fetch("${fullUrl}")\n  .then(response => response.json())\n  .then(data => console.log(data))\n  .catch(error => console.error("Error:", error));`;
        } else {
            snippet = `fetch("${fullUrl}", {\n  method: "POST",\n  headers: {\n    "Content-Type": "application/json"\n  },\n  body: JSON.stringify({\n    text: "Make it work, make it right, make it fast.",\n    author: "Kent Beck",\n    category: "technology"\n  })\n})\n.then(response => response.json())\n.then(data => console.log("Created:", data));`;
        }
    } else if (activeTab === 'python') {
        if (currentMethod === 'GET') {
            snippet = `import requests\n\nresponse = requests.get("${fullUrl}")\nif response.status_code == 200:\n    quotes = response.json()\n    print(quotes)`;
        } else {
            snippet = `import requests\n\npayload = {\n    "text": "Make it work, make it right, make it fast.",\n    "author": "Kent Beck",\n    "category": "technology"\n}\nresponse = requests.post("${fullUrl}", json=payload)\nprint(response.status_code, response.json())`;
        }
    } else if (activeTab === 'java') {
        if (currentMethod === 'GET') {
            snippet = `import java.net.URI;\nimport java.net.http.HttpClient;\nimport java.net.http.HttpRequest;\nimport java.net.http.HttpResponse;\n\nHttpClient client = HttpClient.newHttpClient();\nHttpRequest request = HttpRequest.newBuilder()\n        .uri(URI.create("${fullUrl}"))\n        .header("Accept", "application/json")\n        .build();\n\nclient.sendAsync(request, HttpResponse.BodyHandlers.ofString())\n        .thenApply(HttpResponse::body)\n        .thenAccept(System.out::println)\n        .join();`;
        } else {
            snippet = `import java.net.URI;\nimport java.net.http.HttpClient;\nimport java.net.http.HttpRequest;\nimport java.net.http.HttpResponse;\n\nString jsonBody = """\n    {\n        "text": "Make it work, make it right, make it fast.",\n        "author": "Kent Beck",\n        "category": "technology"\n    }\n    """;\n\nHttpClient client = HttpClient.newHttpClient();\nHttpRequest request = HttpRequest.newBuilder()\n        .uri(URI.create("${fullUrl}"))\n        .header("Content-Type", "application/json")\n        .POST(HttpRequest.BodyPublishers.ofString(jsonBody))\n        .build();\n\nclient.sendAsync(request, HttpResponse.BodyHandlers.ofString())\n        .thenApply(HttpResponse::body)\n        .thenAccept(System.out::println)\n        .join();`;
        }
    }

    snippetCodeEl.innerText = snippet;
}

function copySnippet() {
    const text = snippetCodeEl.innerText;
    navigator.clipboard.writeText(text).then(() => {
        copyTextEl.innerText = 'Copied!';
        setTimeout(() => {
            copyTextEl.innerText = 'Copy';
        }, 2000);
    });
}

function copyTerminalResponse() {
    const text = outputEl.innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert('JSON response copied to clipboard!');
    });
}
