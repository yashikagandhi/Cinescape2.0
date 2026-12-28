package main

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
)

var MovieCollection = []MovieObj{
	{
		ID:          101,
		Name:        "Ramayana",
		Genre:       "Sci-Fi",
		Language:    "English",
		Rating:      8.8,
		ReleaseYear: 2010,
		TicketPrice: 250,
		IsAvailable: true,
		Image:       "/images/Ramayana.jpg",
		City:        []string{"Mumbai", "Delhi", "Lucknow", "Pune", "Chennai"},
	},
	{
		ID:          102,
		Name:        "Yeh Prem Mol Liya",
		Genre:       "Sci-Fi",
		Language:    "English",
		Rating:      8.7,
		ReleaseYear: 2014,
		TicketPrice: 300,
		IsAvailable: true,
		Image:       "/images/YehPremMolLiya.jpg",
		City:        []string{"Mumbai", "Delhi"},
	},
	{
		ID:          103,
		Name:        "Avengers: Doomsday",
		Genre:       "Action",
		Language:    "English",
		Rating:      8.5,
		ReleaseYear: 2026,
		TicketPrice: 350,
		IsAvailable: true,
		Image:       "/images/AvengersDoomsday.jpg",
		City:        []string{"Pune", "Lucknow"},
	},
	{
		ID:          104,
		Name:        "Gunmaaster: G9",
		Genre:       "Action",
		Language:    "Hindi",
		Rating:      7.8,
		ReleaseYear: 2023,
		TicketPrice: 200,
		IsAvailable: true,
		Image:       "/images/GunmaasterG9.jpg",
		City:        []string{"Delhi", "Pune", "Mumbai"},
	},
	{
		ID:          105,
		Name:        "Eetha",
		Genre:       "Drama",
		Language:    "Hindi",
		Rating:      8.3,
		ReleaseYear: 2016,
		TicketPrice: 180,
		IsAvailable: false,
		Image:       "/images/Eetha.jpg",
		City:        []string{"Chennai", "Mumbai", "Delhi", "Lucknow"},
	},
	{
		ID:          106,
		Name:        "Dune",
		Genre:       "Sci-Fi",
		Language:    "English",
		Rating:      8.0,
		ReleaseYear: 2021,
		TicketPrice: 280,
		IsAvailable: true,
		Image:       "/images/Dune.jpg",
		City:        []string{"Chennai"},
	},
	{
		ID:          107,
		Name:        "King Of Salangpur",
		Genre:       "Comedy",
		Language:    "Hindi",
		Rating:      8.4,
		ReleaseYear: 2009,
		TicketPrice: 220,
		IsAvailable: true,
		Image:       "/images/KingOfSalangpur.jpg",
		City:        []string{"Delhi", "Lucknow", "Pune"},
	},
	{
		ID:          108,
		Name:        "Maatrubhumi",
		Genre:       "Action",
		Language:    "English",
		Rating:      9.0,
		ReleaseYear: 2008,
		TicketPrice: 270,
		IsAvailable: false,
		Image:       "/images/Matrubhumi.jpg",
		City:        []string{"Lucknow"},
	},
	{
		ID:          109,
		Name:        "You Can See Everything",
		Genre:       "Drama",
		Language:    "English",
		Rating:      9.5,
		ReleaseYear: 2008,
		TicketPrice: 270,
		IsAvailable: false,
		Image:       "/images/YouCanSeeEverything.jpg",
		City:        []string{"Mumbai", "Delhi", "Lucknow", "Pune", "Chennai"},
	},
	{
		ID:          110,
		Name:        "AadiAnant",
		Genre:       "Drama",
		Language:    "Hindi",
		Rating:      8.1,
		ReleaseYear: 2008,
		TicketPrice: 270,
		IsAvailable: false,
		Image:       "/images/AadiAnant.jpg",
		City:        []string{"Mumbai", "Delhi", "Lucknow", "Pune", "Chennai"},
	},
	{
		ID:          111,
		Name:        "Amba",
		Genre:       "Drama",
		Language:    "Hindi",
		Rating:      8.1,
		ReleaseYear: 2008,
		TicketPrice: 270,
		IsAvailable: false,
		Image:       "/images/Amba.jpg",
		City:        []string{"Mumbai", "Delhi", "Lucknow", "Pune", "Chennai"},
	},
	{
		ID:          112,
		Name:        "Kabhi Khushi Kabhi Gam",
		Genre:       "Comedy",
		Language:    "Hindi",
		Rating:      8.1,
		ReleaseYear: 2008,
		TicketPrice: 270,
		IsAvailable: false,
		Image:       "/images/KabhiKhushiKabhiGham.jpg",
		City:        []string{"Mumbai", "Delhi", "Lucknow", "Pune", "Chennai"},
	},
}

func LoadMockData(conn *pgxpool.Pool, arr []MovieObj) (err error) {

	query := `INSERT INTO movies (id, name, genre, language, rating, release_year, ticket_price, is_available, image, city)
				VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)` 

	for i := 0; i<len(arr); i++{
		curr := MovieCollection[i]
		_, err = conn.Exec(context.Background(), query,
			curr.ID, curr.Name, curr.Genre, curr.Language, curr.Rating, curr.ReleaseYear, curr.TicketPrice, curr.IsAvailable, curr.Image, curr.City)


		if err != nil {

			return err

		}

		
	}

	return nil
}

// func DeleteAllMovies(conn *pgxpool.Pool){

// 	query := `DELETE FROM`

// }
