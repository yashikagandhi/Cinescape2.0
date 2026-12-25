package main

type MovieObj struct {
	ID          int
	Name        string
	Genre       string
	Language    string
	Rating      float64
	ReleaseYear int
	TicketPrice int
	IsAvailable bool
	Image       string
	City        []string
}