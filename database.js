// Media Database - Sample data
var MediaDatabase = {
    media: [
        {
            id: 1,
            title: "Cyber Warriors",
            emoji: "🤖",
            genre: "Sci-Fi Anime",
            rating: "⭐ 4.8/5",
            synopsis: "In a dystopian future where humans and AI coexist, a group of elite hackers must prevent a rogue AI from taking over the world's digital infrastructure."
        },
        {
            id: 2,
            title: "Dragon's Legacy",
            emoji: "🐉",
            genre: "Fantasy Adventure",
            rating: "⭐ 4.9/5",
            synopsis: "A young warrior discovers they are the last descendant of an ancient dragon clan and must master their powers to save their kingdom from darkness."
        },
        {
            id: 3,
            title: "Space Odyssey 2099",
            emoji: "🚀",
            genre: "Sci-Fi Movie",
            rating: "⭐ 4.7/5",
            synopsis: "A crew of astronauts embarks on humanity's first interstellar journey, only to discover they're not alone in the universe."
        },
        {
            id: 4,
            title: "Demon Slayer Chronicles",
            emoji: "👹",
            genre: "Action Anime",
            rating: "⭐ 4.9/5",
            synopsis: "After his family is slaughtered by demons, a young boy joins an elite group of demon slayers to avenge his family and protect humanity."
        },
        {
            id: 5,
            title: "The Superhero Alliance",
            emoji: "🦸",
            genre: "Action Movie",
            rating: "⭐ 4.6/5",
            synopsis: "When an alien threat emerges, Earth's mightiest heroes must put aside their differences and unite to save the planet."
        },
        {
            id: 6,
            title: "Mystery Manor",
            emoji: "🏰",
            genre: "Mystery Thriller",
            rating: "⭐ 4.5/5",
            synopsis: "A detective is invited to a remote mansion where guests start disappearing one by one. Can they solve the mystery before it's too late?"
        },
        {
            id: 7,
            title: "Ninja Academy",
            emoji: "🥷",
            genre: "Action Anime",
            rating: "⭐ 4.8/5",
            synopsis: "Follow the journey of a young ninja as they train at an elite academy, facing challenges and uncovering dark secrets about their past."
        },
        {
            id: 8,
            title: "Alien Invasion",
            emoji: "👽",
            genre: "Sci-Fi Horror",
            rating: "⭐ 4.4/5",
            synopsis: "When extraterrestrial beings land on Earth, humanity must fight for survival against an enemy with superior technology."
        },
        {
            id: 9,
            title: "Magical Girl Academy",
            emoji: "🧙‍♀️",
            genre: "Fantasy Anime",
            rating: "⭐ 4.7/5",
            synopsis: "Young witches attend a prestigious magic school where they learn spells, make friends, and battle dark forces threatening their world."
        },
        {
            id: 10,
            title: "Pirate's Treasure",
            emoji: "🏴‍☠️",
            genre: "Adventure Movie",
            rating: "⭐ 4.6/5",
            synopsis: "A crew of misfit pirates sets sail to find the legendary treasure of the Seven Seas, facing rival pirates and mythical creatures."
        },
        {
            id: 11,
            title: "Mecha Warriors",
            emoji: "🤖",
            genre: "Mecha Anime",
            rating: "⭐ 4.8/5",
            synopsis: "Pilots of giant robots defend Earth from an invasion of mechanical monsters in this action-packed mecha series."
        },
        {
            id: 12,
            title: "Vampire Chronicles",
            emoji: "🧛",
            genre: "Horror Fantasy",
            rating: "⭐ 4.5/5",
            synopsis: "In a world where vampires rule the night, a human hunter seeks revenge while uncovering a conspiracy that could change everything."
        },
        {
            id: 13,
            title: "Racing Legends",
            emoji: "🏎️",
            genre: "Sports Anime",
            rating: "⭐ 4.7/5",
            synopsis: "A talented street racer enters the professional circuit, facing fierce competition and learning what it takes to become a true champion."
        },
        {
            id: 14,
            title: "Zombie Apocalypse",
            emoji: "🧟",
            genre: "Horror Action",
            rating: "⭐ 4.3/5",
            synopsis: "Survivors of a zombie outbreak must navigate a dangerous world, fighting the undead while searching for a safe haven."
        },
        {
            id: 15,
            title: "Samurai Spirit",
            emoji: "⚔️",
            genre: "Historical Anime",
            rating: "⭐ 4.9/5",
            synopsis: "A masterless samurai wanders feudal Japan, taking on missions while seeking redemption for past mistakes."
        },
        {
            id: 16,
            title: "Time Travelers",
            emoji: "⏰",
            genre: "Sci-Fi Adventure",
            rating: "⭐ 4.6/5",
            synopsis: "A group of scientists accidentally creates a time machine and must fix historical anomalies before they destroy the timeline."
        },
        {
            id: 17,
            title: "Monster Hunter",
            emoji: "🦖",
            genre: "Fantasy Action",
            rating: "⭐ 4.7/5",
            synopsis: "Professional monster hunters track down dangerous creatures threatening civilization in this thrilling fantasy adventure."
        },
        {
            id: 18,
            title: "School of Magic",
            emoji: "📚",
            genre: "Fantasy Movie",
            rating: "⭐ 4.8/5",
            synopsis: "A young wizard discovers their magical heritage and attends a school where they learn to harness their powers and face dark forces."
        },
        {
            id: 19,
            title: "Galactic Empire",
            emoji: "🌌",
            genre: "Space Opera",
            rating: "⭐ 4.9/5",
            synopsis: "In a galaxy ruled by an oppressive empire, a rebellion rises to restore freedom and justice to the stars."
        },
        {
            id: 20,
            title: "Detective Noir",
            emoji: "🕵️",
            genre: "Crime Mystery",
            rating: "⭐ 4.5/5",
            synopsis: "A hard-boiled detective investigates a series of murders in a corrupt city, uncovering a conspiracy that reaches the highest levels of power."
        }
    ],

    getAll: function() {
        return this.media;
    },

    getById: function(id) {
        return this.media.find(function(item) {
            return item.id === parseInt(id);
        });
    }
};
