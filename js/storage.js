const Storage = {

  // Save data
  set: function(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  // Get data
  get: function(key) {
    return JSON.parse(localStorage.getItem(key));
  },

  // Remove data
  remove: function(key) {
    localStorage.removeItem(key);
  },

  // Clear all data (logout use)
  clear: function() {
    localStorage.clear();
  }
};