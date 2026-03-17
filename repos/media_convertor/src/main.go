package main

import (
	ffmpegconvert "media_convertor/src/ffmpeg"
	"net/http"
)

func main() {
	http.HandleFunc("/ffmpeg", ffmpegconvert.HandleRequest)

	http.ListenAndServe(":8080", nil)
}
