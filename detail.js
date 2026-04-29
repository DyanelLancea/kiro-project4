// Detail Page Script
(function() {
    var mediaId = App.getMediaIdFromUrl();
    
    if (!mediaId) {
        window.location.href = 'index.html';
        return;
    }

    var media = MediaDatabase.getById(mediaId);
    
    if (!media) {
        window.location.href = 'index.html';
        return;
    }

    var detailContent = document.getElementById('detailContent');
    var detailView = App.createDetailView(media);
    detailContent.appendChild(detailView);

    var watchlistBtn = document.getElementById('watchlistBtn');
    watchlistBtn.addEventListener('click', function() {
        var isInWatchlist = StorageManager.isInWatchlist(media.id);
        
        if (isInWatchlist) {
            alert('This item is already in your watchlist!');
        } else {
            StorageManager.addToWatchlist(media.id);
            watchlistBtn.textContent = '✓ In Watchlist';
            watchlistBtn.disabled = true;
            
            setTimeout(function() {
                watchlistBtn.disabled = false;
            }, 1000);
        }
    });
})();
