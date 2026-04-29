// Storage Layer - LocalStorage management
var StorageManager = {
    WATCHLIST_KEY: 'mediatracker_watchlist',

    getWatchlist: function() {
        var data = localStorage.getItem(this.WATCHLIST_KEY);
        return data ? JSON.parse(data) : [];
    },

    saveWatchlist: function(watchlist) {
        localStorage.setItem(this.WATCHLIST_KEY, JSON.stringify(watchlist));
    },

    addToWatchlist: function(mediaId) {
        var watchlist = this.getWatchlist();
        var exists = watchlist.some(function(item) {
            return item.id === mediaId;
        });

        if (!exists) {
            watchlist.push({
                id: mediaId,
                watched: false,
                addedAt: new Date().toISOString()
            });
            this.saveWatchlist(watchlist);
            return true;
        }
        return false;
    },

    removeFromWatchlist: function(mediaId) {
        var watchlist = this.getWatchlist();
        var filtered = watchlist.filter(function(item) {
            return item.id !== mediaId;
        });
        this.saveWatchlist(filtered);
    },

    toggleWatched: function(mediaId) {
        var watchlist = this.getWatchlist();
        var item = watchlist.find(function(item) {
            return item.id === mediaId;
        });
        
        if (item) {
            item.watched = !item.watched;
            this.saveWatchlist(watchlist);
            return item.watched;
        }
        return false;
    },

    isInWatchlist: function(mediaId) {
        var watchlist = this.getWatchlist();
        return watchlist.some(function(item) {
            return item.id === mediaId;
        });
    },

    getWatchlistItem: function(mediaId) {
        var watchlist = this.getWatchlist();
        return watchlist.find(function(item) {
            return item.id === mediaId;
        });
    }
};
