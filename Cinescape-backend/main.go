package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"
)

func main() {

	log.SetFlags(log.LstdFlags|log.Lshortfile)

	cfg, err := ReadConfigFile("config.json")

	if err != nil {
		log.Fatal(err)
	}

	log.Println(cfg)

	if cfg.Datastore == "db" {
    	Conn = CreateConn(cfg)
    	defer Conn.Close()
	}

    // err = LoadMockData(Conn, MovieCollection)

    // if err != nil{
    //     log.Fatal(err)
    // }

	router := gin.Default()

    router.Use(cors.New(cors.Config{
        AllowOrigins: []string{
            "http://localhost:4200",
        },
        AllowMethods: []string{
            "GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS",
        },
        AllowHeaders: []string{
            "Origin", "Content-Type", "Accept",
        },
    }))


	router.GET("/movies", getMovies)
	router.GET("/movies/:id", getMovieByIDHandler)
	router.PATCH("/movies/:id", toggleMovieStatus)
	router.POST("/movies", addMovie)
	router.DELETE("/movies/:id", deleteMoviebyID)
	if err := router.Run(":5050"); err != nil {
        log.Fatal(err)
    }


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

func getMovies(ctxt *gin.Context) {

    rows, err := Conn.Query(
        context.Background(),
        "SELECT id, name, genre, language, rating, release_year, ticket_price, is_available, image, city FROM movies",
    )

    if err != nil {
        ctxt.IndentedJSON(http.StatusInternalServerError,
            gin.H{"error": err.Error()})
        return
    }

    defer rows.Close()

    movies := []MovieObj{}

    for rows.Next() {

        var movie MovieObj

        err := rows.Scan(
            &movie.ID,
            &movie.Name,
            &movie.Genre,
            &movie.Language,
            &movie.Rating,
            &movie.ReleaseYear,
            &movie.TicketPrice,
            &movie.IsAvailable,
            &movie.Image,
            &movie.City,
        )

        if err != nil {
            ctxt.IndentedJSON(http.StatusInternalServerError,
                gin.H{"error": err.Error()})
            return
        }

        movies = append(movies, movie)
    }

    if err := rows.Err(); err != nil {
        ctxt.IndentedJSON(http.StatusInternalServerError,
            gin.H{"error": err.Error()})
        return
    }

    ctxt.IndentedJSON(http.StatusOK, movies)
}

func addMovie(context *gin.Context){
	var newMovie MovieObj

	if err := context.BindJSON(&newMovie); err != nil{
		return
	}

    query := `INSERT INTO movies ( id, name, genre, language, rating, release_year, ticket_price, is_available, image, city)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`

    _, err := Conn.Exec(context.Request.Context(), query,
        newMovie.ID,
        newMovie.Name,
        newMovie.Genre,
        newMovie.Language,
        newMovie.Rating,
        newMovie.ReleaseYear,
        newMovie.TicketPrice,
        newMovie.IsAvailable,
        newMovie.Image,
        newMovie.City,
    )

    if err != nil {
        log.Println("Error inserting movie:", err)
        context.IndentedJSON(http.StatusInternalServerError, gin.H{
            "error": "Could not add movie",
        })
        return
    }

	MovieCollection = append(MovieCollection, newMovie)

	context.IndentedJSON(http.StatusCreated, newMovie)

}

func deleteMoviebyID(ctxt *gin.Context) {
    id, err := strconv.Atoi(ctxt.Param("id"))

    if err != nil {
        ctxt.IndentedJSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
        return
    }

    i := -1

    for index, movie := range MovieCollection {
        if movie.ID == id {
            i = index
            break
        }
    }

    if i == -1 {
        ctxt.IndentedJSON(http.StatusNotFound, gin.H{"error": "Movie Not Found"})
        return
    }

    query := `DELETE FROM movies WHERE id = $1`

    _, err = Conn.Exec(context.Background(), query, id)

    if err != nil {

	return

	}

    MovieCollection = append(MovieCollection[:i], MovieCollection[i+1:]...)

    getMovies(ctxt)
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
	query := `SELECT id, name, genre, language, rating,
              release_year, ticket_price, is_available, image, city
              FROM movies WHERE id = $1`

    var movie MovieObj

    err := Conn.QueryRow(context.Background(), query, id).Scan(
        &movie.ID,
        &movie.Name,
        &movie.Genre,
        &movie.Language,
        &movie.Rating,
        &movie.ReleaseYear,
        &movie.TicketPrice,
        &movie.IsAvailable,
        &movie.Image,
        &movie.City,
    )

    if err != nil {
        return nil, err
    }

    return &movie, nil
}

func ReadConfigFile(fileName string) (cfg Config, err error) {
	data, err := os.ReadFile(fileName)
	if err != nil {
		return Config{}, err
	}

	err = json.Unmarshal(data, &cfg)

	return cfg, err

}

func CreateConn(cfg Config) *pgxpool.Pool {

    connStr := "postgres://" + cfg.Db.User + ":" +
        cfg.Db.Password + "@" + cfg.Db.Host + ":" +
        fmt.Sprintf("%d", cfg.Db.Port) + "/" + cfg.Db.Dbname

    conn, err := pgxpool.New(context.Background(), connStr)

    if err != nil {
        log.Fatal("Unable to connect:", err)
    }

    err = conn.Ping(context.Background())

    if err != nil {
        log.Fatal("Unable to ping database:", err)
    }

    log.Println("Connected to PostgreSQL!")

    return conn
}


