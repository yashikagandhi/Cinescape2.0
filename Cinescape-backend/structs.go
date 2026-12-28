package main

type MovieObj struct {
	ID          int      `json:"id"`
	Name        string   `json:"name"`
	Genre       string   `json:"genre"`
	Language    string   `json:"language"`
	Rating      float64  `json:"rating"`
	ReleaseYear int      `json:"releaseYear"`
	TicketPrice int      `json:"ticketPrice"`
	IsAvailable bool     `json:"isAvailable"`
	Image       string   `json:"image"`
	City        []string `json:"city"`
}

type Config struct {
	Datastore string
	File      FileDetails
	Db        DatabaseDetails
}

type FileDetails struct {
	Path string
}

type DatabaseDetails struct {
	Host     string
	User     string
	Dbname   string
	Password string
	Port     int
}