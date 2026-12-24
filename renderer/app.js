console.log('[Renderer Process] Hello from Renderer ❤️');

const information = document.getElementById('version-info')
information.innerText = `This app is using Chrome (v${versions.chrome()}), Node.js (v${versions.node()}), and Electron (v${versions.electron()})`

// Get the app version from the main process and display it in the HTML
electronAPI.getVersion().then(version => {
  // document.getElementById('app-version').textContent = version;
  document.getElementById('app-version').innerHTML = `${version}`;
});

const func = async () => {
    const response = await window.versions.ping()
    console.log('[console log] Response from main process: ' + response)
}

func()
