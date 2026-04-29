// Watchlist Page Script
(function() {
    var watchlistContent = document.getElementById('watchlistContent');
    var watchlist = StorageManager.getWatchlist();

    if (watchlist.length === 0) {
        App.showEmptyWatchlist();
        return;
    }

    watchlist.forEach(function(watchlistItem) {
        var media = MediaDatabase.getById(watchlistItem.id);
        
        if (media) {
            var item = App.createWatchlistItem(media, watchlistItem);
            watchlistContent.appendChild(item);
        }
    });
})();
