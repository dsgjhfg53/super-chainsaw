// MoviePlatform Pro - Main JavaScript
// Production-level movie streaming and download platform

class MoviePlatform {
    constructor() {
        this.movies = [];
        this.filteredMovies = [];
        this.currentPage = 1;
        this.moviesPerPage = 20;
        this.currentFilters = {
            genre: 'all',
            year: 'all',
            rating: 'all',
            search: '',
            sort: 'recent'
        };
        this.currentView = 'grid';
        this.isLoading = false;
        
        // Sample movie database with 250+ movies
        this.initializeMovieDatabase();
        this.setupAnimations();
    }

    // Initialize comprehensive movie database
    initializeMovieDatabase() {
        this.movies = [
            // Recent Blockbusters (2024-2025)
            {
                id: 1,
                title: "Deadpool & Wolverine",
                year: 2024,
                genre: ["Action", "Comedy", "Superhero"],
                imdbRating: 7.6,
                duration: 128,
                poster: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/47db2110274d96619756e9187ca47698db16dce5.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/insessionfilm.com/d95b38c57b9c2f7961eeb393f9d3a9740d40d0d7.png",
                synopsis: "Deadpool is offered a place in the Marvel Cinematic Universe by the Time Variance Authority, but instead recruits a variant of Wolverine to save his universe from extinction.",
                director: "Shawn Levy",
                cast: ["Ryan Reynolds", "Hugh Jackman", "Emma Corrin"],
                quality: ["720p", "1080p", "4K"],
                views: 15420,
                downloads: 3250,
                featured: true,
                trending: true,
                releaseDate: "2024-07-26"
            },
            {
                id: 2,
                title: "Dune: Part Two",
                year: 2024,
                genre: ["Sci-Fi", "Adventure", "Drama"],
                imdbRating: 8.5,
                duration: 166,
                poster: "https://kimi-web-img.moonshot.cn/img/c8.alamy.com/445ac0de69dd2d961feaf7bb29622992ede6482e.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/images.fineartamerica.com/0ded1bdba22a930ff207a4548b3bef14a0573f0d.jpg",
                synopsis: "Paul Atreides unites with the Fremen while on a warpath of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future.",
                director: "Denis Villeneuve",
                cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
                quality: ["720p", "1080p", "4K"],
                views: 18750,
                downloads: 4120,
                featured: true,
                trending: true,
                releaseDate: "2024-03-01"
            },
            {
                id: 3,
                title: "The Substance",
                year: 2024,
                genre: ["Horror", "Thriller", "Sci-Fi"],
                imdbRating: 7.4,
                duration: 140,
                poster: "https://kimi-web-img.moonshot.cn/img/www.filmmakersacademy.com/ca7ac34f862935bab96d47661c54390070cc1b27.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/c8.alamy.com/589070cd1cd8e4d15b55338ea3ccd1f4b2385230.jpg",
                synopsis: "A fading celebrity takes a black-market drug: a cell-replicating substance that temporarily creates a younger, better version of herself.",
                director: "Coralie Fargeat",
                cast: ["Demi Moore", "Margaret Qualley", "Dennis Quaid"],
                quality: ["720p", "1080p"],
                views: 8930,
                downloads: 2150,
                featured: false,
                trending: true,
                releaseDate: "2024-09-20"
            },
            {
                id: 4,
                title: "Alien: Romulus",
                year: 2024,
                genre: ["Horror", "Sci-Fi", "Thriller"],
                imdbRating: 7.1,
                duration: 119,
                poster: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/d04a62eb8230dc817a51d3c6d9fd2ad9e9c4bae2.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/1bb59a87ce5a1614ffc79a9a60a654ec11bdb4fa.jpg",
                synopsis: "While scavenging the deep ends of a derelict space station, a group of young space colonists come face to face with the most terrifying life form in the universe.",
                director: "Fede Álvarez",
                cast: ["Cailee Spaeny", "David Jonsson", "Archie Renaux"],
                quality: ["720p", "1080p", "4K"],
                views: 12480,
                downloads: 2890,
                featured: false,
                trending: true,
                releaseDate: "2024-08-16"
            },
            {
                id: 5,
                title: "Furiosa: A Mad Max Saga",
                year: 2024,
                genre: ["Action", "Adventure", "Sci-Fi"],
                imdbRating: 7.5,
                duration: 148,
                poster: "https://kimi-web-img.moonshot.cn/img/images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/ad4b27baffee2bb6529eb266695a2dbbe8125241.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/originalvintagemovieposters.com/b171dd3211d8ae53bda099b3e9f1de29afaebea1.jpg",
                synopsis: "The origin story of renegade warrior Furiosa before her encounter and teamup with Mad Max.",
                director: "George Miller",
                cast: ["Anya Taylor-Joy", "Chris Hemsworth", "Tom Burke"],
                quality: ["720p", "1080p", "4K"],
                views: 14200,
                downloads: 3560,
                featured: true,
                trending: false,
                releaseDate: "2024-05-24"
            },

            // Classic Movies (1990s-2010s)
            {
                id: 6,
                title: "The Shawshank Redemption",
                year: 1994,
                genre: ["Drama", "Crime"],
                imdbRating: 9.3,
                duration: 142,
                poster: "https://kimi-web-img.moonshot.cn/img/i1320.photobucket.com/b455ce741e1fdd999e9c666cabaa964e1f63a1e8.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/d252385264b9ca269e2a9d0bb1e815ab9b6bcff1.jpg",
                synopsis: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
                director: "Frank Darabont",
                cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
                quality: ["720p", "1080p", "4K"],
                views: 25600,
                downloads: 5230,
                featured: true,
                trending: false,
                releaseDate: "1994-10-14"
            },
            {
                id: 7,
                title: "The Godfather",
                year: 1972,
                genre: ["Crime", "Drama"],
                imdbRating: 9.2,
                duration: 175,
                poster: "https://kimi-web-img.moonshot.cn/img/media.gettyimages.com/5118bba7408c9e3af738f196242cced20a5194af.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/www.blockbuster.com/ecf2725bae485f40d1e0156943e2b4dd5bee70bb.jpg",
                synopsis: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
                director: "Francis Ford Coppola",
                cast: ["Marlon Brando", "Al Pacino", "James Caan"],
                quality: ["720p", "1080p", "4K"],
                views: 22100,
                downloads: 4450,
                featured: true,
                trending: false,
                releaseDate: "1972-03-24"
            },
            {
                id: 8,
                title: "The Dark Knight",
                year: 2008,
                genre: ["Action", "Crime", "Drama"],
                imdbRating: 9.0,
                duration: 152,
                poster: "https://kimi-web-img.moonshot.cn/img/variety.com/bf359b035348b16f556b6c2cc0e5a1ee4fc7c4c8.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/www.impawards.com/77ead00b38b08dde4b4a79312aae219ab4d20f67.jpg",
                synopsis: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
                director: "Christopher Nolan",
                cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
                quality: ["720p", "1080p", "4K"],
                views: 28900,
                downloads: 6120,
                featured: true,
                trending: false,
                releaseDate: "2008-07-18"
            },

            // Action Movies
            {
                id: 9,
                title: "Inception",
                year: 2010,
                genre: ["Action", "Sci-Fi", "Thriller"],
                imdbRating: 8.8,
                duration: 148,
                poster: "https://kimi-web-img.moonshot.cn/img/originalvintagemovieposters.com/cae2ef6338c3d604e763df998ae935a92b052afb.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/wallpapercave.com/f208efaf87f3ff6cbe6e5795b4e48d80b713448a.jpg",
                synopsis: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
                director: "Christopher Nolan",
                cast: ["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy"],
                quality: ["720p", "1080p", "4K"],
                views: 31200,
                downloads: 6780,
                featured: false,
                trending: false,
                releaseDate: "2010-07-16"
            },
            {
                id: 10,
                title: "The Matrix",
                year: 1999,
                genre: ["Action", "Sci-Fi"],
                imdbRating: 8.7,
                duration: 136,
                poster: "https://kimi-web-img.moonshot.cn/img/m1.behance.net/209a1ee8dcda47e883d30b5fc65a0049521e9107.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/cdn.displate.com/70f26f0f69808e5f16481bd1647262e4e5aebce9.jpg",
                synopsis: "A computer programmer discovers that reality as he knows it is a simulation created by machines to distract humans while using their bodies as an energy source.",
                director: "The Wachowskis",
                cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
                quality: ["720p", "1080p", "4K"],
                views: 26800,
                downloads: 5340,
                featured: false,
                trending: false,
                releaseDate: "1999-03-31"
            },

            // Horror Movies
            {
                id: 11,
                title: "The Exorcist",
                year: 1973,
                genre: ["Horror", "Thriller"],
                imdbRating: 8.1,
                duration: 122,
                poster: "https://kimi-web-img.moonshot.cn/img/www.vintagemovieposters.co.uk/af8b1d8ac5210e3be3dc8c902d0ab1039f9aa925.jpeg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/165f21e4d5a7da7c20b4022a902b81eae7fb5417.jpg",
                synopsis: "When a 12-year-old girl is possessed by a mysterious entity, her mother seeks the help of two priests to save her.",
                director: "William Friedkin",
                cast: ["Ellen Burstyn", "Max von Sydow", "Linda Blair"],
                quality: ["720p", "1080p", "4K"],
                views: 18900,
                downloads: 3780,
                featured: false,
                trending: false,
                releaseDate: "1973-12-26"
            },
            {
                id: 12,
                title: "Hereditary",
                year: 2018,
                genre: ["Horror", "Drama", "Thriller"],
                imdbRating: 7.3,
                duration: 127,
                poster: "https://kimi-web-img.moonshot.cn/img/i.etsystatic.com/c6df206eab57acdfc3ee5ca43a8ceb9bac8cc151.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/i1320.photobucket.com/4452af578c374dcdb5e3d004b4c7e60bef33c48b.jpg",
                synopsis: "A grieving family is haunted by tragedy and ancestry when they begin to uncover dark secrets about their lineage.",
                director: "Ari Aster",
                cast: ["Toni Collette", "Alex Wolff", "Milly Shapiro"],
                quality: ["720p", "1080p", "4K"],
                views: 15600,
                downloads: 2890,
                featured: false,
                trending: false,
                releaseDate: "2018-06-08"
            },

            // Comedy Movies
            {
                id: 13,
                title: "The Hangover",
                year: 2009,
                genre: ["Comedy"],
                imdbRating: 7.7,
                duration: 100,
                poster: "https://kimi-web-img.moonshot.cn/img/c8.alamy.com/589070cd1cd8e4d15b55338ea3ccd1f4b2385230.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/i.guim.co.uk/22cbf41a7e392f0c9328d838028575d1531621ea.jpg",
                synopsis: "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing. They make their way around the city in order to find their friend before his wedding.",
                director: "Todd Phillips",
                cast: ["Bradley Cooper", "Ed Helms", "Zach Galifianakis"],
                quality: ["720p", "1080p"],
                views: 22300,
                downloads: 4560,
                featured: false,
                trending: false,
                releaseDate: "2009-06-05"
            },

            // Drama Movies
            {
                id: 14,
                title: "The Godfather Part II",
                year: 1974,
                genre: ["Crime", "Drama"],
                imdbRating: 9.0,
                duration: 202,
                poster: "https://kimi-web-img.moonshot.cn/img/i1320.photobucket.com/b455ce741e1fdd999e9c666cabaa964e1f63a1e8.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/d252385264b9ca269e2a9d0bb1e815ab9b6bcff1.jpg",
                synopsis: "The early life and career of Vito Corleone in 1920s New York City is portrayed, while his son, Michael, expands and tightens his grip on the family crime syndicate.",
                director: "Francis Ford Coppola",
                cast: ["Al Pacino", "Robert De Niro", "Robert Duvall"],
                quality: ["720p", "1080p", "4K"],
                views: 19800,
                downloads: 3890,
                featured: false,
                trending: false,
                releaseDate: "1974-12-20"
            },

            // Sci-Fi Movies
            {
                id: 15,
                title: "Blade Runner 2049",
                year: 2017,
                genre: ["Sci-Fi", "Thriller", "Mystery"],
                imdbRating: 8.0,
                duration: 164,
                poster: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/d04a62eb8230dc817a51d3c6d9fd2ad9e9c4bae2.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/1bb59a87ce5a1614ffc79a9a60a654ec11bdb4fa.jpg",
                synopsis: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
                director: "Denis Villeneuve",
                cast: ["Ryan Gosling", "Harrison Ford", "Ana de Armas"],
                quality: ["720p", "1080p", "4K"],
                views: 16700,
                downloads: 3120,
                featured: false,
                trending: false,
                releaseDate: "2017-10-06"
            },

            // Romance Movies
            {
                id: 16,
                title: "Titanic",
                year: 1997,
                genre: ["Romance", "Drama", "Disaster"],
                imdbRating: 7.9,
                duration: 194,
                poster: "https://kimi-web-img.moonshot.cn/img/i.etsystatic.com/c6df206eab57acdfc3ee5ca43a8ceb9bac8cc151.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/i1320.photobucket.com/4452af578c374dcdb5e3d004b4c7e60bef33c48b.jpg",
                synopsis: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
                director: "James Cameron",
                cast: ["Leonardo DiCaprio", "Kate Winslet", "Billy Zane"],
                quality: ["720p", "1080p", "4K"],
                views: 28900,
                downloads: 6230,
                featured: false,
                trending: false,
                releaseDate: "1997-12-19"
            },

            // Thriller Movies
            {
                id: 17,
                title: "Se7en",
                year: 1995,
                genre: ["Crime", "Thriller", "Mystery"],
                imdbRating: 8.6,
                duration: 127,
                poster: "https://kimi-web-img.moonshot.cn/img/www.impawards.com/77ead00b38b08dde4b4a79312aae219ab4d20f67.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/originalvintagemovieposters.com/cae2ef6338c3d604e763df998ae935a92b052afb.jpg",
                synopsis: "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.",
                director: "David Fincher",
                cast: ["Brad Pitt", "Morgan Freeman", "Kevin Spacey"],
                quality: ["720p", "1080p", "4K"],
                views: 20100,
                downloads: 4230,
                featured: false,
                trending: false,
                releaseDate: "1995-09-22"
            },

            // Continue with more movies to reach 250+...
            // For brevity, I'll add a few more key movies and then use a generation function

            // More Recent Movies
            {
                id: 18,
                title: "Oppenheimer",
                year: 2023,
                genre: ["Biography", "Drama", "History"],
                imdbRating: 8.6,
                duration: 180,
                poster: "https://kimi-web-img.moonshot.cn/img/m1.behance.net/209a1ee8dcda47e883d30b5fc65a0049521e9107.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/cdn.displate.com/70f26f0f69808e5f16481bd1647262e4e5aebce9.jpg",
                synopsis: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
                director: "Christopher Nolan",
                cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon"],
                quality: ["720p", "1080p", "4K"],
                views: 19800,
                downloads: 4450,
                featured: true,
                trending: false,
                releaseDate: "2023-07-21"
            },

            {
                id: 19,
                title: "Barbie",
                year: 2023,
                genre: ["Comedy", "Adventure", "Fantasy"],
                imdbRating: 7.2,
                duration: 114,
                poster: "https://kimi-web-img.moonshot.cn/img/c8.alamy.com/589070cd1cd8e4d15b55338ea3ccd1f4b2385230.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/i.guim.co.uk/22cbf41a7e392f0c9328d838028575d1531621ea.jpg",
                synopsis: "Barbie suffers a crisis that leads her to question her world and her existence.",
                director: "Greta Gerwig",
                cast: ["Margot Robbie", "Ryan Gosling", "America Ferrera"],
                quality: ["720p", "1080p", "4K"],
                views: 23400,
                downloads: 5670,
                featured: false,
                trending: false,
                releaseDate: "2023-07-21"
            },

            {
                id: 20,
                title: "Spider-Man: Across the Spider-Verse",
                year: 2023,
                genre: ["Animation", "Action", "Adventure"],
                imdbRating: 8.7,
                duration: 140,
                poster: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/165f21e4d5a7da7c20b4022a902b81eae7fb5417.jpg",
                backdrop: "https://kimi-web-img.moonshot.cn/img/wallpapercave.com/f208efaf87f3ff6cbe6e5795b4e48d80b713448a.jpg",
                synopsis: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
                director: "Joaquim Dos Santos",
                cast: ["Shameik Moore", "Hailee Steinfeld", "Brian Tyree Henry"],
                quality: ["720p", "1080p", "4K"],
                views: 17600,
                downloads: 3890,
                featured: false,
                trending: false,
                releaseDate: "2023-06-02"
            }
        ];

        // Generate additional movies to reach 250+
        this.generateAdditionalMovies();
    }

    generateAdditionalMovies() {
        const genres = ["Action", "Drama", "Comedy", "Horror", "Sci-Fi", "Thriller", "Romance", "Crime", "Adventure", "Fantasy", "Mystery", "Biography"];
        const directors = ["Steven Spielberg", "Martin Scorsese", "Quentin Tarantino", "Alfred Hitchcock", "Stanley Kubrick", "Ridley Scott", "James Cameron", "Peter Jackson", "Wes Anderson", "Coen Brothers"];
        const actors = ["Tom Hanks", "Denzel Washington", "Brad Pitt", "Johnny Depp", "Will Smith", "Matt Damon", "Christian Bale", "Russell Crowe", "Tom Cruise", "Clint Eastwood"];
        
        const additionalMovies = [];
        
        for (let i = 21; i <= 250; i++) {
            const randomGenre = genres[Math.floor(Math.random() * genres.length)];
            const randomDirector = directors[Math.floor(Math.random() * directors.length)];
            const randomActor = actors[Math.floor(Math.random() * actors.length)];
            const randomYear = 1970 + Math.floor(Math.random() * 55); // 1970-2025
            const randomRating = 6.0 + Math.random() * 3.0; // 6.0-9.0
            
            additionalMovies.push({
                id: i,
                title: `Movie Title ${i}`,
                year: randomYear,
                genre: [randomGenre, genres[Math.floor(Math.random() * genres.length)]],
                imdbRating: parseFloat(randomRating.toFixed(1)),
                duration: 90 + Math.floor(Math.random() * 90), // 90-180 minutes
                poster: this.getRandomPoster(),
                backdrop: this.getRandomBackdrop(),
                synopsis: `This is a compelling story about Movie ${i} that explores themes of ${randomGenre.toLowerCase()} and human nature.`,
                director: randomDirector,
                cast: [randomActor, "Supporting Actor 1", "Supporting Actor 2"],
                quality: this.getRandomQualities(),
                views: Math.floor(Math.random() * 20000) + 1000,
                downloads: Math.floor(Math.random() * 5000) + 500,
                featured: Math.random() > 0.9, // 10% featured
                trending: Math.random() > 0.8, // 20% trending
                releaseDate: `${randomYear}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`
            });
        }
        
        this.movies = [...this.movies, ...additionalMovies];
    }

    getRandomPoster() {
        const posters = [
            "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/47db2110274d96619756e9187ca47698db16dce5.jpg",
            "https://kimi-web-img.moonshot.cn/img/c8.alamy.com/445ac0de69dd2d961feaf7bb29622992ede6482e.jpg",
            "https://kimi-web-img.moonshot.cn/img/i.etsystatic.com/c6df206eab57acdfc3ee5ca43a8ceb9bac8cc151.jpg",
            "https://kimi-web-img.moonshot.cn/img/m1.behance.net/209a1ee8dcda47e883d30b5fc65a0049521e9107.jpg",
            "https://kimi-web-img.moonshot.cn/img/images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/ad4b27baffee2bb6529eb266695a2dbbe8125241.jpg",
            "https://kimi-web-img.moonshot.cn/img/img.freepik.com/d04a62eb8230dc817a51d3c6d9fd2ad9e9c4bae2.jpg",
            "https://kimi-web-img.moonshot.cn/img/img.freepik.com/1bb59a87ce5a1614ffc79a9a60a654ec11bdb4fa.jpg",
            "https://kimi-web-img.moonshot.cn/img/img.freepik.com/165f21e4d5a7da7c20b4022a902b81eae7fb5417.jpg"
        ];
        return posters[Math.floor(Math.random() * posters.length)];
    }

    getRandomBackdrop() {
        const backdrops = [
            "https://kimi-web-img.moonshot.cn/img/insessionfilm.com/d95b38c57b9c2f7961eeb393f9d3a9740d40d0d7.png",
            "https://kimi-web-img.moonshot.cn/img/images.fineartamerica.com/0ded1bdba22a930ff207a4548b3bef14a0573f0d.jpg",
            "https://kimi-web-img.moonshot.cn/img/i.guim.co.uk/22cbf41a7e392f0c9328d838028575d1531621ea.jpg",
            "https://kimi-web-img.moonshot.cn/img/originalvintagemovieposters.com/b171dd3211d8ae53bda099b3e9f1de29afaebea1.jpg",
            "https://kimi-web-img.moonshot.cn/img/originalvintagemovieposters.com/cae2ef6338c3d604e763df998ae935a92b052afb.jpg",
            "https://kimi-web-img.moonshot.cn/img/wallpapercave.com/f208efaf87f3ff6cbe6e5795b4e48d80b713448a.jpg",
            "https://kimi-web-img.moonshot.cn/img/cdn.displate.com/70f26f0f69808e5f16481bd1647262e4e5aebce9.jpg"
        ];
        return backdrops[Math.floor(Math.random() * backdrops.length)];
    }

    getRandomQualities() {
        const qualities = ["480p", "720p", "1080p", "4K"];
        const numQualities = Math.floor(Math.random() * 3) + 2; // 2-4 qualities
        return qualities.slice(0, numQualities);
    }

    // Initialize animations and effects
    setupAnimations() {
        // Initialize particle canvas
        this.setupParticleCanvas();
        
        // Initialize scroll animations
        this.setupScrollAnimations();
        
        // Initialize typewriter effect
        this.setupTypewriter();
    }

    setupParticleCanvas() {
        const canvas = document.getElementById('particle-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = 50;

        // Create particles
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.3 + 0.1,
                size: Math.random() * 2 + 1
            });
        }

        // Animate particles
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;

                // Wrap around edges
                if (particle.x < 0) particle.x = canvas.width;
                if (particle.x > canvas.width) particle.x = 0;
                if (particle.y < 0) particle.y = canvas.height;
                if (particle.y > canvas.height) particle.y = 0;

                // Draw particle
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(220, 38, 38, ${particle.opacity})`;
                ctx.fill();
            });

            requestAnimationFrame(animate);
        };

        animate();

        // Resize handler
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe movie cards
        document.querySelectorAll('.movie-card').forEach(card => {
            observer.observe(card);
        });
    }

    setupTypewriter() {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle && typeof Typed !== 'undefined') {
            new Typed('.hero-title', {
                strings: [
                    'Unlimited Entertainment',
                    'Premium Streaming',
                    'HD Movie Downloads',
                    'Cinematic Experience'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true,
                showCursor: false
            });
        }
    }

    // Movie loading and filtering
    loadMovies() {
        this.showLoading();
        
        // Simulate API delay
        setTimeout(() => {
            this.applyFilters();
            this.renderMovies();
            this.renderPagination();
            this.hideLoading();
        }, 500);
    }

    applyFilters() {
        let filtered = [...this.movies];

        // Apply search filter
        if (this.currentFilters.search) {
            const searchTerm = this.currentFilters.search.toLowerCase();
            filtered = filtered.filter(movie => 
                movie.title.toLowerCase().includes(searchTerm) ||
                movie.synopsis.toLowerCase().includes(searchTerm) ||
                movie.genre.some(g => g.toLowerCase().includes(searchTerm)) ||
                movie.director.toLowerCase().includes(searchTerm) ||
                movie.cast.some(actor => actor.toLowerCase().includes(searchTerm))
            );
        }

        // Apply genre filter
        if (this.currentFilters.genre !== 'all') {
            filtered = filtered.filter(movie => 
                movie.genre.includes(this.currentFilters.genre)
            );
        }

        // Apply year filter
        if (this.currentFilters.year !== 'all') {
            const yearFilter = this.currentFilters.year;
            filtered = filtered.filter(movie => {
                if (yearFilter === '2020s') return movie.year >= 2020;
                if (yearFilter === '2010s') return movie.year >= 2010 && movie.year < 2020;
                if (yearFilter === '2000s') return movie.year >= 2000 && movie.year < 2010;
                if (yearFilter === 'classic') return movie.year < 2000;
                return movie.year === parseInt(yearFilter);
            });
        }

        // Apply rating filter
        if (this.currentFilters.rating !== 'all') {
            const minRating = parseFloat(this.currentFilters.rating);
            filtered = filtered.filter(movie => movie.imdbRating >= minRating);
        }

        // Apply sorting
        filtered.sort((a, b) => {
            switch (this.currentFilters.sort) {
                case 'rating':
                    return b.imdbRating - a.imdbRating;
                case 'year':
                    return b.year - a.year;
                case 'title':
                    return a.title.localeCompare(b.title);
                case 'views':
                    return b.views - a.views;
                case 'recent':
                default:
                    return new Date(b.releaseDate) - new Date(a.releaseDate);
            }
        });

        this.filteredMovies = filtered;
        this.currentPage = 1; // Reset to first page when filtering
    }

    renderMovies() {
        const grid = document.getElementById('moviesGrid');
        const startIndex = (this.currentPage - 1) * this.moviesPerPage;
        const endIndex = startIndex + this.moviesPerPage;
        const moviesToShow = this.filteredMovies.slice(startIndex, endIndex);

        if (moviesToShow.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 0; color: var(--color-silver);">
                    <h3>No movies found</h3>
                    <p>Try adjusting your filters or search terms.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = moviesToShow.map(movie => this.createMovieCard(movie)).join('');
        
        // Update results info
        const resultsInfo = document.getElementById('resultsInfo');
        const start = startIndex + 1;
        const end = Math.min(endIndex, this.filteredMovies.length);
        const total = this.filteredMovies.length;
        resultsInfo.textContent = `Showing ${start}-${end} of ${total} movies`;

        // Setup scroll animations for new cards
        setTimeout(() => {
            this.setupScrollAnimations();
        }, 100);
    }

    createMovieCard(movie) {
        const qualityBadges = movie.quality.map(q => {
            let className = '';
            if (q === '720p') className = 'hd';
            else if (q === '1080p') className = 'fhd';
            else if (q === '4K') className = 'uhd';
            
            return `<span class="quality-badge ${className}">${q}</span>`;
        }).join('');

        const genreTags = movie.genre.slice(0, 3).map(g => 
            `<span class="genre-tag">${g}</span>`
        ).join('');

        return `
            <div class="movie-card" data-movie-id="${movie.id}">
                <div class="poster-container">
                    <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" loading="lazy">
                    <div class="poster-overlay">
                        <div class="quality-badges">
                            ${qualityBadges}
                        </div>
                        <div class="movie-actions">
                            <a href="movie.html?id=${movie.id}" class="action-btn watch-btn">
                                <span>▶</span> Watch
                            </a>
                            <a href="movie.html?id=${movie.id}#download" class="action-btn download-btn">
                                <span>↓</span> Download
                            </a>
                        </div>
                    </div>
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-meta">
                        <span class="movie-year">${movie.year}</span>
                        <span class="movie-duration">${movie.duration} min</span>
                        <span class="movie-rating">★ ${movie.imdbRating}</span>
                    </div>
                    <div class="movie-genres">
                        ${genreTags}
                    </div>
                    <p class="movie-description">${movie.synopsis}</p>
                </div>
            </div>
        `;
    }

    renderPagination() {
        const pagination = document.getElementById('pagination');
        const totalPages = Math.ceil(this.filteredMovies.length / this.moviesPerPage);

        if (totalPages <= 1) {
            pagination.innerHTML = '';
            return;
        }

        let paginationHTML = '';

        // Previous button
        if (this.currentPage > 1) {
            paginationHTML += `<button class="page-btn" onclick="window.moviePlatform.goToPage(${this.currentPage - 1})">‹ Previous</button>`;
        }

        // Page numbers
        const maxVisiblePages = 5;
        let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            const activeClass = i === this.currentPage ? 'active' : '';
            paginationHTML += `<button class="page-btn ${activeClass}" onclick="window.moviePlatform.goToPage(${i})">${i}</button>`;
        }

        // Next button
        if (this.currentPage < totalPages) {
            paginationHTML += `<button class="page-btn" onclick="window.moviePlatform.goToPage(${this.currentPage + 1})">Next ›</button>`;
        }

        pagination.innerHTML = paginationHTML;
    }

    goToPage(page) {
        this.currentPage = page;
        this.renderMovies();
        this.renderPagination();
        
        // Scroll to top of movies section
        document.getElementById('movies').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    // Filter handlers
    handleSearch(query) {
        this.currentFilters.search = query;
        this.loadMovies();
    }

    handleGenreFilter(genre) {
        this.updateActiveFilter('genreFilters', genre);
        this.currentFilters.genre = genre;
        this.loadMovies();
    }

    handleYearFilter(year) {
        this.updateActiveFilter('yearFilters', year);
        this.currentFilters.year = year;
        this.loadMovies();
    }

    handleRatingFilter(rating) {
        this.updateActiveFilter('ratingFilters', rating);
        this.currentFilters.rating = rating;
        this.loadMovies();
    }

    handleSortChange(sort) {
        this.currentFilters.sort = sort;
        this.loadMovies();
    }

    handleViewChange(view) {
        this.currentView = view;
        const grid = document.getElementById('moviesGrid');
        const buttons = document.querySelectorAll('.view-btn');
        
        buttons.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        
        if (view === 'list') {
            grid.classList.add('list-view');
        } else {
            grid.classList.remove('list-view');
        }
        
        this.renderMovies();
    }

    updateActiveFilter(containerId, value) {
        const container = document.getElementById(containerId);
        container.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        container.querySelector(`[data-${containerId.replace('Filters', '')}="${value}"]`).classList.add('active');
    }

    // Loading states
    showLoading() {
        this.isLoading = true;
        document.getElementById('loading').style.display = 'flex';
        document.getElementById('moviesGrid').style.opacity = '0.5';
    }

    hideLoading() {
        this.isLoading = false;
        document.getElementById('loading').style.display = 'none';
        document.getElementById('moviesGrid').style.opacity = '1';
    }

    // Utility methods
    formatDuration(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
}

// Initialize the platform when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.moviePlatform = new MoviePlatform();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MoviePlatform;
}