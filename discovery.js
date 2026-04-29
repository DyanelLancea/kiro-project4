// Discovery Page Script
(function() {
    var mediaGrid = document.getElementById('mediaGrid');
    var allMedia = MediaDatabase.getAll();

    allMedia.forEach(function(media) {
        var card = App.createMediaCard(media);
        mediaGrid.appendChild(card);
    });
})();
