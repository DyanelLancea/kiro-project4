// Application Logic Layer
var App = {
    navigateToDetail: function(mediaId) {
        window.location.href = 'detail.html?id=' + mediaId;
    },

    getMediaIdFromUrl: function() {
        var params = new URLSearchParams(window.location.search);
        return params.get('id');
    },

    createMediaCard: function(media) {
        var card = document.createElement('div');
        card.className = 'media-card';
        card.onclick = function() {
            App.navigateToDetail(media.id);
        };

        card.innerHTML = 
            '<div class="media-poster">' + media.emoji + '</div>' +
            '<div class="media-info">' +
                '<h3 class="media-title">' + media.title + '</h3>' +
                '<p class="media-genre">' + media.genre + '</p>' +
                '<p class="media-rating">' + media.rating + '</p>' +
            '</div>';

        return card;
    },

    createDetailView: function(media) {
        var isInWatchlist = StorageManager.isInWatchlist(media.id);
        
        var container = document.createElement('div');
        container.innerHTML = 
            '<a href="index.html" class="back-link">← Back to Discovery</a>' +
            '<div class="detail-card">' +
                '<div class="detail-header">' +
                    '<div class="detail-poster">' + media.emoji + '</div>' +
                    '<div class="detail-info">' +
                        '<h1>' + media.title + '</h1>' +
                        '<div class="detail-meta">' +
                            '<span class="detail-genre">' + media.genre + '</span>' +
                            '<span class="detail-rating">' + media.rating + '</span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="detail-synopsis">' +
                    '<h2>Synopsis</h2>' +
                    '<p>' + media.synopsis + '</p>' +
                '</div>' +
                '<button id="watchlistBtn" class="btn btn-primary">' +
                    (isInWatchlist ? '✓ In Watchlist' : '+ Add to Watchlist') +
                '</button>' +
            '</div>';

        return container;
    },

    createWatchlistItem: function(media, watchlistData) {
        var item = document.createElement('div');
        item.className = 'watchlist-item' + (watchlistData.watched ? ' watched' : '');
        item.id = 'watchlist-' + media.id;

        item.innerHTML = 
            '<div class="watchlist-poster">' + media.emoji + '</div>' +
            '<div class="watchlist-info">' +
                '<h3 class="watchlist-title">' + media.title + '</h3>' +
                '<div class="watchlist-meta">' +
                    '<span class="detail-genre">' + media.genre + '</span>' +
                    '<span class="detail-rating">' + media.rating + '</span>' +
                '</div>' +
            '</div>' +
            '<div class="watchlist-actions">' +
                '<button class="btn btn-secondary btn-small" onclick="App.toggleWatchedStatus(' + media.id + ')">' +
                    (watchlistData.watched ? 'Mark as Unwatched' : 'Mark as Watched') +
                '</button>' +
                '<button class="btn btn-danger btn-small" onclick="App.removeFromWatchlist(' + media.id + ')">Delete</button>' +
            '</div>';

        return item;
    },

    toggleWatchedStatus: function(mediaId) {
        var newStatus = StorageManager.toggleWatched(mediaId);
        var item = document.getElementById('watchlist-' + mediaId);
        
        if (item) {
            if (newStatus) {
                item.classList.add('watched');
            } else {
                item.classList.remove('watched');
            }

            var button = item.querySelector('.btn-secondary');
            button.textContent = newStatus ? 'Mark as Unwatched' : 'Mark as Watched';
        }
    },

    removeFromWatchlist: function(mediaId) {
        if (confirm('Remove this item from your watchlist?')) {
            StorageManager.removeFromWatchlist(mediaId);
            var item = document.getElementById('watchlist-' + mediaId);
            if (item) {
                item.style.transition = 'opacity 0.3s';
                item.style.opacity = '0';
                setTimeout(function() {
                    item.remove();
                    
                    var container = document.getElementById('watchlistContent');
                    if (container && container.children.length === 0) {
                        App.showEmptyWatchlist();
                    }
                }, 300);
            }
        }
    },

    showEmptyWatchlist: function() {
        var container = document.getElementById('watchlistContent');
        container.innerHTML = 
            '<div class="empty-state">' +
                '<h3>Your watchlist is empty</h3>' +
                '<p>Start adding movies and anime from the discovery page!</p>' +
                '<a href="index.html" class="btn btn-primary">Browse Media</a>' +
            '</div>';
    }
};
