// Shows the help block that matches why the save did not happen, and asks for access again.
const reason = new URLSearchParams(location.search).get('reason');
const permission = document.getElementById('permission');
const failed = document.getElementById('failed');
if (reason === 'permission') permission.hidden = false;
else if (reason === 'none') document.getElementById('none').hidden = false;
else failed.hidden = false;

document.getElementById('allow').addEventListener('click', async () => {
  const granted = await chrome.permissions.request({ origins: ['<all_urls>'] }).catch(() => false);
  if (granted) {
    permission.innerHTML = '<h1>Allow the extension to read images</h1><p>Done. Right-click the image again and pick a format.</p>';
  }
});
