package main

import (
	"errors"
	"log"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func main() {

	log.SetFlags(log.LstdFlags|log.Lshortfile)

	router := gin.Default()
	router.GET("/movies", getMovies)
	router.GET("/movies/:id", getMovieByIDHandler)
	router.PATCH("/movies/:id", toggleMovieStatus)
	router.POST("/movies", addMovie)
	router.Run("localhost:5050")


	log.Println("working")

}

func toggleMovieStatus(context *gin.Context){
	id, err := strconv.Atoi(context.Param("id"))

	if err != nil{
		context.IndentedJSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
		return
	}

	movie, err := getMovieByID(id)

	if err != nil{
		context.IndentedJSON(http.StatusNotFound, gin.H{"error": "Movie Not Found"})
		return
	}

	movie.IsAvailable = !movie.IsAvailable

	context.IndentedJSON(http.StatusOK, movie)
}

func getMovies(context *gin.Context){
	context.IndentedJSON(http.StatusOK, MovieCollection)
}

func addMovie(context *gin.Context){
	var newMovie MovieObj

	if err := context.BindJSON(&newMovie); err != nil{
		return
	}

	MovieCollection = append(MovieCollection, newMovie)

	context.IndentedJSON(http.StatusCreated, newMovie)

}

func getMovieByIDHandler(context *gin.Context){
	id, err := strconv.Atoi(context.Param("id"))

	if err != nil{
		context.IndentedJSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
		return
	}

	movie, err := getMovieByID(id)

	if err != nil{
		context.IndentedJSON(http.StatusNotFound, gin.H{"error": "Movie Not Found"})
		return
	}

	context.IndentedJSON(http.StatusOK, movie)
}

func getMovieByID(id int)(*MovieObj, error){
	for i, t := range MovieCollection{
		if t.ID == id{
			return&MovieCollection[i], nil
		}
	}

	return nil, errors.New("Movie Not Found")
}


