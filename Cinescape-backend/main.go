package main

import (
	"fmt"
	"log"
	"net/http"
)

func main() {

	log.SetFlags(log.LstdFlags|log.Lshortfile)

	log.Println("working")

	http.HandleFunc("/getMovies", AllMovies)

	log.Fatal(http.ListenAndServe(":5050", nil))



}

func AllMovies(w http.ResponseWriter, r *http.Request){

	for i := 0; i<len(MovieCollection); i++{
		fmt.Fprintln(w, MovieCollection[i].Name)
	}
	
}