// The toolbar button opens the converter page in a new tab. No permission is needed for that.
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL('convert.html') });
});
