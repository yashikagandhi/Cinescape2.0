package main

type MovieObj struct {
	ID          int      `json:"id"`
	Name        string   `json:"name"`
	Genre       string   `json:"genre"`
	Language    string   `json:"language"`
	Rating      float64  `json:"rating"`
	ReleaseYear int      `json:"release year"`
	TicketPrice int      `json:"ticket price"`
	IsAvailable bool     `json:"isAvailable"`
	Image       string   `json:"image"`
	City        []string `json:"city"`
}