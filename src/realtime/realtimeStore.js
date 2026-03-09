let currentData = [];

function setCurrentData(data) {
  currentData = data;
}

function getCurrentData() {
  return currentData;
}

module.exports = {
  setCurrentData,
  getCurrentData,
};