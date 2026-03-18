package ffmpegconvert

import (
	"bytes"
	"io"
	"net/http"
	"os"

	ffmpeg_go "github.com/u2takey/ffmpeg-go"
)

type RequestBody struct {
	File []byte `json:"file"`
	From string `json:"from"`
	To   string `json:"to"`
}

func HandleRequest(w http.ResponseWriter, r *http.Request) {
	if err := r.ParseMultipartForm(100 << 20); err != nil {
		http.Error(w, "File too big", http.StatusBadRequest)
		return
	}

	file, _, err := r.FormFile("file")
	if err != nil {
		http.Error(w, "Missing file", http.StatusBadRequest)
		return
	}
	defer file.Close()

	from := r.FormValue("from")
	to := r.FormValue("to")

	tempFile, err := os.CreateTemp("", "*."+from)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer os.Remove(tempFile.Name())
	defer tempFile.Close()

	if _, err := io.Copy(tempFile, file); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	var out bytes.Buffer
	err = ffmpeg_go.Input(tempFile.Name()).
		Output("pipe:", ffmpeg_go.KwArgs{
			"f":        to,
			"movflags": "frag_keyframe+empty_moov",
		}).
		WithOutput(&out, os.Stderr).
		Run()

	if err != nil {
		http.Error(w, "FFmpeg error: "+err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "video/"+to)
	w.Write(out.Bytes())
}
