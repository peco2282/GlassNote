package main

import (
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

type ScoreRequest struct {
	SongName string  `json:"song_name"`
	Constant float64 `json:"constant"`
	Score    int     `json:"score"`
}

func main() {
	r := gin.Default()

	r.Use(cors.Default())

	r.POST("/api/scores", func(c *gin.Context) {
		var req ScoreRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		// ここで本来はDB保存やポテンシャル計算を行う
		// 一旦、受け取ったことを確認するためにレスポンスを返す
		c.JSON(http.StatusOK, gin.H{
			"status":   "success",
			"received": req.SongName,
		})
	})

	r.Run(":8080") // localhost:8080 で起動
}
